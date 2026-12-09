// STAGING #03 Gerobak — "Kenapa Satu Gerobak Bisa Menghentikan Satu Pasukan?" (60 dtk, 14 shot).
// Sumber: video/gerobak-pasukan/shot-list.csv + brief.md + script.md (15 kalimat).
// Konvensi: basis (x,z) = posisi AWAL; gerak = segmen walk (posisi = fungsi murni frame);
// beat = seq() aksi rig; t lokal detik -> frame (t*30). TOTAL 1800f, 14 shot.
// Set: kit Majapahit SAJA — jalan tanah z 11..33 (x -3,5..3,5) = jalan sempit,
// gapura jalan z=30 (pasukan masuk), gapura utama z=18 (gerbang kota, reveal jawab).
// Tebing/jurang TIDAK ADA di kit mana pun — tembok istana kiri/kanan jadi kesan terkurung (deviasi, lihat laporan).
// PEMETAAN TOKOH (brief -> Who kit; LOOKS di engine/chars/charparts.ts — warna/topi FIX per Who,
//   TIDAK bisa di-override per video dari file ini; variasi warna = ganti Who, bukan ganti warna):
//   si penghalang (topi cap + baju polos, rakyat biasa) -> 'man' (v2, dulu 'petani': cap abu-abu #5a5866,
//     overalls krem #ece0c6 + kumis, bigArms — pekerja kekar, BEDA dari hijau zaitun v1; topi cap terpenuhi)
//   komandan (helm + baju komando) -> 'gajahmada' (v2, dulu 'radenwijaya': setelan coklat gelap #5d2f1e +
//     cap emas #d9a441 + kumis, wide 1,22 — panglima berkumis, BEDA dari merah v1; cap emas = proxy helm,
//     dasi-accent emas = proxy selendang per komentar charparts Majapahit #6)
//   prajurit/penjaga (seragam pasukan) -> 'mongol' (v2, dulu 'prajurit': cap coklat #6b3a2a,
//     setelan abu-abu kecoklatan #4a4440 — BEDA dari cap biru + abu-abu gelap v1)
//   BATAS KIT (jujur): ikat kepala/caping/helm kerucut TIDAK ADA di kit (HatKind hanya fedora/cloche/cap/boater);
//   biru dongker lusuh / hitam arang / cap hijau lumut (tabel variasi v2-comparison) TIDAK BISA dibuat tanpa
//   edit engine LOOKS — di luar batas Tahap 2. Who di atas adalah padanan terdekat yang SUDAH ADA di kit.
// FORMASI v2 (T3): S2/S4 baris 2-2 (depan 2 + belakang 2 sejajar), bukan kolom tunggal v1.
// EMOSI (peta seperti Majapahit; hanya neutral/proud/sad/surprised/happy/tired):
//   serious/determined -> 'proud' | kaget -> 'surprised' | lelah -> 'tired' | tenang -> 'neutral'
//   tertawa -> 'happy' (cheer). 'angry' TIDAK PERNAH dipakai.
// GEROBAK: CartP grocery kit (wood=1, sc=1.35 — v2: 1,2 -> 1,35, poin 15 v2-comparison,
//   tinggi jok ~0,5 m = tinggi duduk sit; gerobak lebih besar, roda + gagang lebih terbaca),
//   posisi TETAP [0,0,24] di tengah jalan, ry=PI/2 (panjang searah jalan) —
//   KECUALI shot hook: ry=PI/2+0,35 (v2, poin 15: putar ~20° supaya sisi gerobak +
//   roda samping terlihat dari kamera MS, bukan ujung saja seperti peti).
//   Batu pengunci =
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
const CART: CartP = {p: [0, 0, 24], ry: Math.PI / 2, wood: 1, wheels: 1, b1: 0, b2: 0, fill: 0, sc: 1.35};
const HOLD = {p: [0, 0, 24] as V3, ry: Math.PI / 2, sc: 1.35, id: 0, k: 1};
/** penghalang duduk di atas gerobak, tangan di gagang (hold id 0 = bebas flag PC) */
const sitter = (lf: number, list: [number, 'idle' | 'lookSide' | 'point', ('neutral' | 'surprised')?][], extra: Partial<PersonP> = {}): PersonP => ({
  who: 'man', p: [0, 0, 24], sit: true, hold: HOLD,
  ...seq(lf, list as [number, any, any][]), gaze: [0, 1.2, 30], ...extra,
});

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], PR: HandProp[] = [];
  const ex: string[] = [];
  // v2: gerobak diputar +0,35 rad HANYA di shot hook (sisi + roda terlihat dari kamera MS);
  // shot lain tetap ry=PI/2 (panjang searah jalan). Hold penghalang di hook ikut ry gerobak.
  const cartRy = s.name === 'hook' ? Math.PI / 2 + 0.35 : Math.PI / 2;
  const carts: CartP[] = [{...CART, ry: cartRy}];   // gerobak selalu di tengah jalan, semua shot
  switch (s.name) {
    case 'hook': {   // S1 hook f0-90 (0-3 dtk): penghalang duduk di gerobak, menatap ke depan (kalimat 1)
      // v2: hold ikut ry gerobak hook (PI/2+0,35) supaya tangan tetap di gagang gerobak yang diputar
      P.push(sitter(lf, [[0, 'idle', 'neutral']], {hold: {...HOLD, ry: cartRy}}));
      break; }
    case 'pasukan': {   // S2 pasukan f90-180 (3-6 dtk): FORMASI 2-2 mendekat dari gapura jalan z=30 (kalimat 2)
      // v2 (T3): baris 2-2 — depan 2 + belakang 2 sejajar; v1 kolom tunggal (komandan depan + 2 + 2 bg).
      // Baris depan |x|=1,0 (bukan 0,65): gates r2 gagal OCCL x13 — mongol di x=±0,65 terhalang badan
      // penghalang ('man' wide 1,18) saat lewat; ±1,0 terbukti aman di v1. Belakang ±1,3 (v1 juga aman).
      P.push({who: 'gajahmada', p: walkPath([-1.0, 0, 30], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'proud']])});
      P.push({who: 'mongol', p: walkPath([1.0, 0, 30], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'neutral']])});
      for (const bx of [-1.3, 1.3])   // baris belakang (bg)
        P.push({who: 'mongol', p: walkPath([bx, 0, 30.8], 0, -1, [[0, 1.1, 3.3]], lf), pace: 1.1, bg: true,
          ...seq(lf, [[0, 'walk', 'neutral']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // penghalang sudah di gerobak, jauh di depan kolom
      if (lf < F(2.5)) ex.push('dust');   // debu kecil di kaki barisan
      break; }
    case 'tanya': {   // S3 tanya f180-270 (6-9 dtk): MCU wajah — kaget lalu tenang (kalimat 3)
      P.push(sitter(lf, [[0, 'lookSide', 'surprised'], [F(1.2), 'idle', 'neutral']]));
      break; }
    case 'buru': {   // S4 buru f270-420 (9-14 dtk) LONG TAKE: FORMASI 2-2 masuk frame, BERHENTI di z=25 (kalimat 4-5)
      // v2 (T3): baris 2-2 seperti S2. Baris depan berhenti 1 m sebelum gerobak (z=24) — tidak menembus kotak cart (checker PC)
      // Baris depan |x|=1,0 (bukan 0,65): gates r2 gagal OCCL x5 di f320-328 — mongol di x=±0,65 terhalang
      // penghalang saat lewat; ±1,0 terbukti aman di v1. Belakang ±1,3.
      P.push({who: 'gajahmada', p: walkPath([-1.0, 0, 29], 0, -1, [[0, 1.1, 4.0]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'proud'], [F(3.7), 'idle', 'proud']])});
      P.push({who: 'mongol', p: walkPath([1.0, 0, 29], 0, -1, [[0, 1.1, 4.0]], lf), pace: 1.1,
        ...seq(lf, [[0, 'walk', 'neutral'], [F(3.7), 'idle', 'neutral']])});
      for (const bx of [-1.3, 1.3])   // baris belakang (bg), berhenti di z=26,2
        P.push({who: 'mongol', p: walkPath([bx, 0, 30.2], 0, -1, [[0, 1.1, 4.0]], lf), pace: 1.1, bg: true,
          ...seq(lf, [[0, 'walk', 'neutral'], [F(3.7), 'idle', 'neutral']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));
      break; }
    case 'sempit': {   // S5 sempit f420-510 (14-17 dtk): gerobak di tengah jalan, penghalang menunjuk jalan (kalimat 6)
      P.push(sitter(lf, [[0, 'point', 'neutral'], [F(1.5), 'idle', 'neutral']]));
      break; }
    case 'tertawa': {   // S6 tertawa f510-600 (17-20 dtk): 2 mongol tertawa + menunjuk, penghalang berkeringat (kalimat 7)
      // v2-r3: kedua penertawa digeser ke KIRI (x=-1,7 dan -0,7; yang paling kiri di-push DULU supaya
      // findPerson('mongol') mengembalikan dia) — kamera WS kini membingkai ['mongol','man'] (rentang
      // x -1,7..0) sehingga KEDUA penertawa + penghalang + gerobak masuk frame. Di r1/r2 kamera WS hanya
      // pada 'mongol' pertama (x=-0,9) sehingga penertawa ke-2 (x=+0,9) di luar frame. Komandan tetap
      // di [0, 28,5] di belakang penghalang (tersembunyi, bukan di tepi — EDGE tertawa0 r2 x13 hilang).
      P.push({who: 'mongol', p: [-1.7, 0, 26],
        ...seq(lf, [[0, 'cheer', 'happy'], [F(1.5), 'point', 'happy']])});
      P.push({who: 'mongol', p: [-0.7, 0, 26],
        ...seq(lf, [[0, 'cheer', 'happy'], [F(1.5), 'point', 'happy']])});
      P.push({who: 'gajahmada', p: [0, 0, 28.5], ...seq(lf, [[0, 'idle', 'proud']])});   // v2: z=27,5 -> 28,5 — gates r2 EDGE tertawa0 x45: wajah komandan terpotong tepi atas frame WS; mundur 1 m menarik kepalanya ke dalam frame
      P.push(sitter(lf, [[0, 'idle', 'neutral']], {sweat: true}));   // tetes keringat biru di tokoh (sweat rig)
      break; }
    case 'diam': {   // S7 diam f600-690 (20-23 dtk): penghalang diam, pose tahan, menatap (kalimat 8)
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));
      break; }
    case 'dorong': {   // S8 dorong f690-840 (23-28 dtk) LONG TAKE: komandan + 2 mongol mendorong, roda terkunci batu (kalimat 9)
      // v2 (poin 9 v2-comparison): tahan dulu 1,0 dtk, BARU dorong — kontak di F(1.0), debu hanya di
      // jendela kontak [F(1.0), F(1.6)] (1 momen, bukan 4 dtk). Sebelumnya push langsung sejak frame 0.
      P.push({who: 'gajahmada', p: [0, 0, 25.0], hold: HOLD,
        ...seq(lf, [[0, 'idle', 'proud'], [F(1.0), 'push', 'proud']])});   // tangan di gagang (hold), dorong ke arah -z (kota)
      P.push({who: 'mongol', p: [-0.85, 0, 25.0], ...seq(lf, [[0, 'idle', 'neutral'], [F(1.0), 'push', 'neutral']])});
      P.push({who: 'mongol', p: [0.85, 0, 25.0], ...seq(lf, [[0, 'idle', 'neutral'], [F(1.0), 'push', 'neutral']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // penghalang tetap duduk, tidak bergerak
      if (lf >= F(1.0) && lf < F(1.6)) ex.push('dust');   // percikan kecil di frame kontak (v2: dulu lf < F(4.0))
      break; }
    case 'hujan': {   // S9 hujan f840-990 (28-33 dtk) LONG TAKE: hujan deras malam, jalan jadi lumpur (kalimat 10)
      // hujan = Weather 'rain' di set.tsx (streetcar kit) + DIM 0,7 di look.ts; bukan extra di sini
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // pose tahan di bawah hujan
      // z 25,2-25,6: SEMUA mongol di depan bidang kamera MS (kamera di z~26,7) — sebelumnya z 26,5-27,0
      // menempel/belakang bidang kamera -> proyeksi terbalik menutup 100% frame (FGBLOCK) + sinar WS ke
      // gajahmada x=-1,9 menembus pilar gapura jalan kiri; x gajahmada -1,2 agar sinar WS bersih dari pilar
      P.push({who: 'gajahmada', p: [-1.2, 0, 25.2], ...seq(lf, [[0, 'idle', 'tired']])});
      P.push({who: 'mongol', p: [-2.3, 0, 25.6], ...seq(lf, [[0, 'idle', 'tired']])});
      P.push({who: 'mongol', p: [1.3, 0, 25.6], ...seq(lf, [[0, 'idle', 'tired']])});
      break; }
    case 'pagi': {   // S10 pagi f990-1080 (33-36 dtk): pagi, pasukan masih di tempat yang sama, berdiri lelah (kalimat 11)
      P.push({who: 'gajahmada', p: [-1.9, 0, 26.5], ...seq(lf, [[0, 'slump', 'tired']])});   // x=-1.9: wajah tidak lagi tepat di belakang penghalang dari kamera utara
      P.push({who: 'mongol', p: [-1.0, 0, 27], ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(1.5), 'idle', 'tired']])});
      P.push({who: 'mongol', p: [1.0, 0, 27], ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(1.5), 'idle', 'tired']])});
      P.push(sitter(lf, [[0, 'idle', 'neutral']]));   // penghalang masih di gerobak
      break; }
    case 'jawab': {   // S11 jawab f1080-1230 (36-41 dtk) REVEAL: 2 penjaga kota di gapura utama z=18 (kalimat 12, "Jadi,")
      // gerbang TIDAK beranimasi menutup (geometri kit statis) — aksi 'push' penjaga + pull-out kamera = reveal
      P.push({who: 'mongol', p: [-1.5, 0, 19], ...seq(lf, [[0, 'push', 'proud'], [F(3.0), 'present', 'proud']])});
      P.push({who: 'mongol', p: [1.5, 0, 19], ...seq(lf, [[0, 'push', 'proud'], [F(3.0), 'present', 'proud']])});
      break; }
    case 'siap': {   // S12 siap f1230-1350 (41-45 dtk): penjaga kota bersiap di gerbang (kalimat 13)
      P.push({who: 'mongol', p: [-1.5, 0, 19], ...seq(lf, [[0, 'point', 'proud'], [F(2.0), 'idle', 'proud']])});
      P.push({who: 'mongol', p: [1.5, 0, 19], ...seq(lf, [[0, 'idle', 'proud'], [F(2.0), 'point', 'proud']])});
      break; }
    case 'jalan': {   // S13 jalan f1350-1530 (45-51 dtk): pasukan akhirnya jalan ke kota, lelah (kalimat 14)
      // kolom memutar DIAGONAL melewati sisi gerobak (x -0,87 / +0,67 saat z=24) — tidak menembus kotak cart
      P.push({who: 'gajahmada', p: walkPath([-1.5, 0, 26], 0.3, -0.95, [[0, 0.9, 5.4]], lf), pace: 0.9,
        ...seq(lf, [[0, 'tiredWalk', 'tired']])});
      P.push({who: 'mongol', p: walkPath([-2.2, 0, 26.5], 0.2, -0.98, [[0, 0.9, 5.4]], lf), pace: 0.9,
        ...seq(lf, [[0, 'tiredWalk', 'tired']])});
      P.push({who: 'mongol', p: walkPath([1.6, 0, 26.5], -0.35, -0.94, [[0, 0.9, 5.4]], lf), pace: 0.9,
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
