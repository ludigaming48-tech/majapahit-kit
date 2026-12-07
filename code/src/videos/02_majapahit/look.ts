// #6 Majapahit — light story (content-spec §2/§6).
// Engine fact: Tod is ONLY a name ('day' | 'golden' | 'workshop' | 'indoor') —
// there is no per-shot dim/brightness hook in engine/look/look.ts (todAt just
// picks the last [seconds, tod] entry). The dim factors below are therefore
// recorded as comments for the lighting/takes worker; they are NOT applied
// by this file. Do not invent a Tod value: 'dim' is not a valid Tod.
//   S1 hook     day 1.00  (0 - 7.802)
//   S2 1293     day 0.95  (7.802 - 15.796) — slightly dimmed vs S1
//   S3 sumpah   day 1.00  (15.796 - 24.252)
//   S4 puncak   day 1.00  (24.252 - 33.994)
//   S5 kitab    day 1.00  (33.994 - 41.054)
//   S6 Trowulan day 1.00  (41.054 - 46.91)
//   S7 takhta   day 0.85  (46.91 - 54.223) — REDUP (was 0.55 in FIX6, too dark)
//   S8 pelabuhan day 1.00 (54.223 - 60.937) — back to full day
//   S9 twist    golden    (60.937 - 67.127)
//   S10 outro   golden    (67.127 - 71.5)
// DOF blur OFF (lane rule cInf 0): enforced per-setup with `dof: 0` in
// takes.ts (other worker's task) — this file must not enable any blur.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [60.937, 'golden']];
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};
/** night mood 0..1 (0 = none) */
export const MOOD = (_f: number) => 0;
/** DIM — faktor redup cahaya per shot (Fase A2, diputuskan parent 7 Des 2026).
 *  S2 0,95 / S7 0,85 (REDUP — was 0,55 di FIX6, terlalu gelap, JANGAN pakai
 *  0,55); sisanya 1,0. Batas = detik mulai shot (SHOT_REAL). Perubahan hanya
 *  pada cut, sama seperti TOD. Dipakai Video.tsx Lights (pengali intensitas
 *  sun/hemi/amb/rim/bounce). Bila story tidak mengekspor DIM, Video.tsx
 *  memakai () => 1. */
export const DIM = (f: number): number => {
  const t = f / 30;
  if (t < 7.802) return 1;       // S1 hook
  if (t < 15.796) return 0.95;   // S2 1293
  if (t < 46.91) return 1;       // S3-S6
  if (t < 54.223) return 0.85;   // S7 takhta
  return 1;                      // S8-S10
};
