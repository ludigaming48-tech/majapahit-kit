// STAGING #6 Majapahit — isi konten per content-spec.md §2 (bukan template contoh).
// Konvensi: basis (x,z) = posisi AWAL; gerak = segmen walk (posisi = fungsi murni frame);
// beat = seq() aksi rig; t lokal detik -> frame (t*30). TOTAL 2145f, 10 shot.
// EMOSI (kit Expr tidak punya serious/determined/grief/shocked/awe/curious — peta ini dipakai):
//   serious -> 'neutral' | determined -> 'proud' | sad/grief -> 'sad'
//   shocked/awe -> 'surprised' | tired -> 'tired' | neutral -> 'neutral' | curious -> 'neutral'
//   happy HANYA: anak S10 wave (satu-satunya senyum video, spec §6.6); S2/S4 'happy' mengikuti
//   beat eksplisit spec §2 (cheer/waveBig di shot non-tragic). 'angry' TIDAK PERNAH dipakai.
// JENDELA PROP SURAT (koreografi, spec §6.7) dipertahankan persis:
//   S1 utusan pegang sepanjang shot | S3 GM u 0,55-0,75 -> utusan u>=0,75 (lift t6,36, BUKAN t5,83)
//   S6 utusan u6 0,51-0,75 -> HW u6>=0,75 | S10 anak pegang sejak grab f2074 s.d. akhir.
// Kamera ikut driver: posisi tokoh di sini adalah SATU-SATUNYA sumber gerak (solver kamera
// membaca stage(f)); tidak ada path kamera manual.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {shipBobAt, departAt} from '../../engine/kits/majapahit/majapahit';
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

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [], PR: HandProp[] = [];
  const ex: string[] = [];
  switch (s.name) {
    case 'hook': {   // S1 hook f0-234: utusan lari dari gapura (z=30) ke halaman, bawa surat raja
      const p = walkPath([0, 0, 30], 0, -1, [[0, 2.1, 5.9], [F(2.8), 0.85, 2.3]], lf);
      P.push({who: 'utusan', p, pace: lf < F(2.8) ? 2.1 : 0.85,
        ...seq(lf, [[0, 'walk', 'neutral'], [F(2.8), 'walk', 'sad'], [F(4.2), 'slump', 'sad'], [F(5.84), 'lookSide', 'surprised'], [F(6.5), 'present', 'neutral']]),
        gaze: 'cam'});
      PR.push({who: 'utusan', hand: 'R', kind: 'letter'});   // surat di tangan sepanjang S1
      if (lf < F(5.5)) ex.push('dust');   // debu jalan di kaki selama lari + jalan
      break; }
    case '1293': {   // S2 1293 f234-474: Wijaya menunjuk kapal Mongol mundur; GM masuk di akhir
      P.push({who: 'radenwijaya', p: [4, 0, 10],
        ...seq(lf, [[0, 'lookUp', 'neutral'], [F(1.5), 'point', 'neutral'], [F(3.32), 'point', 'proud'], [F(5.51), 'proud', 'proud']])});
      P.push({who: 'prajurit', p: [7.5, 0, 10.5], ...seq(lf, [[0, 'idle', 'neutral'], [F(5.51), 'cheer', 'happy']])});
      P.push({who: 'prajurit', p: walkPath([0, 0, 15], 0, -1, [[F(3.32), 0.64, 3.0]], lf), pace: 0.64,
        ...seq(lf, [[0, 'idle', 'neutral'], [F(3.32), 'walk', 'proud']])});
      P.push({who: 'mongol', p: walkPath([5, 0, 12], 0.707, -0.707, [[0, 1.25, 2.8]], lf), pace: 1.25,
        ...seq(lf, [[0, 'tiredWalk', 'tired']])});
      P.push({who: 'mongol', p: walkPath([6.5, 0, 12.5], 0.707, -0.707, [[F(0.3), 1.25, 2.8]], lf), pace: 1.25,
        ...seq(lf, [[0, 'idle', 'tired'], [F(0.3), 'tiredWalk', 'tired']])});
      P.push({who: 'gajahmada', p: walkPath([2, 0, 12], 0, -1, [[F(5.51), 0.95, 2.0]], lf), pace: 0.95,
        ...seq(lf, [[0, 'idle', 'proud'], [F(5.51), 'walk', 'proud']])});
      break; }
    case 'sumpah': {   // S3 sumpah f474-728 (tragic): GM bersumpah lalu serah surat ke utusan
      P.push({who: 'gajahmada', p: walkPath([3.5, 0, 12], 0, -1, [[0, 0.95, 2.0]], lf), pace: 0.95,   // C4: x 0->3,5 — x=0 berdiri DI DALAM tangga candi (anak tangga 1: x -2..2, y 0,7..1,3, z 9,5..11,3; kepala y 1,1 terkubur, sumpah-b tak terbaca)
        ...seq(lf, [[0, 'walk', 'proud'], [F(1.46), 'sumpah', 'proud'], [F(4.43), 'present', 'proud']])});
      P.push({who: 'hayamwuruk', p: [-4, 0, 11], ...seq(lf, [[0, 'bow', 'neutral']])});
      P.push({who: 'radenwijaya', p: [6.5, 0, 11], ...seq(lf, [[0, 'idle', 'neutral'], [F(4.43), 'bow', 'neutral']])});   // C4: x 4,5->6,5 — hindari tabrakan dengan utusan baru (4,7)
      P.push({who: 'utusan', p: walkPath([4.7, 0, 11.2], -0.35, -0.94, [[F(4.43), 1.0, 1.0]], lf), pace: 1.0,   // C4: x 1,2->4,7 — keluar dari tangga candi (kepala terkubur di anak tangga 1); akhir (4,35,10,26), jarak ke GM 0,89 m (handover)
        ...seq(lf, [[0, 'idle', 'neutral'], [F(4.43), 'present', 'neutral'], [F(7.43), 'bowDeep', 'neutral']])});
      // jendela surat: GM u 0,55-0,75 (lf 140-191) -> utusan u>=0,75 (lf>=191; lift t6,36 = lf 191)
      if (lf >= 140 && lf < 191) PR.push({who: 'gajahmada', hand: 'R', kind: 'letter'});
      if (lf >= 191) PR.push({who: 'utusan', hand: 'R', kind: 'letter'});
      break; }
    case 'puncak': {   // S4 puncak f728-1020: geladak jong (pelaut tarik tali) lalu pasar ramai
      const deckY = shipBobAt(f) + 2.2;
      P.push({who: 'pelaut', p: [-2, deckY, -71], deck: true, ...seq(lf, [[0, 'pull', 'proud']])});
      P.push({who: 'pelaut', p: [2, deckY, -73], deck: true, ...seq(lf, [[0, 'idle', 'proud'], [F(0.5), 'pull', 'proud']])});
      P.push({who: 'pelaut', p: [0, deckY, -70], deck: true,
        ...seq(lf, [[0, 'idle', 'surprised'], [F(1.16), 'point', 'surprised'], [F(3.0), 'cheer', 'happy']])});
      P.push({who: 'pedagang', p: [16, 0, 12.3], ...seq(lf, [[0, 'idle', 'proud'], [F(6.58), 'present', 'proud']])});
      P.push({who: 'pedagang', p: [17.8, 0, 13.3], ...seq(lf, [[0, 'idle', 'happy'], [F(6.58), 'wave', 'happy']])});
      P.push({who: 'pedagang', p: [13.2, 0, 14.3], ...seq(lf, [[0, 'idle', 'neutral'], [F(6.58), 'pour', 'neutral']])});   // menuang kendi (spec §2: prop kendi)
      P.push({who: 'pedagang', p: walkPath([19, 0, 11.8], -0.97, 0.24, [[F(6.58), 0.9, 2.2]], lf), pace: 0.9, basket: lf >= F(6.58),
        ...seq(lf, [[0, 'idle', 'neutral'], [F(6.58), 'walk', 'neutral']])});
      // prop pasar t6,58-: roti di tangan pedagang-44 (idx 0, present), kendi di tangan pedagang-46 (idx 2, pour)
      if (lf >= F(6.58)) { PR.push({who: 'pedagang', hand: 'R', kind: 'bread', idx: 0}); PR.push({who: 'pedagang', hand: 'R', kind: 'jug', idx: 2}); }
      break; }
    case 'kitab': {   // S5 kitab f1020-1232 (tragic): juru tulis + lontar Nagarakretagama, peta menyala
      P.push({who: 'jurutulis', p: [-2, 0, 12], pointUp: lf >= F(4.9),
        ...seq(lf, [[0, 'readScroll', 'neutral'], [F(1.2), 'write', 'neutral'], [F(3.3), 'kneelWrite', 'neutral'],
          [F(4.9), 'point', 'surprised'], [F(6.1), 'point', 'surprised']])});
      PR.push({who: 'jurutulis', hand: 'both', kind: 'scroll'});   // lontar di kedua tangan sepanjang S5
      PR.push({who: 'jurutulis', hand: 'R', kind: 'quill'});   // quill di tangan kanan sepanjang S5
      P.push({who: 'hayamwuruk', p: [-4.5, 0, 12.5], ...seq(lf, [[0, 'idle', 'neutral'], [F(0.5), 'lookSide', 'neutral']])});
      break; }
    case 'Trowulan': {   // S6 Trowulan f1232-1407 (tragic): utusan masuk kota, serah surat ke HW
      P.push({who: 'utusan', p: walkPath([1.5, 0, 18], -0.22, -0.98, [[0, 1.93, 5.8]], lf), pace: 1.93,
        ...seq(lf, [[0, 'walk', 'proud'], [F(3.0), 'present', 'neutral'], [F(4.2), 'bowDeep', 'neutral']])});
      P.push({who: 'hayamwuruk', p: [-0.7, 0, 11.6],
        ...seq(lf, [[0, 'idle', 'neutral'], [F(3.0), 'present', 'neutral'], [F(4.4), 'present', 'neutral']])});
      // jendela surat S6: utusan u6 0,51-0,75 (lf 89-131) -> HW u6>=0,75 (lf>=131)
      if (lf >= 89 && lf < 131) PR.push({who: 'utusan', hand: 'R', kind: 'letter'});
      if (lf >= 131) PR.push({who: 'hayamwuruk', hand: 'R', kind: 'letter'});
      for (let i = 0; i < 5; i++) {   // warga latar: x = 4,2 + i*1,0 +/- hash, z = 17 - (i*1,3 % 4) — plaza timur, lepas dari jalan/gapura/sumbu kamera
        const hx = ((i * 37) % 10) / 10 * 0.6 - 0.3, bx = 4.2 + i * 1.0 + hx, bz = i === 0 ? 15 : 17 - ((i * 1.3) % 4);   // C4: i=0 mulai 2 m lebih utara — kamera Trowulan-b menyusulnya f1306 (dz 0,18 -> FGBLOCK 100%); dz kini >= ~1,0 sepanjang lintasan
        if (i === 2) P.push({who: 'kid', p: walkPath([bx, 0, bz], 0, -1, [[0, 0.55, 3.2]], lf), pace: 0.55,
          ...seq(lf, [[0, 'walk', 'neutral'], [F(2.0), 'wave', 'neutral']])});   // anak melambai NETRAL (tragic)
        else P.push({who: 'petani', p: walkPath([bx, 0, bz], 0, -1, [[0, 0.55, 3.2]], lf), pace: 0.55,
          ...seq(lf, [[0, 'walk', 'neutral']])});
      }
      break; }
    case 'takhta': {   // S7 takhta f1407-1627 (tragic, dim): perebutan takhta, dua kubu berhadapan
      P.push({who: 'hayamwuruk', p: walkPath([-5, 0, 9.8], 1, 0, [[F(1.4), 0.6, 1.5]], lf), pace: 0.6, gaze: [5, 1, 11],
        ...seq(lf, [[0, 'point', 'neutral'], [F(1.4), 'walk', 'neutral']])});
      P.push({who: 'radenwijaya', p: walkPath([5, 0, 11], -1, 0, [[F(4.4), 1.0, 2.0]], lf), pace: 1.0,
        ...seq(lf, [[0, 'idle', 'proud'], [F(4.4), 'walk', 'proud'], [F(5.4), 'shakeFist', 'proud']])});
      P.push({who: 'prajurit', p: [8, 0, 12],
        ...seq(lf, [[0, 'slump', 'sad'], [F(3.4), 'lookSide', 'neutral'], [F(5.4), 'handToHilt', 'neutral']])});
      P.push({who: 'prajurit', p: walkPath([-8, 0, 11.5], 0, -1, [[F(5.4), 1.0, 2.0]], lf), pace: 1.0,
        ...seq(lf, [[0, 'idle', 'proud'], [F(5.4), 'walk', 'proud']])});
      // pedang di pinggang prajurit timur (idx 0, handToHilt): gagang di tangan saat handToHilt (t5,4); tampak sepanjang shot
      PR.push({who: 'prajurit', hand: 'R', kind: 'sword', idx: 0});
      break; }
    case 'pelabuhan': {   // S8 pelabuhan f1627-1828 (tragic): kapten melambai dari kapal yang menjauh
      const dep = departAt(f), deckY = shipBobAt(f) + 2.2;
      P.push({who: 'kapten', p: [2.2, deckY, -72 - dep * 34], deck: true, ...seq(lf, [[0, 'wave', 'sad']])});
      P.push({who: 'pedagang', p: walkPath([-6, 0, -20], 0, 1, [[0, 0.6, 4.0]], lf), pace: 0.6,
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(4.82), 'lookSide', 'neutral']])});
      break; }
    case 'twist': {   // S9 twist f1828-2014 (golden, tragic): istana ditelan sawah; peta padam
      P.push({who: 'petani', p: walkPath([2.8, 0, 58], 0, -1, [[0, 0.8, 2.0]], lf), pace: 0.8,
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(2.0), 'lookSide', 'surprised'], [F(2.45), 'gasp', 'surprised'],
          [F(3.0), 'pointDown', 'sad'], [F(4.0), 'slump', 'sad']])});
      P.push({who: 'petani', p: walkPath([5.3, 0, 58], 0, -1, [[0, 0.8, 2.0]], lf), pace: 0.8,
        ...seq(lf, [[0, 'tiredWalk', 'tired'], [F(2.45), 'gasp', 'surprised'], [F(5.2), 'shadeEyes', 'sad']])});
      break; }
    case 'outro': {   // S10 outro f2014-2145 (sunyi, golden): surat tua diambil anak, lambaian perpisahan
      P.push({who: 'kid', p: [11.3, 0, 9.2],
        ...seq(lf, [[0, 'idle', 'sad'], [F(1.2), 'pickUp', 'sad'], [F(2.2), 'wave', 'happy']])});
      if (lf >= 60) PR.push({who: 'kid', hand: 'R', kind: 'letter'});   // surat di tangan sejak grab f2074 (lf 60)
      P.push({who: 'petani', p: [9, 0, 10.5], ...seq(lf, [[0, 'idle', 'neutral'], [F(2.2), 'bow', 'neutral']])});
      P.push({who: 'petani', p: [13, 0, 10.5], ...seq(lf, [[0, 'idle', 'neutral'], [F(2.2), 'bow', 'neutral']])});
      break; }
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: ex, cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length, props: PR};
}
