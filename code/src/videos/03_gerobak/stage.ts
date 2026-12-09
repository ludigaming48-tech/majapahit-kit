// STAGING #03 Gerobak — "Kenapa Satu Gerobak Bisa Menghentikan Satu Pasukan?" (60 dtk, 14 shot).
// Sumber: video/gerobak-pasukan/shot-list.csv + brief.md + script.md (15 kalimat).
// Konvensi: basis (x,z) = posisi AWAL; gerak = segmen walk (posisi = fungsi murni frame);
// beat = seq() aksi rig; t lokal detik -> frame (t*30). TOTAL 1800f, 14 shot.
// Set: kit Majapahit SAJA — jalan tanah z 11..33 (x -3,5..3,5) = jalan sempit,
// gapura jalan z=30 (pasukan masuk), gapura utama z=18 (gerbang kota, reveal jawab).
// Tebing/jurang TIDAK ADA di kit mana pun — tembok istana kiri/kanan jadi kesan terkurung (deviasi, lihat laporan).
// PEMETAAN TOKOH (brief -> Who kit; LOOKS di engine/chars/charparts.ts):
//   si penghalang (topi cap coklat + baju hijau) -> 'petani' (overalls hijau zaitun #7a7a52, TANPA topi — deviasi)
//   komandan (helm + baju merah) -> 'radenwijaya' (setelan merah #8c3b4a + cap merah #c8352a — cap = proxy helm)
//   prajurit latar -> 'prajurit' (cap biru, setelan abu-abu gelap) — maks 2 berperan + 2 figur bg di shot pasukan
// EMOSI (peta seperti Majapahit; hanya neutral/proud/sad/surprised/happy/tired):
//   serious/determined -> 'proud' | kaget -> 'surprised' | lelah -> 'tired' | tenang -> 'neutral'
//   tertawa -> 'happy' (cheer). 'angry' TIDAK PERNAH dipakai.
// GEROBAK: CartP grocery kit (wood=1, sc=1.2 — tinggi jok ~0,5 m = tinggi duduk sit),
//   posisi TETAP [0,0,24] di tengah jalan, ry=PI/2 (panjang searah jalan). Batu pengunci =
//   mesh batu di set.tsx (bukan HandProp — tidak ada prop batu di engine).
//   Penghalang DUDUK DI ATAS gerobak (sit + hold id 0): hold membebaskan dari checker PC
//   (orang di dalam kotak cart tanpa hold = flag PC) dan menempelkan tangan ke gagang.
//   Komandan di shot dorong juga hold id 0 (mendorong dari belakang, gagang di z 24,23).
//   Kolom pasukan TIDAK PERNAH melewati kotak cart: buru berhenti di z=25; jalan memutar
//   diagonal melewati sisi cart (x -0,87 / +0,67 saat z=24).
// Kamera ikut driver: posisi tokoh di sini adalah SATU-SATUNYA sumber gerak (solver kamera
// membaca stage(f)); tidak ada path kamera manual.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import type {HandProp} from '../../engine/kits/majapahit/props';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number; props: HandProp[]};

const F = (t: number) => Math.round(t * 30);   // detik lokal -> frame lokal
/** segmen jalan: [frameMulai, kecepatan m/dtk, jarakMaks m]; jarak diakumulasi, dijepit per segmen */
type Seg = [number, number, number];
const walkPath = (base: V3, dx: number, dz: number, segs: Seg[], lf: number): V3 => {
  let d = 0;
  for (const [f0, v, m] of segs) d += Math.min(m, Math.max(0, (v * (lf - f0)) / 30));
  return [base[0] + dx * d, base[1], base[2] + dz * d];
};

/** gerobak di tengah jalan (semua shot; payoff tetap ada tapi kosong) */
const CART: CartP = {p: [0, 0, 24], ry: Math.PI / 2, wood: 1, wheels: 1, b1: 0, b2: 0, fill: 0, sc: 1.2};
const HOLD = {p: [0, 0, 24] as V3, ry: Math.PI / 2, sc: 1.2, id: 0, k: 1};
/** penghalang duduk di atas gerobak, tangan di gagang (hold id 0 = bebas flag PC) */
const sitter = (lf: number, list: [number, 'idle' | 'lookSide' | 'point', ('neutral' | 'surprised')?][], extra: Partial<PersonP> = {}): PersonP => ({
  who: 'petani', p: [0, 0, 24], sit: true, hold: HOLD,
  ...seq(lf, list as [number, any, any][]), gaze: [0, 1.2, 30], ...extra,
});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], PR: HandProp[] = [];
  const ex: string[] = [];
  const carts: CartP[] = [CART];   // gerobak selalu di tengah jalan, semua shot
  switch (s.name) {
    case 'hook': {   // S1 hook f0-90 (0-3 dtk): penghalang duduk di gerobak, menatap ke depan (kalimat 1)
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));
      break; }
    case 'pasukan': {   // S2 pasukan f90-180 (3-6 dtk): kolom berbaris mendekat dari gapura jalan z=30 (kalimat 2)
      P.push({who: 'radenwijaya', p: walkPath([0, 0, 30], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'proud']])});
      P.push({who: 'prajurit', p: walkPath([-1.0, 0, 30.6], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'neutral']])});
      P.push({who: 'prajurit', p: walkPath([1.0, 0, 30.6], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'neutral']])});
      for (const bx of [-1.3, 1.3])   // figur latar tanpa peran (bg) — barisan belakang; |x|<=1.3 agar tidak menembus pilar gapura jalan (|x|>=1.70)
        P.push({who: 'prajurit', p: walkPath([bx, 0, 31.5], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1, bg: true,
          ...seq(lf, [[0, 'walk', 'neutral']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // penghalang sudah di gerobak, jauh di depan kolom
      if (lf < F(2.5)) ex.push('dust');   // debu kecil di kaki barisan
      break; }
    case 'tanya': {   // S3 tanya f180-270 (6-9 dtk): CU wajah — kaget lalu tenang (kalimat 3)
      P.push(sitter(lf, [[0, 'lookSide', 'surprised'], [F(1.2), 'idle', 'neutral']]));
      break; }
    case 'buru': {   // S4 buru f270-420 (9-14 dtk) LONG TAKE: kolom berbaris masuk frame, BERHENTI di z=25 (kalimat 4-5)
      // kolom berhenti 1 m sebelum gerobak (z=24) — tidak menembus kotak cart (checker PC)
      P.push({who: 'radenwijaya', p: walkPath([0, 0, 29], 0, -1, [[0, 1.1, 4.0]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'proud'], [F(3.7), 'idle', 'proud']])});
      P.push({who: 'prajurit', p: walkPath([-1.0, 0, 29.6], 0, -1, [[0, 1.1, 4.0]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'neutral'], [F(3.7), 'idle', 'neutral']])});
      P.push({who: 'prajurit', p: walkPath([1.0, 0, 29.6], 0, -1, [[0, 1.1, 4.0]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'neutral'], [F(3.7), 'idle', 'neutral']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));
      break; }
    case 'sempit': {   // S5 sempit f420-510 (14-17 dtk): gerobak di tengah jalan, penghalang menunjuk jalan (kalimat 6)
      P.push(sitter(lf, [[0, 'point', 'neutral'], [F(1.5), 'idle', 'neutral']]));
      break; }
    case 'tertawa': {   // S6 tertawa f510-600 (17-20 dtk): 2 prajurit tertawa + menunjuk, penghalang berkeringat (kalimat 7)
      P.push({who: 'prajurit', p: [-0.9, 0, 26],
        ...seq(lf, [[0, 'cheer', 'happy'], [F(1.5), 'point', 'happy']])});
      P.push({who: 'prajurit', p: [0.9, 0, 26],
        ...seq(lf, [[0, 'cheer', 'happy'], [F(1.5), 'point', 'happy']])});
      P.push({who: 'radenwijaya', p: [0, 0, 27.5], ...seq(lf, [[0, 'idle', 'proud']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']], {sweat: true}));   // tetes keringat biru di tokoh (sweat rig)
      break; }
    case 'diam': {   // S7 diam f600-690 (20-23 dtk): penghalang diam, pose tahan, menatap (kalimat 8)
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));
      break; }
    case 'dorong': {   // S8 dorong f690-840 (23-28 dtk) LONG TAKE: komandan + 2 prajurit mendorong, roda terkunci batu (kalimat 9)
      P.push({who: 'radenwijaya', p: [0, 0, 25.0], hold: HOLD,
        ...seq(lf, [[0, 'push', 'proud']])});   // tangan di gagang (hold), dorong ke arah -z (kota)
      P.push({who: 'prajurit', p: [-0.85, 0, 25.0], ...seq(lf, [[0, 'push', 'neutral']])});
      P.push({who: 'prajurit', p: [0.85, 0, 25.0], ...seq(lf, [[0, 'push', 'neutral']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // penghalang tetap duduk, tidak bergerak
      if (lf < F(4.0)) ex.push('dust');   // percikan kecil saat dorongan
      break; }
    case 'hujan': {   // S9 hujan f840-990 (28-33 dtk) LONG TAKE: hujan deras malam, jalan jadi lumpur (kalimat 10)
      // hujan = Weather 'rain' di set.tsx (streetcar kit) + DIM 0,7 di look.ts; bukan extra di sini
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // pose tahan di bawah hujan
      // z 25,2-25,6: SEMUA prajurit di depan bidang kamera MS (kamera di z~26,7) — sebelumnya z 26,5-27,0
      // menempel/belakang bidang kamera -> proyeksi terbalik menutup 100% frame (FGBLOCK) + sinar WS ke
      // radenwijaya x=-1,9 menembus pilar gapura jalan kiri; x radenwijaya -1,2 agar sinar WS bersih dari pilar
      P.push({who: 'radenwijaya', p: [-1.2, 0, 25.2], ...seq(lf, [[0, 'idle', 'tired']])});
      P.push({who: 'prajurit', p: [-2.3, 0, 25.6], ...seq(lf, [[0, 'idle', 'tired']])});
      P.push({who: 'prajurit', p: [1.3, 0, 25.6], ...seq(lf, [[0, 'idle', 'tired']])});
      break; }
    case 'pagi': {   // S10 pagi f990-1080 (33-36 dtk): pagi, pasukan masih di tempat yang sama, berdiri lelah (kalimat 11)
      P.push({who: 'radenwijaya', p: [-1.9, 0, 26.5], ...seq(lf, [[0, 'slump', 'tired']])});   // x=-1.9: wajah tidak lagi tepat di belakang penghalang dari kamera utara
      P.push({who: 'prajurit', p: [-1.0, 0, 27], ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(1.5), 'idle', 'tired']])});
      P.push({who: 'prajurit', p: [1.0, 0, 27], ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(1.5), 'idle', 'tired']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // penghalang masih di gerobak
      break; }
    case 'jawab': {   // S11 jawab f1080-1230 (36-41 dtk) REVEAL: 2 penjaga kota di gapura utama z=18 (kalimat 12, "Jadi,")
      // gerbang TIDAK beranimasi menutup (geometri kit statis) — aksi 'push' penjaga + pull-out kamera = reveal
      P.push({who: 'prajurit', p: [-1.5, 0, 19], ...seq(lf, [[0, 'push', 'proud'], [F(3.0), 'present', 'proud']])});
      P.push({who: 'prajurit', p: [1.5, 0, 19], ...seq(lf, [[0, 'push', 'proud'], [F(3.0), 'present', 'proud']])});
      break; }
    case 'siap': {   // S12 siap f1230-1350 (41-45 dtk): penjaga kota bersiap di gerbang (kalimat 13)
      P.push({who: 'prajurit', p: [-1.5, 0, 19], ...seq(lf, [[0, 'point', 'proud'], [F(2.0), 'idle', 'proud']])});
      P.push({who: 'prajurit', p: [1.5, 0, 19], ...seq(lf, [[0, 'idle', 'proud'], [F(2.0), 'point', 'proud']])});
      break; }
    case 'jalan': {   // S13 jalan f1350-1530 (45-51 dtk): pasukan akhirnya jalan ke kota, lelah (kalimat 14)
      // kolom memutar DIAGONAL melewati sisi gerobak (x -0,87 / +0,67 saat z=24) — tidak menembus kotak cart
      P.push({who: 'radenwijaya', p: walkPath([-1.5, 0, 26], 0.3, -0.95, [[0, 0.9, 5.4]], lf), pace: 0.9,
        ...seq(lf, [[0, 'tiredWalk', 'tired']])});
      P.push({who: 'prajurit', p: walkPath([-2.2, 0, 26.5], 0.2, -0.98, [[0, 0.9, 5.4]], lf), pace: 0.9,
        ...seq(lf, [[0, 'tiredWalk', 'tired']])});
      P.push({who: 'prajurit', p: walkPath([1.6, 0, 26.5], -0.35, -0.94, [[0, 0.9, 5.4]], lf), pace: 0.9,
        ...seq(lf, [[0, 'tiredWalk', 'tired']])});
      break; }
    case 'payoff': {   // S14 payoff f1530-1800 (51-60 dtk): gerobak KOSONG di jalan, kota di kejauhan (kalimat 15)
      // DEVIASI vs shot-list: figure_action "senyum tipis" tidak bisa distage — tidak ada wajah
      // (gerobak kosong per visual shot ini); tidak ada tokoh di shot ini.
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts, extra: ex, cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length, props: PR};
}
