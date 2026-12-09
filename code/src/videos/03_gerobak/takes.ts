// KAMERA #03 Gerobak — 14 take, 1 take per shot (hard cut antar shot, glide = key ke-2 dalam satu take).
// Grammar kit: push-in mendarat di kata narasi, creep selalu jalan (push 1.02-1.06 di semua setup),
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
  {name: 'hook', why: 'MS penghalang duduk di gerobak — latar gerbang kota + jalan membesar ikut push-in, wajah ~20%H', keys: [
    K(R.hook, 'petani', 'MS', 0, 4, 44, {...D0, push: 1.04, sy: 0.1})]},
  // ---- S2 pasukan (gerak = kolom berbaris 3,3 m + debu; bigchange dari barisan yang mendekat + gapura jalan di latar) ----
  {name: 'pasukan', why: 'WS kolom berbaris masuk frame — 5 prajurit berjalan + debu kaki, gapura jalan z=30 di latar', keys: [
    K(R.pasukan, ['radenwijaya', 'prajurit'], 'WS', 180, 5, 46, {...D0, push: 1.03})]},
  // ---- S3 tanya (gerak = alis naik kaget -> tenang; bigchange dari pergantian ekspresi surprised -> neutral) ----
  {name: 'tanya', why: 'CU wajah penghalang — lookSide kaget lalu tenang mengikuti kalimat pertanyaan', keys: [
    K(R.tanya, 'petani', 'CU', 0, 4, 42, {...D0, push: 1.04, sy: 0.1})]},
  // ---- S4 buru (LONG TAKE: gerak = kolom berjalan 4 m lalu berhenti; bigchange dari jalan/gapura yang dilewati + kolom berhenti) ----
  {name: 'buru', why: 'travel maju mengikuti kolom — WS jalan sempit lalu glide ke MS penghalang saat kolom berhenti di depan gerobak (komandan tepat di belakang gerobak, jadi MS komandan tertutup penghalang — MS penghalang yang menatap)', keys: [
    K(R.buru, ['radenwijaya', 'prajurit'], 'WS', 180, 6, 46, {...D0, push: 1.02}),
    K(R.buru + 2.0 + 0.3, 'petani', 'MS', 180, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.02})]},
  // ---- S5 sempit (gerak = lengan menunjuk; bigchange dari gerobak di tengah jalan + tebing/tembok yang mengapit) ----
  {name: 'sempit', why: 'MS gerobak (cart:0) — penghalang menunjuk jalan sempit, gerobak tepat di tengah frame', keys: [
    K(R.sempit, 'cart:0', 'MS', 20, 5, 44, {...D0, push: 1.03, sy: 0.1})]},
  // ---- S6 tertawa (gerak = cheer + point 2 prajurit; bigchange dari tawa + tunjuk serentak + keringat di tokoh) ----
  {name: 'tertawa', why: 'MS 2 prajurit tertawa + menunjuk — penghalang + gerobak di latar, keringat biru terbaca', keys: [
    K(R.tertawa, 'prajurit', 'MS', 0, 5, 44, {...D0, push: 1.04, sy: 0.1})]},
  // ---- S7 diam (gerak = pose tahan, drift kecil; bigchange dari ketegangan diam — kamera creep pelan) ----
  {name: 'diam', why: 'CU penghalang diam menatap — hold + drift kecil, creep 1.02 menjaga frame tetap hidup', keys: [
    K(R.diam, 'petani', 'CU', 0, 4, 42, {...D0, push: 1.02, sy: 0.1})]},
  // ---- S8 dorong (LONG TAKE: gerak = 3 pendorong + debu; bigchange dari dorongan yang gagal — gerobak TIDAK bergerak) ----
  {name: 'dorong', why: 'MS komandan + prajurit mendorong — tangan di gagang, gerobak diam (roda terkunci batu), debu percikan', keys: [
    K(R.dorong, ['radenwijaya', 'prajurit'], 'MS', 20, 5, 44, {...D0, push: 1.03, sy: 0.1})]},
  // ---- S9 hujan (LONG TAKE: gerak = hujan deras + pose tahan; bigchange dari tirai hujan + pull-out pelan ke WS) ----
  {name: 'hujan', why: 'MS penghalang di bawah hujan lalu pull-out ke WS kolom — tirai hujan Weather + DIM 0,7', keys: [
    K(R.hujan, 'petani', 'MS', 0, 5, 44, {...D0, push: 1.02}),
    K(R.hujan + 2.5 + 0.3, ['petani', 'radenwijaya'], 'WS', 0, 6, 46, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.02})]},
  // ---- S10 pagi (gerak = slump + tiredWalk; bigchange dari cahaya golden pagi + pasukan yang lunglai) ----
  {name: 'pagi', why: 'WS pasukan lelah di tempat yang sama — golden pagi masuk, gerobak + penghalang masih di tengah jalan', keys: [
    K(R.pagi, ['radenwijaya', 'prajurit'], 'WS', 180, 5, 46, {...D0, push: 1.03})]},
  // ---- S11 jawab (REVEAL: gerak = push penjaga + pull-out; bigchange dari MCU penjaga ke WS gerbang kota) ----
  {name: 'jawab', why: 'REVEAL pull-out: MCU penjaga menutup gerbang lalu dolly ke WS gerbang kota (pos kubus 2,4 m di y=1 — kamera z~27, di utara ambang gapura jalan z 29,4; kubus 4 m menempatkan kamera z~32 hingga sinar menembus ambang + dolly menabrak ambang; CU diganti MCU karena CU menempatkan kamera 0,37 m dari kepala + top-out) — jawaban "Jadi," mendarat di reveal', keys: [
    K(R.jawab, 'prajurit', 'MCU', 180, 5, 42, {...D0, push: 1.02, sy: 0.1}),
    K(R.jawab + 2.0 + 0.3, 'pos:0,1,19,1.2', 'WS', 0, 8, 46, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.02})]},
  // ---- S12 siap (gerak = point + idle penjaga; bigchange dari penjaga yang bersiaga di gerbang) ----
  {name: 'siap', why: 'MS penjaga kota di gerbang — point + bersiaga, glow golden hangat', keys: [
    K(R.siap, 'prajurit', 'MS', 0, 5, 44, {...D0, push: 1.03, sy: 0.1})]},
  // ---- S13 jalan (gerak = kolom tiredWalk diagonal 5,4 m melewati gerobak; bigchange dari barisan lelah + kota yang mendekat) ----
  {name: 'jalan', why: 'travel maju mengikuti kolom lelah — WS jalan lalu glide ke MS komandan saat melewati sisi gerobak', keys: [
    K(R.jalan, ['radenwijaya', 'prajurit'], 'WS', 180, 6, 46, {...D0, push: 1.02}),
    K(R.jalan + 2.5 + 0.3, 'radenwijaya', 'MS', 180, 5, 44, {...D0, move: 'dolly', lead: 0.3, dur: 2.0, push: 1.02})]},
  // ---- S14 payoff (gerak = pull-out pelan 3,5 dtk; bigchange dari CU gerobak kosong ke EWS jalan + kota) ----
  {name: 'payoff', why: 'PULL-OUT penutup: CU gerobak kosong lalu dolly lambat ke EWS — jalan + gerbang kota di kejauhan, payoff mendarat', keys: [
    K(R.payoff, 'cart:0', 'CU', 0, 4, 42, {...D0, push: 1.02, sy: 0.1}),
    K(R.payoff + 4.0 + 0.3, 'pos:0,1,24,18', 'EWS', 0, 10, 46, {...D0, move: 'dolly', lead: 0.3, dur: 3.5, push: 1.02})]},
];
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];
