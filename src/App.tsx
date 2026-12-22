import { useEffect, useMemo, useRef, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { infoTipe, soalKuis } from './data/quizData'
import type { Tipe } from './data/quizData'
import { countScores, getPercent, getWinners, URUTAN_TIPE } from './utils/result'
import { trackEvent } from './utils/tracking'

type Layar = 'awal' | 'kuis' | 'data' | 'hasil'

const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const TOTAL_SOAL = soalKuis.length

function createEmptyAnswers(): (Tipe | null)[] {
  return soalKuis.map(() => null)
}

export default function App() {
  const [layar, setLayar] = useState<Layar>('awal')
  const [indeks, setIndeks] = useState(0)
  const [jawaban, setJawaban] = useState(createEmptyAnswers)
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [errorNama, setErrorNama] = useState('')
  const [errorEmail, setErrorEmail] = useState('')
  const [statusSalin, setStatusSalin] = useState('')
  const sudahDibuka = useRef(false)
  const namaRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const hasil = useMemo(() => {
    const skor = countScores(jawaban)
    const pemenang = getWinners(skor)
    const info = pemenang.map((tipe) => infoTipe[tipe])
    const kombinasi = pemenang.length > 1

    return {
      skor,
      label: info.map((i) => i.nama).join('–'),
      emoji: info.map((i) => i.emoji).join(' '),
      deskripsi: kombinasi
        ? `Skor ${info.map((i) => i.nama).join(' dan ')} kamu sama tinggi. Kamu bisa belajar lewat ${info.map((i) => i.ciri).join(', juga lewat ')}. Gabungkan caranya biar belajar nggak monoton.`
        : info[0].deskripsi,
      tips: kombinasi ? info.flatMap((i) => i.tips.slice(0, 2)) : info[0].tips,
    }
  }, [jawaban])

  useEffect(() => {
    // StrictMode runs mount effects twice in dev; the ref keeps PageView to a single call.
    if (sudahDibuka.current) return
    sudahDibuka.current = true
    trackEvent('PageView')
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    if (layar === 'hasil') trackEvent('QuizComplete', { result: hasil.label, scores: hasil.skor })
    // Only a screen change should fire this; hasil is already final when the result screen opens.
  }, [layar])

  const soal = soalKuis[indeks]
  const terjawab = jawaban[indeks] !== null
  const soalTerakhir = indeks === TOTAL_SOAL - 1

  function startQuiz() {
    trackEvent('ViewContent', { content_name: 'Kuis Gaya Belajar' })
    setLayar('kuis')
  }

  function chooseAnswer(tipe: Tipe) {
    setJawaban((lama) => lama.map((isi, i) => (i === indeks ? tipe : isi)))
  }

  function goNext() {
    if (!terjawab) return
    if (soalTerakhir) {
      setLayar('data')
    } else {
      setIndeks(indeks + 1)
    }
  }

  function goPrev() {
    if (indeks > 0) setIndeks(indeks - 1)
  }

  function handleOptionKey(e: KeyboardEvent<HTMLFieldSetElement>) {
    if (e.key === 'Enter') {
      e.preventDefault()
      goNext()
    }
  }

  function submitData(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const namaBersih = nama.trim()
    const emailBersih = email.trim()
    const salahNama = namaBersih ? '' : 'Nama tidak boleh kosong'
    let salahEmail = ''
    if (!emailBersih) {
      salahEmail = 'Email tidak boleh kosong'
    } else if (!POLA_EMAIL.test(emailBersih)) {
      salahEmail = 'Format email belum benar'
    }

    setErrorNama(salahNama)
    setErrorEmail(salahEmail)
    if (salahNama) {
      namaRef.current?.focus()
      return
    }

    if (salahEmail) {
      emailRef.current?.focus()
      return
    }

    setNama(namaBersih)
    setEmail(emailBersih)
    trackEvent('Lead', { form: 'data-diri' })
    setLayar('hasil')
  }

  async function copyResult() {
    const baris = URUTAN_TIPE.map((tipe) => `${infoTipe[tipe].nama} ${getPercent(hasil.skor[tipe], TOTAL_SOAL)}%`)
    const teks = [
      `Hasil kuis gaya belajar ${nama} di BelajarPas: ${hasil.label} ${hasil.emoji}`,
      baris.join(' · '),
      '',
      'Tips belajar:',
      ...hasil.tips.map((tip) => `- ${tip}`),
    ].join('\n')

    try {
      await navigator.clipboard.writeText(teks)
      setStatusSalin('Tersalin! ✅')
    } catch {
      // In-app browsers (Instagram, TikTok, etc.) often block or lack the Clipboard API.
      setStatusSalin('Browser ini belum mengizinkan salin otomatis. Coba buka lewat Chrome atau Safari, atau screenshot hasilmu.')
    }
  }

  function restartQuiz() {
    setIndeks(0)
    setJawaban(createEmptyAnswers())
    setNama('')
    setEmail('')
    setErrorNama('')
    setErrorEmail('')
    setStatusSalin('')
    setLayar('awal')
  }

  return (
    <main className="page">
      <p className="brand">BelajarPas</p>

      {layar === 'awal' && (
        <section className="card enter" key="awal">
          <h1>Kamu tipe belajar yang mana?</h1>
          <p className="lead">
            Jawab beberapa pertanyaan soal kebiasaan belajarmu sehari-hari. Di akhir, kamu dapat hasil gaya belajar
            plus tips yang bisa langsung dipakai.
          </p>
          <ul className="facts">
            <li>📝 {TOTAL_SOAL} soal pilihan</li>
            <li>⏱️ Sekitar 2 menit</li>
            <li>🙌 Nggak ada jawaban benar atau salah</li>
          </ul>
          <button type="button" className="btn btn-primary btn-block" onClick={startQuiz}>
            Mulai Kuis
          </button>
        </section>
      )}

      {layar === 'kuis' && (
        <section className="card" key="kuis">
          <div className="progress-head">
            <span>
              Soal {indeks + 1}/{TOTAL_SOAL}
            </span>
          </div>
          <div
            className="progress"
            role="progressbar"
            aria-label="Progres kuis"
            aria-valuemin={0}
            aria-valuemax={TOTAL_SOAL}
            aria-valuenow={indeks + 1}
          >
            <div className="progress-fill" style={{ width: `${((indeks + 1) / TOTAL_SOAL) * 100}%` }} />
          </div>

          <fieldset className="question enter" key={indeks} onKeyDown={handleOptionKey}>
            <legend>{soal.pertanyaan}</legend>
            <p className="hint">Pilih yang paling mirip dengan kebiasaanmu.</p>
            <div className="options">
              {soal.opsi.map((opsi) => (
                <label key={opsi.tipe} className="option">
                  <input
                    type="radio"
                    name={`soal-${indeks}`}
                    value={opsi.tipe}
                    checked={jawaban[indeks] === opsi.tipe}
                    onChange={() => chooseAnswer(opsi.tipe)}
                  />
                  <span>{opsi.teks}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="actions">
            <button type="button" className="btn btn-ghost" onClick={goPrev} disabled={indeks === 0}>
              Sebelumnya
            </button>
            <button type="button" className="btn btn-primary" onClick={goNext} disabled={!terjawab}>
              {soalTerakhir ? 'Selesai' : 'Selanjutnya'}
            </button>
          </div>
        </section>
      )}

      {layar === 'data' && (
        <section className="card enter" key="data">
          <h2>Sedikit lagi! 🎉</h2>
          <p className="lead">Isi nama dan emailmu supaya hasilnya bisa kami tampilkan atas namamu.</p>

          <form onSubmit={submitData} noValidate>
            <div className="field">
              <label htmlFor="nama">Nama Lengkap</label>
              <input
                id="nama"
                ref={namaRef}
                type="text"
                autoComplete="name"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                aria-invalid={errorNama !== ''}
                aria-describedby="error-nama"
              />
              <p id="error-nama" className="error" aria-live="polite">
                {errorNama}
              </p>
            </div>

            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                ref={emailRef}
                type="email"
                inputMode="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={errorEmail !== ''}
                aria-describedby="error-email"
              />
              <p id="error-email" className="error" aria-live="polite">
                {errorEmail}
              </p>
            </div>

            <p className="note">
              🔒 Data ini hanya simulasi untuk menampilkan namamu di hasil kuis &amp; tidak disimpan ke server.
            </p>

            <button type="submit" className="btn btn-primary btn-block">
              Lihat Hasil Gaya Belajarku
            </button>
            <button type="button" className="btn btn-ghost btn-block" onClick={() => setLayar('kuis')}>
              Kembali ke soal
            </button>
          </form>
        </section>
      )}

      {layar === 'hasil' && (
        <section className="card enter" key="hasil">
          <p className="greeting">Hai, {nama}! 👋</p>
          <p className="result-kicker">Gaya belajarmu</p>
          <h1 className="result-title">
            {hasil.label} <span aria-hidden="true">{hasil.emoji}</span>
          </h1>
          <p className="lead">{hasil.deskripsi}</p>

          <ul className="bars" aria-label="Persentase tiap gaya belajar">
            {URUTAN_TIPE.map((tipe) => {
              const persen = getPercent(hasil.skor[tipe], TOTAL_SOAL)

              return (
                <li key={tipe}>
                  <div className="bar-label">
                    <span>{infoTipe[tipe].nama}</span>
                    <span>{persen}%</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${persen}%`, background: infoTipe[tipe].warna }} />
                  </div>
                </li>
              )
            })}
          </ul>

          <h2 className="tips-title">Tips buat kamu</h2>
          <ol className="tips">
            {hasil.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ol>

          <div className="actions">
            <button type="button" className="btn btn-primary" onClick={copyResult}>
              Salin Hasil
            </button>
            <button type="button" className="btn btn-ghost" onClick={restartQuiz}>
              Ulangi Kuis
            </button>
          </div>
          <p className="copy-status" aria-live="polite">
            {statusSalin}
          </p>
        </section>
      )}
    </main>
  )
}
