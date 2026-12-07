// KAMERA #6 Majapahit — 24 take (hard cut antar sub-shot, glide = key ke-2 dalam satu take).
// Grammar kit: push-in mendarat di kata narasi, creep selalu jalan (push > 1 di semua setup),
// hard cut hanya antar sub-shot. ATURAN LANE: dof: 0 di SETIAP setup (cInf 0, tanpa kecuali).
// Pemetaan pushK lama (per-frame) -> push kit (skala akhir): 0,0008-0,001 -> 1.02;
// 0,002 -> 1.04; 0,003 -> 1.06 (kit mengalikan (push-1) dengan CREEP 2,5).
// `at` = detik absolut (SHOT_REAL spec §3). Kamera ikut driver: semua subjek adalah tokoh
// hasil simulasi stage(f) — solver mengikuti posisi mereka, bukan path manual.
// HUKUM KE-4 (tiap take): sumber gerak + mekanisme bigchange tertulis di `why`.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  map: [[0, 34, -2], [20, 9, 2]],   // peta 98 titik di langit (S5b/S9)
  letterGround: [[10.5, 0.1, 8.5], [0.3, 0.2, 0.3]],   // surat tua di tanah (S10a)
};

const D0 = {dof: 0} as const;   // cInf 0 — ditempel di setiap setup
export const TAKES: Take[] = [
  // ---- S1 hook (Hk4: gerak = utusan lari 5,9 m + jalan 2,3 m; bigchange dari latar jalan/gapura yang bergeser + lift surat) ----
  {name: 'hook', why: 'Hk4: tracking CU utusan lari — latar jalan + gapura bergeser, wajah ~20%H, surat di tangan', keys: [
    K(R.hook, 'utusan', 'CU', 180, 4, 44, {...D0, push: 1.04, sy: 0.1})]},
  {name: 'hook-b', why: 'Hk4: side tracking — kaki melangkah + lift surat di ujung (look naik ikut surat)', keys: [
    K(R.hook + 133 / 30, 'utusan', 'MS', 90, 5, 46, {...D0, push: 1.03, sy: 0.1})]},
  // ---- S2 1293 (Hk4: gerak = lengan menunjuk + Mongol mundur diagonal + GM masuk; bigchange dari armada yang menjauh + aerial) ----
  {name: '1293', why: 'Hk4: dolly CU Wijaya — lengan menunjuk naik mengikuti kata "1293"', keys: [
    K(R['1293'], 'radenwijaya', 'CU', 27, 6, 44, {...D0, push: 1.02, sy: 0.1})]},
  {name: '1293-b', why: 'Hk4: aerial armada mundur — 2 jong kecil menjauh 30 m + kamera turun mengikuti', keys: [
    K(R['1293'] + 120 / 30, 'pos:0,3,-70,14', 'WS', 0, 38, 50, {...D0, crane: -8, push: 1.02})]},
  {name: '1293-c', why: 'Hk4: follow GM masuk (walkProud 2 m) — kamera ikut driver dari selatan', keys: [
    K(R['1293'] + 170 / 30, 'gajahmada', 'MS', 0, 4, 44, {...D0, push: 1.03})]},
  // ---- S3 sumpah (Hk4: gerak = sumpah lengan tegak + serah surat berpindah tangan; bigchange dari handover + bow) ----
  {name: 'sumpah', why: 'Hk4: medium-wide 4 tokoh — GM masuk + sumpah; candi jadi latar', keys: [
    K(R.sumpah, ['gajahmada', 'hayamwuruk', 'radenwijaya', 'utusan'], 'WS', 10, 35, 44, {...D0, push: 1.02})]},
  {name: 'sumpah-b', why: 'Hk4: ARMS handover — lengan sumpah + titik serah di tengah; sy +0.2 tahan tangan+surat di atas 62%H (anti-f625)', keys: [
    K(R.sumpah + 117 / 30, ['arms:gajahmada', 'arms:utusan'], 'MCU', 0, 5, 46, {...D0, push: 1.03, sy: 0.2})]},
  {name: 'sumpah-c', why: 'Hk4: look bergeser GM->utusan mengikuti surat berpindah tangan; sy +0.15 jaga lift di atas pita subtitle', keys: [
    K(R.sumpah + 188 / 30, ['gajahmada', 'utusan'], 'MS', 15, 5, 46, {...D0, push: 1.03, sy: 0.15})]},
  // ---- S4 puncak (Hk4: gerak = tarik tali berirama 2 pelaut + sorak; bigchange dari layar/geladak bergoyang + pasar) ----
  {name: 'puncak', why: 'Hk4: geladak jong — pull berirama + goyang kapal; glide ke haluan timur-laut (bukan cut)', keys: [
    K(R.puncak, 'pelaut', 'WS', 0, 10, 46, {...D0, push: 1.02, sx: -0.08}),   // C4: sx -0,08 — pelaut kanan terpotong tepi kanan (EDGE x22 f778-820); geser grup 4% lebar frame ke kiri
    K(R.puncak + 94 / 30 + 0.3, 'pelaut', 'WS', 151, 12, 46, {...D0, move: 'dolly', lead: 0.3, dur: 1.933, push: 1.02})]},   // glide f822-880: ts = at-lead = f822, te = f880
  {name: 'puncak-b', why: 'Hk4: pasar dari utara — 4 pedagang present/wave/pour/carry serentak t6,58 (pos grup, kios di latar); kamera ~15 m di utara', keys: [
    K(R.puncak + 152 / 30, 'pos:16,1,13,3', 'WS', 180, 25, 46, {...D0, push: 1.03, sy: 0.1})]},
  // ---- S5 kitab (Hk4: gerak = quill menulis + kneelWrite + lightPoint; bigchange dari 98 titik yang menyala berurutan) ----
  {name: 'kitab', why: 'Hk4: juru tulis + HW — quill/lontar di dada (sy +0.15 tahan di atas 62%H, anti-f625); badan+lengan+meja terbaca', keys: [
    K(R.kitab, ['jurutulis', 'hayamwuruk'], 'MS', -25, 45, 50, {...D0, push: 1.03, sy: 0.15})]},
  {name: 'kitab-b', why: 'Hk4: crane ke peta langit — titik menyala 0->1 dari Jawa menyebar (mapProgressAt); kamera naik ~16->33 m (el -9->-3)', keys: [
    K(R.kitab + 120 / 30, 'pos:0,34,-2,20', 'WS', 12, -9, 48, {...D0, crane: 6, push: 1.02})]},
  // ---- S6 Trowulan (Hk4: gerak = utusan masuk kota 5,8 m + warga latar berjalan; bigchange dari gapura/kota yang dilewati) ----
  {name: 'Trowulan', why: 'Hk4: aerial kota bata merah — establishing, aerial naik 29->72 m ke arah gapura (crane +20; turun tak mungkin — tembok 4 m menutup muka dari selatan)', keys: [
    K(R.Trowulan, 'pos:0,5,14,16', 'WS', -5, 12, 46, {...D0, crane: 20, push: 1.02})]},   // C4: pos y 2->5 — sinar cam->pos lewati ambang gapura (y 4,1-5,2). y=4 perbaiki f1254-1278 tapi JEBAK f1232/1240 (rayY@z17,4 4,97/5,07 di dalam ambang); y=5 lolos semua frame (margin min 0,77 di f1232)
  {name: 'Trowulan-b', why: 'Hk4: follow utusan masuk kota — kamera ikut driver 5 m dari selatan, jalan terbaca', keys: [
    K(R.Trowulan + 48 / 30, 'utusan', 'MS', 0, 5, 44, {...D0, push: 1.03})]},
  {name: 'Trowulan-c', why: 'Hk4: dua tokoh berdampingan — handover + lift HW; sy +0.2 tahan surat di atas 62%H (anti-f625)', keys: [
    K(R.Trowulan + 87 / 30, ['hayamwuruk', 'utusan'], 'FS', 0, 5, 40, {...D0, push: 1.03, sy: 0.2})]},
  // ---- S7 takhta (Hk4: gerak = HW melangkah ke takhta + Wijaya march + prajurit maju; bigchange dari kubu yang saling mendekat) ----
  {name: 'takhta', why: 'Hk4: HW menunjuk menuduh lalu melangkah — kamera ikut worldX HW; sy +0.15 jaga tubuh di atas pita subtitle', keys: [
    K(R.takhta, 'hayamwuruk', 'MS', 20, 5, 44, {...D0, push: 1.03, sy: 0.15})]},
  {name: 'takhta-b', why: 'Hk4: two-shot kubu Wijaya — march + shakeFist + handToHilt serentak t5,4; midX mengikuti kedua tokoh', keys: [
    K(R.takhta + 113 / 30, ['radenwijaya', 'prajurit'], 'FS', 10, 35, 46, {...D0, push: 1.02, sy: 0.1})]},
  // ---- S8 pelabuhan (Hk4: gerak = kapal menjauh 34 m + pedagang berjalan pergi; bigchange dari laut/geladak yang bergeser) ----
  {name: 'pelabuhan', why: 'Hk4: kapten melambai dari geladak yang menjauh — kamera ikut kapal (driver), masjid di latar kanan', keys: [
    K(R.pelabuhan, 'kapten', 'MS', 0, 6, 46, {...D0, push: 1.03, sy: 0.1})]},
  {name: 'pelabuhan-b', why: 'Hk4: pedagang walkTired pergi + menoleh ke masjid — kepala ~55%H, sy +0.15 di atas pita subtitle', keys: [
    K(R.pelabuhan + 106 / 30, 'pedagang', 'MS', 0, 4, 46, {...D0, push: 1.03, sy: 0.15})]},
  // ---- S9 twist (Hk4: gerak = petani berhenti + gasp + pointDown + shadeEyes; bigchange dari peta yang PADAM + sawah/candi) ----
  {name: 'twist', why: 'Hk4: low-angle dari dalam sawah ikut petani — candi masuk frame atas (look ke y=1,8)', keys: [
    K(R.twist, 'petani', 'MS', 0, 2, 48, {...D0, push: 1.04, sy: 0.1})]},
  {name: 'twist-b', why: 'Hk4: aerial oblik 10 frame — langit 24% + candi + sawah; jeda napas sebelum close-up', keys: [
    K(R.twist + 61 / 30, 'pos:0,8,56,14', 'WS', 0, 38, 46, {...D0, crane: 0, push: 1.02})]},
  {name: 'twist-c', why: 'Hk4: two-shot petani — bow + shadeEyes serentak; peta padam 1->0 di langit (mapFadeAt)', keys: [
    K(R.twist + 71 / 30, 'petani', 'WS', 0, 5, 46, {...D0, push: 1.06, sy: 0.1})]},
  // ---- S10 outro (Hk4: gerak = pickUp surat + wave anak + bow warga + crane up; bigchange dari tangan yang mengambil + lambaian) ----
  {name: 'outro', why: 'Hk4: close-up surat tua di tanah — kamera dekat 2,6 m, anak masuk frame mengambil (grab f2074)', keys: [
    K(R.outro, 'kid', 'MCU', 47, 8, 42, {...D0, push: 1.06, sy: 0.1})]},
  {name: 'outro-b', why: 'Hk4: anak melambai (satu-satunya happy) + warga bow — kamera dari utara (petani di belakang anak, bukan di depan); look naik ikut tangan', keys: [
    K(R.outro + 66 / 30, 'kid', 'MS', 180, 5, 42, {...D0, push: 1.04, sy: 0.15})]},
  {name: 'outro-c', why: 'Hk4: crane up menutup — pull-back EWS dari kid ke pemandangan (take terpisah agar blend dolly tidak mencampur kamera kid; subjek pos target)', keys: [
    K(R.outro + 116 / 30, 'pos:0,2,10,18', 'EWS', -35, 30, 46, {...D0, push: 1.06}),
    K(R.outro + 116 / 30 + 0.3, 'pos:0,2,10,18', 'EWS', -35, 30, 42, {...D0, move: 'dolly', lead: 0.3, dur: 0.5, push: 1.0})]},   // crane f2130-2145 (ts = at-lead = f2130); az -35 menjauhi menara (11,15)
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
