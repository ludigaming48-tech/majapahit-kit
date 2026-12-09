// KAMERA #03 Gerobak — 14 take, 1 take per shot (hard cut antar shot, glide = key ke-2 dalam satu take).
// Grammar kit: push-in mendarat di kata narasi, creep selalu jalan (push 1.08-1.10 di semua setup v2 —
// v2-comparison fix #4 / §B5: 1.02-1.04 terlalu kecil, gambar baru hanya 9,9/dtk; KECUALI 2 key pull-out
// reveal/payoff yang push-nya tetap 1.02 supaya push-in tidak melawan pull-out),
// hard cut hanya antar shot. ATURAN LANE: dof: 0 di SETIAP setup (cInf 0, tanpa kecuali).
// `at` = detik absolut (SHOT_REAL timeline gerobak — saat ini timeline.ts masih PLACEHOLDER,
// nilai R.* undefined sampai koordinator memasang timeline asli; struktur take sudah final).
// Kamera ikut driver: semua subjek adalah tokoh hasil simulasi stage(f) — solver mengikuti
// posisi mereka, bukan path manual. Subjek 'cart:0' = gerobak (camera.ts mendukung k='cart').
// HUKUM KE-4 (tiap take): sumber gerak + mekanisme bigchange tertulis di `why`.
// DEVIASI vs WORKFLOW-19-POINTS: dissolve 6f TIDAK didukung engine kit — semua transisi
// antar take adalah hard cut (pola yang sama dipakai Majapahit).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {};

const D0 = {dof: 0} as const;   // cInf 0 — ditempel di setiap setup
export const TAKES: Take[] = [
  // ---- S1 hook (gerak = penghalang duduk diam menatap; bigchange dari latar jalan + gapura yang membesar saat push-in) ----
  // v2-Tahap3 fix #4: push 1.04 -> 1.10 + key-2 compound (dolly + drift sy -0.1)
  {name: 'hook', why: 'MS penghalang duduk di gerobak — latar gerbang kota + jalan membesar ikut push-in, wajah ~20%H', keys: [
    K(R.hook, 'man', 'MS', 0, 4, 44, {...D0, push: 1.10, sy: 0.1}),
    K(R.hook + 1.5, 'man', 'MS', 0, 4, 44, {...D0, move: 'dolly', lead: 0.3, dur: 1.2, push: 1.10, sy: -0.1})]},
  // ---- S2 pasukan (gerak = kolom berbaris 3,3 m + debu; bigchange dari barisan yang mendekat + gapura jalan di latar) ----
  // v2-Tahap3 fix #4: push 1.03 -> 1.08 + key-2 compound (dolly + drift sy 0.1)
  {name: 'pasukan', why: 'WS formasi 2-2 berbaris masuk frame — komandan + 3 mongol berjalan + debu kaki, gapura jalan z=30 di latar', keys: [
    K(R.pasukan, ['gajahmada', 'mongol'], 'WS', 180, 5, 46, {...D0, push: 1.08}),
    K(R.pasukan + 1.5, ['gajahmada', 'mongol'], 'WS', 180, 5, 46, {...D0, move: 'dolly', lead: 0.3, dur: 1.2, push: 1.08, sy: 0.1})]},
  // ---- S3 tanya (gerak = alis naik kaget -> tenang; bigchange dari pergantian ekspresi surprised -> neutral) ----
  // v2: CU -> MCU (poin 7b/16a v2-comparison: HEADROOM tanya0 x23, kepala menyentuh tepi atas y=0,95)
  // v2-Tahap3 fix #4: push 1.04 -> 1.10 + key-2 compound (dolly + drift sy -0.1)
  {name: 'tanya', why: 'MCU wajah penghalang — lookSide kaget lalu tenang mengikuti kalimat pertanyaan', keys: [
    K(R.tanya, 'man', 'MCU', 0, 4, 42, {...D0, push: 1.10, sy: 0.1}),
    K(R.tanya + 1.5, 'man', 'MCU', 0, 4, 42, {...D0, move: 'dolly', lead: 0.3, dur: 1.2, push: 1.10, sy: -0.1})]},
  // ---- S4 buru (LONG TAKE: gerak = kolom berjalan 4 m lalu berhenti; bigchange dari jalan/gapura yang dilewati + kolom berhenti) ----
  {name: 'buru', why: 'travel maju mengikuti baris 2-2 — WS jalan sempit lalu glide ke MS penghalang saat baris berhenti di depan gerobak (komandan tepat di belakang gerobak, jadi MS komandan tertutup penghalang — MS penghalang yang menatap)', keys: [
    // v2-Tahap3 fix #4: push 1.02 -> 1.08 (take ini sudah compound; v1 sudah 22,2 gambar baru/dtk — naik tipis saja)
    K(R.buru, ['gajahmada', 'mongol'], 'WS', 180, 6, 46, {...D0, push: 1.08}),
    K(R.buru + 2.0 + 0.3, 'man', 'MS', 180, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.08})]},
  // ---- S5 sempit (gerak = lengan menunjuk; bigchange dari gerobak di tengah jalan + tebing/tembok yang mengapit) ----
  // v2: subjek + 'man' (penghalang) — kamera MS HANYA pada cart:0 memotong wajah penghalang di tepi atas
  // (EDGE sempit0 x45, still r1 f465: hanya dagu terlihat). Solver kini memasukkan kepala penghalang ke fit.
  // v2-Tahap3 fix #4: push 1.03 -> 1.10 + key-2 compound (dolly + drift sy -0.1, §B5b)
  {name: 'sempit', why: 'MS gerobak (cart:0) + penghalang — penghalang menunjuk jalan sempit, gerobak tepat di tengah frame', keys: [
    K(R.sempit, ['cart:0', 'man'], 'MS', 20, 5, 44, {...D0, push: 1.10, sy: 0.1}),
    K(R.sempit + 1.5, ['cart:0', 'man'], 'MS', 20, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 1.2, push: 1.10, sy: -0.1})]},
  // ---- S6 tertawa (gerak = cheer + point 2 mongol; bigchange dari tawa + tunjuk serentak + keringat di tokoh) ----
  // v2: MS -> WS — MS hanya membingkai 1 dari 2 penertawa + penghalang berkeringat terpotong di tepi kanan
  // (still r1 f555: penertawa ke-2 di luar frame, penghalang setengah keluar). WS memuat ketiganya.
  // v2-r3: subjek WS 'mongol' -> ['mongol','man'] + kedua penertawa digeser ke kiri (x=-1,7/-0,7) — di r2
  // WS pada 'mongol' pertama saja tetap hanya membingkai 1 penertawa (ke-2 di x=+0,9 di luar frame).
  // v2-Tahap3 fix #4 DIBATALKAN untuk take ini (3 percobaan gates gagal — lihat catatan):
  // key-2 dolly/pan + push 1.06/1.10 + sy ±0.1 SEMUA gagal OCCL tertawa1 x7-8 f584-598
  // (wajah mongol ke balik pilar gapura jalan kiri). Take ini kembali persis ke versi storyboard
  // (single-key push 1.04) yang gates PASS hard=0 — framing WS 2 mongol + pilar tidak tahan zoom lebih.
  // Konsekuensi: 13/14 take compound (bukan 14/14); S6 tetap punya gerak (cheer + point 2 mongol).
  {name: 'tertawa', why: 'WS 2 mongol tertawa + menunjuk — penghalang + gerobak di latar, keringat biru terbaca', keys: [
    K(R.tertawa, ['mongol', 'man'], 'WS', 0, 5, 44, {...D0, push: 1.04, sy: 0.1})]},
  // ---- S7 diam (gerak = pose tahan, drift kecil; bigchange dari ketegangan diam — kamera creep pelan) ----
  // v2: CU -> MCU (poin 7b/16a v2-comparison: HEADROOM diam0 x38, kepala menyentuh tepi atas y=0,95)
  // v2-Tahap3 fix #4: push 1.02 -> 1.08 + key-2 compound (§B5b contoh harfiah: dolly R.diam+1.5, sy -0.1, push 1.08)
  {name: 'diam', why: 'MCU penghalang diam menatap — hold + drift kecil, creep 1.08 menjaga frame tetap hidup', keys: [
    K(R.diam, 'man', 'MCU', 0, 4, 42, {...D0, push: 1.08, sy: 0.1}),
    K(R.diam + 1.5, 'man', 'MCU', 0, 4, 42, {...D0, move: 'dolly', lead: 0.3, dur: 1.2, push: 1.08, sy: -0.1})]},
  // ---- S8 dorong (LONG TAKE: gerak = 3 pendorong + debu; bigchange dari dorongan yang gagal — gerobak TIDAK bergerak) ----
  // v2-Tahap3 fix #4: push 1.03 -> 1.10 + key-2 glide ke MS komandan di R.dorong+2.5 (§B5b, pola S4)
  {name: 'dorong', why: 'MS komandan + mongol mendorong — tangan di gagang, gerobak diam (roda terkunci batu), debu percikan', keys: [
    K(R.dorong, ['gajahmada', 'mongol'], 'MS', 20, 5, 44, {...D0, push: 1.10, sy: 0.1}),
    K(R.dorong + 2.5 + 0.3, 'gajahmada', 'MS', 20, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.10})]},
  // ---- S9 hujan (LONG TAKE: gerak = hujan deras + pose tahan; bigchange dari tirai hujan + pull-out pelan ke WS) ----
  {name: 'hujan', why: 'MS penghalang di bawah hujan lalu pull-out ke WS kolom — tirai hujan Weather + DIM 0,5 + MOOD malam (v2)', keys: [
    // v2-Tahap3 fix #4: push 1.02 -> 1.08 (take ini sudah compound; v1 12,0 gambar baru/dtk — naik tipis saja)
    K(R.hujan, 'man', 'MS', 0, 5, 44, {...D0, push: 1.08}),
    K(R.hujan + 2.5 + 0.3, ['man', 'gajahmada'], 'WS', 0, 6, 46, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.08})]},
  // ---- S10 pagi (gerak = slump + tiredWalk; bigchange dari cahaya golden pagi + pasukan yang lunglai) ----
  // v2-Tahap3 fix #4: push 1.03 -> 1.10 + key-2 compound (dolly + drift sy 0.1)
  {name: 'pagi', why: 'WS pasukan lelah di tempat yang sama — golden pagi masuk, gerobak + penghalang masih di tengah jalan', keys: [
    K(R.pagi, ['gajahmada', 'mongol'], 'WS', 180, 5, 46, {...D0, push: 1.10}),
    K(R.pagi + 1.5, ['gajahmada', 'mongol'], 'WS', 180, 5, 46, {...D0, move: 'dolly', lead: 0.3, dur: 1.2, push: 1.10, sy: 0.1})]},
  // ---- S11 jawab (REVEAL: gerak = push penjaga + pull-out; bigchange dari MCU penjaga ke WS gerbang kota) ----
  // v2: key-2 + 'cart:0' — gerobak ADA di frame WS tapi terpotong di tepi bawah (still r1 f1200: gerobak
  // hanya setengah terlihat di bawah). Solver kini memasukkan gerobak ke fit supaya utuh di frame jawaban (poin 15).
  {name: 'jawab', why: 'REVEAL pull-out: MCU penjaga menutup gerbang lalu dolly ke WS gerbang kota (pos kubus 2,4 m di y=1 — kamera z~27, di utara ambang gapura jalan z 29,4; kubus 4 m menempatkan kamera z~32 hingga sinar menembus ambang + dolly menabrak ambang; CU diganti MCU karena CU menempatkan kamera 0,37 m dari kepala + top-out) — jawaban "Jadi," mendarat di reveal', keys: [
    // v2-Tahap3 fix #4: key-1 push 1.02 -> 1.08; key-2 TETAP 1.02 — ini pull-out reveal, push-in di key-2
    // akan melawan pull-out (v1 reveal sudah 19,0 gambar baru/dtk; §B5: pertahankan 1 pull-out reveal)
    K(R.jawab, 'mongol', 'MCU', 180, 5, 42, {...D0, push: 1.08, sy: 0.1}),
    K(R.jawab + 2.0 + 0.3, ['pos:0,1,19,1.2', 'cart:0'], 'WS', 0, 8, 46, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.02})]},
  // ---- S12 siap (gerak = point + idle penjaga; bigchange dari penjaga yang bersiaga di gerbang) ----
  // v2-Tahap3 fix #4: push 1.03 -> 1.10 + key-2 compound (dolly + drift sy 0.1)
  {name: 'siap', why: 'MS penjaga kota di gerbang — point + bersiaga, glow golden hangat', keys: [
    K(R.siap, 'mongol', 'MS', 0, 5, 44, {...D0, push: 1.10, sy: 0.1}),
    K(R.siap + 1.5, 'mongol', 'MS', 0, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.10, sy: 0.1})]},
  // ---- S13 jalan (gerak = kolom tiredWalk diagonal 5,4 m melewati gerobak; bigchange dari barisan lelah + kota yang mendekat) ----
  {name: 'jalan', why: 'travel maju mengikuti kolom lelah — WS jalan lalu glide ke MS komandan saat melewati sisi gerobak', keys: [
    // v2-Tahap3 fix #4: push 1.02 -> 1.08 (take ini sudah compound; v1 14,0 gambar baru/dtk — naik tipis saja)
    K(R.jalan, ['gajahmada', 'mongol'], 'WS', 180, 6, 46, {...D0, push: 1.08}),
    K(R.jalan + 2.5 + 0.3, 'gajahmada', 'MS', 180, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.08})]},
  // ---- S14 payoff (gerak = pull-out pelan 3,5 dtk; bigchange dari CU gerobak kosong ke EWS jalan + kota) ----
  // v2: kubus pos 18 -> 6 — kubus 18 m menempatkan kamera ~50 m jauhnya, gerobak hanya ~5 px di frame akhir
  // (still r1 f1750: langit + jalan kosong saja, gerobak/kota tak terbaca). Kubus 6 m mendekatkan kamera ~3x
  // supaya gerobak >=2% tinggi frame di akhir (poin 16c) sementara jalan + kota tetap mendominasi (EWS).
  // v2-r3: kubus 6 -> 2 — di r=6 gerobak hanya ~15 px (0,8%H, zoom-center r2: gerobak ADA tapi tak terbaca
  // tanpa zoom; kota sudah terbaca). Skala linier r: 18->5px, 6->15px, jadi r=2 -> ~45 px (2,3%H) = di bar.
  // v2-Tahap3 fix #4: key-1 push 1.02 -> 1.08; key-2 TETAP 1.02 (pull-out penutup, §B5: pertahankan
  // 1 pull-out payoff) + dur 3.5 -> 7.0 supaya dolly jalan terus sampai akhir file (v1: dolly selesai
  // ~56 dtk lalu frame beku 4 dtk — C13 0,0 gambar baru/dtk, hold 110 frame).
  {name: 'payoff', why: 'PULL-OUT penutup: CU gerobak kosong lalu dolly lambat ke EWS — jalan + gerbang kota di kejauhan, payoff mendarat', keys: [
    K(R.payoff, 'cart:0', 'CU', 0, 4, 42, {...D0, push: 1.08, sy: 0.1}),
    K(R.payoff + 4.0 + 0.3, 'pos:0,1,24,2', 'EWS', 0, 10, 46, {...D0, move: 'dolly', lead: 0.3, dur: 7.0, push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
