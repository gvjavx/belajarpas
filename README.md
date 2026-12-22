# BelajarPas — Kuis Gaya Belajar

Kuis 8 soal untuk siswa SMA dan mahasiswa yang menebak gaya belajar dominan: Visual, Auditori, atau Kinestetik. Hasilnya berupa persentase tiap gaya dan 4 tips belajar. Kalau dua gaya seri, hasilnya tipe kombinasi (misalnya Visual–Auditori) dengan 2 tips utama dari masing-masing gaya.

Semua berjalan di browser: tidak ada backend, database, atau localStorage. Nama dan email hanya disimpan di state React untuk ditampilkan di layar hasil. Event tracking (`PageView`, `ViewContent`, `Lead`, `QuizComplete`) hanya ditulis ke console lewat `src/utils/tracking.ts`.

## Menjalankan secara lokal

Butuh Node.js 20.19+ atau 22.12+.

```bash
npm install
npm run dev      # server pengembangan di http://localhost:5173
npm run build    # cek tipe + build produksi ke folder dist/
npm run preview  # menjalankan hasil build
```

## Struktur

- `src/data/quizData.ts`: soal, opsi jawaban (urutan sudah diacak), deskripsi dan tips tiap gaya
- `src/utils/result.ts`: hitung skor, pemenang/seri, persentase
- `src/utils/tracking.ts`: simulasi tracking
- `src/App.tsx`: alur layar awal → kuis → data diri → hasil

## Live demo

_Belum di-deploy. Tambahkan tautan Vercel di sini._
