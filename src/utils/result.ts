import type { Tipe } from '../data/quizData'

export const URUTAN_TIPE: Tipe[] = ['visual', 'auditori', 'kinestetik']

export function countScores(jawaban: (Tipe | null)[]): Record<Tipe, number> {
  const skor: Record<Tipe, number> = { visual: 0, auditori: 0, kinestetik: 0 }
  for (const tipe of jawaban) {
    if (tipe) skor[tipe] += 1
  }

  return skor
}

// Filtering URUTAN_TIPE keeps ties in a fixed order: Visual–Auditori, Visual–Kinestetik, Auditori–Kinestetik.
export function getWinners(skor: Record<Tipe, number>): Tipe[] {
  const tertinggi = Math.max(...URUTAN_TIPE.map((tipe) => skor[tipe]))

  return URUTAN_TIPE.filter((tipe) => skor[tipe] === tertinggi)
}

export function getPercent(nilai: number, total: number): number {
  return Math.round((nilai / total) * 100)
}
