// #03 Gerobak — light story (shot-list.csv: 14 shot, total 60,0 dtk).
// Engine fact: Tod is ONLY a name ('day' | 'golden' | 'workshop' | 'indoor') —
// tidak ada nilai Tod baru yang di-invent ('dim' / 'night' BUKAN Tod yang valid).
//   hook..dorong  day 1.00   (0 - 28)
//   hujan         day 0.70   (28 - 33) — DIM, bukan Tod baru (lihat DIM di bawah)
//   pagi..payoff  golden     (33 - 60) — pagi + payoff hangat
// DOF blur OFF (lane rule cInf 0): enforced per-setup with `dof: 0` in
// takes.ts — this file must not enable any blur.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [33, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) — hujan malam ditangani DIM 0,7 + Weather 'rain', bukan MOOD */
export const MOOD = (_f: number) => 0;
/** DIM — faktor redup cahaya per shot (pola Majapahit, dipakai Video.tsx Lights).
 *  hujan 0,70 (28-33 dtk, malam hujan); sisanya 1,0. Batas = detik mulai shot (shot-list.csv).
 *  Perubahan hanya pada cut, sama seperti TOD. */
export const DIM = (f: number): number => {
  const t = f / 30;
  if (t < 28) return 1;       // hook..dorong (0-28)
  if (t < 33) return 0.7;     // hujan (28-33)
  return 1;                    // pagi..payoff (33-60, golden)
};
