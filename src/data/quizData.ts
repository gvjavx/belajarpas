export type Tipe = 'visual' | 'auditori' | 'kinestetik'

export interface Opsi {
  teks: string
  tipe: Tipe
}

export interface Soal {
  pertanyaan: string
  opsi: Opsi[]
}

export interface InfoTipe {
  nama: string
  emoji: string
  deskripsi: string
  ciri: string
  warna: string
  tips: string[]
}

// Option order is shuffled by hand so the position never hints at the type and stays stable across renders.
export const soalKuis: Soal[] = [
  {
    pertanyaan: 'Besok ulangan Biologi soal sistem pencernaan. Gimana cara kamu menghafalnya?',
    opsi: [
      { teks: 'Menunjuk bagian tubuhku sendiri sambil menyebut urutan organnya', tipe: 'kinestetik' },
      { teks: 'Menggambar alur organ pencernaan pakai panah dan warna', tipe: 'visual' },
      { teks: 'Membaca materinya keras-keras, atau merekam suaraku lalu mendengarkannya lagi', tipe: 'auditori' },
    ],
  },
  {
    pertanyaan: 'Guru atau dosen sedang menjelaskan materi di kelas. Biasanya kamu…',
    opsi: [
      { teks: 'Fokus mendengarkan, catatanku cukup poin-poin pendek', tipe: 'auditori' },
      { teks: 'Menyalin diagram dan tulisan di papan atau slide serapi mungkin', tipe: 'visual' },
      { teks: 'Gampang gelisah kalau kelamaan duduk, lebih nyambung kalau ada praktik', tipe: 'kinestetik' },
    ],
  },
  {
    pertanyaan: 'Kelompokmu dapat tugas presentasi. Bagian mana yang paling ingin kamu pegang?',
    opsi: [
      { teks: 'Menyiapkan demo, alat peraga, atau simulasi', tipe: 'kinestetik' },
      { teks: 'Jadi pembicara dan memimpin diskusi saat tanya jawab', tipe: 'auditori' },
      { teks: 'Mendesain slide, grafik, dan infografisnya', tipe: 'visual' },
    ],
  },
  {
    pertanyaan: 'Kamu baru beli rak buku yang harus dirakit sendiri. Langkah pertamamu?',
    opsi: [
      { teks: 'Melihat gambar langkah-langkah di buku panduan', tipe: 'visual' },
      { teks: 'Langsung coba pasang, buka panduan kalau sudah mentok', tipe: 'kinestetik' },
      { teks: 'Minta orang yang pernah merakit untuk menjelaskan caranya', tipe: 'auditori' },
    ],
  },
  {
    pertanyaan: 'Saat belajar rumus Matematika yang baru, kamu paling cepat paham kalau…',
    opsi: [
      { teks: 'Ada contoh soal tertulis lengkap dengan langkah-langkahnya', tipe: 'visual' },
      { teks: 'Langsung mengerjakan banyak latihan soal sendiri', tipe: 'kinestetik' },
      { teks: 'Ada yang menjelaskan pelan-pelan dan aku bisa langsung bertanya', tipe: 'auditori' },
    ],
  },
  {
    pertanyaan: 'Pas ujian, kamu lupa satu materi. Apa yang paling membantumu mengingatnya lagi?',
    opsi: [
      { teks: 'Kalimat yang diucapkan guru waktu menjelaskan', tipe: 'auditori' },
      { teks: 'Hal yang aku kerjakan waktu mempelajarinya, misalnya saat praktikum', tipe: 'kinestetik' },
      { teks: 'Letak tulisan di halaman catatan atau warna stabilonya', tipe: 'visual' },
    ],
  },
  {
    pertanyaan: 'Lagi ada waktu luang di akhir pekan. Kamu paling sering…',
    opsi: [
      { teks: 'Nonton video, film, atau scroll konten foto', tipe: 'visual' },
      { teks: 'Dengerin podcast, musik, atau ngobrol lama sama teman', tipe: 'auditori' },
      { teks: 'Olahraga, masak, atau bikin sesuatu pakai tangan', tipe: 'kinestetik' },
    ],
  },
  {
    pertanyaan: 'Teman barumu mau main ke rumah dan bingung jalannya. Kamu…',
    opsi: [
      { teks: 'Kirim voice note: "Lurus terus, belok kiri setelah masjid…"', tipe: 'auditori' },
      { teks: 'Jemput dia di tempat yang dia tahu, lalu jalan bareng', tipe: 'kinestetik' },
      { teks: 'Kirim share location atau gambar denah sederhana', tipe: 'visual' },
    ],
  },
]

// The first two tips of each type are the main ones, used when the result is a combination.
export const infoTipe: Record<Tipe, InfoTipe> = {
  visual: {
    nama: 'Visual',
    emoji: '👀',
    deskripsi:
      'Kamu paling cepat menangkap materi lewat gambar, warna, dan tata letak. Catatan rapi, diagram, dan video bikin materi lebih mudah nempel.',
    ciri: 'gambar dan diagram',
    warna: '#0EA5E9',
    tips: [
      'Ubah catatan jadi mind map atau diagram alur, jangan cuma paragraf panjang.',
      'Pakai 2–3 warna stabilo dengan arti tetap, misalnya kuning untuk definisi dan hijau untuk contoh.',
      'Sebelum membaca bab baru, lihat dulu judul, gambar, dan tabelnya supaya dapat gambaran besar.',
      'Kalau materinya terasa abstrak, cari video penjelasan yang banyak animasi atau coretan papannya.',
    ],
  },
  auditori: {
    nama: 'Auditori',
    emoji: '🎧',
    deskripsi:
      'Kamu paling mudah paham lewat suara: penjelasan guru, diskusi, atau membaca keras-keras. Begitu ada yang menjelaskan, kamu biasanya langsung nyambung.',
    ciri: 'penjelasan dan diskusi',
    warna: '#8B5CF6',
    tips: [
      'Jelaskan ulang materi dengan suara keras, seolah-olah kamu sedang mengajari teman.',
      'Bikin grup belajar kecil dan biasakan saling tanya jawab sebelum ujian.',
      'Rekam ringkasan materi di HP, lalu putar ulang di perjalanan.',
      'Ubah rumus atau istilah sulit jadi singkatan berirama atau lagu pendek.',
    ],
  },
  kinestetik: {
    nama: 'Kinestetik',
    emoji: '🤸',
    deskripsi:
      'Kamu belajar paling efektif lewat praktik dan gerak. Duduk diam lama bikin cepat bosan, tapi begitu kamu coba sendiri, materinya langsung masuk.',
    ciri: 'praktik langsung',
    warna: '#F59E0B',
    tips: [
      'Belajar 25 menit, lalu istirahat 5 menit untuk jalan sebentar atau peregangan.',
      'Langsung kerjakan latihan soal, jangan cuma membaca materi.',
      'Pakai kartu hafalan (flashcard) yang bisa kamu pegang, acak, dan pilah.',
      'Hubungkan materi dengan praktik nyata: eksperimen kecil, simulasi, atau peragakan prosesnya.',
    ],
  },
}
