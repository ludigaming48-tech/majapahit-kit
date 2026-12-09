// #03 Gerobak — light story (shot-list.csv: 14 shot, total 60,0 dtk).
// Engine fact: Tod is ONLY a name ('day' | 'golden' | 'workshop' | 'indoor') —
// tidak ada nilai Tod baru yang di-invent ('dim' / 'night' BUKAN Tod yang valid).
//   hook..dorong  day 1.00   (0 - 28)
//   hujan         day 0.50   (28 - 33) — DIM, bukan Tod baru (lihat DIM di bawah)
//   pagi..jawab   day 1.00   (33 - 51) — v2: golden dipersempit, hanya payoff
//   payoff        golden     (51 - 60) — langit senja penutup saja (v2-comparison §B4:
//   golden 33-60 -> 51-60; C9 jawab + C10 siap pindah golden -> day, warm/cool turun)
// DOF blur OFF (lane rule cInf 0): enforced per-setup with `dof: 0` in
// takes.ts — this file must not enable any blur.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [51, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) — v2: MOOD=1 = malam biru SELAMA hujan 28-33 dtk (shot gelap S9,
 *  target mean luma <70, P136). DIVERIFIKASI di engine: Video.tsx k=moodAt(f) (moodAt = MOOD dari
 *  @story/look, grocery/store.tsx) — k menggelapkan bg/fog/tint ke biru gelap #1a2350 + Lights.
 *  Perubahan hanya pada cut (28 + 33 dtk), sama seperti TOD/DIM. DIM hujan tetap 0,5 (kombinasi). */
export const MOOD = (f: number) => {
  const t = f / 30;
  return t >= 28 && t < 33 ? 1 : 0;
};
/** DIM — faktor redup cahaya per shot (pola Majapahit, dipakai Video.tsx Lights).
 *  hujan 0,50 (28-33 dtk, malam hujan — v2: 0,7 -> 0,5, shot gelap S9, target mean luma <70,
 *  sekaligus P136 rentang brightness antar shot >=69); sisanya 1,0. Batas = detik mulai shot (shot-list.csv).
 *  Perubahan hanya pada cut, sama seperti TOD. */
export const DIM = (f: number): number => {
  const t = f / 30;
  if (t < 28) return 1;       // hook..dorong (0-28)
  if (t < 33) return 0.5;     // hujan (28-33)
  return 1;                    // pagi..payoff (33-60)
};
