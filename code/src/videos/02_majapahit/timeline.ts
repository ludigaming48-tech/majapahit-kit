// #6 Majapahit — timeline for animated-shorts-kit (video 02_majapahit).
// Content: content-spec.md (work/majapahit-kit/) — VO = naskah v1, 9 baris,
// 158 kata + 5 token jeda "—" = 163 token; shot order S2=1293, S3=sumpah;
// TOTAL 2145f / 71.5 dtk @30fps; VO ends 67.127, outro sunyi 67.127-71.5.
//
// WORD TIMING PROVENANCE (faster-whisper measured, not just estimated):
// - Base: words_est_majapahit_tigor.json (piecewise-uniform inside segments
//   split at MEASURED pause points; line bounds verified via silencedetect +
//   RMS probe). That file alone would be +/-0.1-0.2 s/word.
// - Whisper: faster-whisper small, lang id, word_timestamps, run 7 Des 2026
//   on the Tigor VO stem (voice-majapahit-tigor.wav) via the faster_whisper
//   Python API (venv whisper-study; no faster-whisper CLI binary there;
//   av-based decode broken, stem pre-decoded to 16 kHz mono).
//   Result: 11 segments, 118 raw word tokens (digits arrive as single
//   tokens: "1293" = 6 spoken words), JSON at
//   work/majapahit-kit/whisper-tigor/voice-majapahit-tigor.json.
// - 36 of 163 tokens changed vs the estimate, 127 kept. Changed: 26 Whisper
//   direct/split values (|delta| > 0.15 s, task rule), 3 Whisper values taken
//   for contiguity only (|delta| < 0.15: idx 2, 52, 101), 6 words of the 1336
//   group re-distributed over the acoustic span [17.634, 19.20], 1 dash token
//   (idx 105) re-placed to the measured pause [44.10, 44.32].
// - Whisper was NOT applied blindly: its digit-token spans are compressed
//   ~0.6-1.2 s (e.g. "1293." ends 10.38 while speech runs to 10.774 and
//   "tiga:" is spoken 11.116-11.513; "Raden" 11.08 is that "tiga:" onset
//   mislabelled). Even-splitting such spans contradicts measured pauses, so
//   digit-group words keep the estimate, EXCEPT the 1336 group whose estimate
//   puts "puluh" across the measured pause 19.20-19.35 (RMS dip to -62 dB).
//   Every disputed window was checked with 20 ms RMS profiles
//   (work/majapahit-kit/whisper-tigor/rms_profile.py). Full per-word audit:
//   work/majapahit-kit/whisper-tigor/final_words.py + final_words.json.
// - "dan" idx 110 keeps the estimate: Whisper gives it a 0.02 s span
//   (46.04-46.06), an obvious timestamp artefact.
//
// VOICE_END = 71.5 (NOT 67.127): this engine derives the composition length
// as TOTAL = ceil(VOICE_END * 30) in engine/core/clock.ts, and the kit's own
// generator sets VOICE_END = END_REAL = voice-file duration. The file wired
// as voice here is the 71.5 s mix, so VOICE_END must be 71.5 for TOTAL=2145
// (incl. the 4.373 s silent outro S10). The last spoken word still ends at
// 67.127 (WORDS[162][2]); setting VOICE_END=67.127 would silently cut the
// composition to 2014f and drop the outro. OLD_TOTAL=2145 likewise.
//
// CAPS: 87 cue, persis ASS Commit 6 (content-spec §4). Rentang cue digit
// ulang DIPECAH jadi sub-rentang kata yang tidak tumpang-tindih (2 kata per
// cue; 1350: 3+2 kata) — karena picker Caption memilih cue TERAKHIR yang kata
// awalnya sudah mulai, rentang identik membuat cue terakhir grup tampil
// sepanjang rentang ("1293:" 8.65-11.51). Pecahan ini mendekati waktu ASS
// Commit 6 dalam ~0,1-0,5 dtk per cue. JANGAN gabung kembali.
// CAPTEXT: teks tampilan persis kolom "teks" §4 (digit + tanda baca) —
// Caption memakai CAPTEXT[i] bila ada; tanpa itu ia gabung WORDS[a..b]
// sambil melewati token "—" (cue #75 "satu Islam" mencakup token jeda 139).
// PERBAIKAN 7 Des 2026 (Fase A4): rentang digit ulang dipecah (lihat CAPS di
// bawah) sehingga tiap cue tampil dengan teksnya sendiri di rentangnya
// ("1293" lalu "1293" lalu "1293:"). Picker Caption tidak diubah.
export const FPS = 30;
export const OLD_TOTAL = 2145;
export const WORDS: [string, number, number][] = [
  ["Kerajaan", 0.0, 0.498],
  ["terbesar", 0.498, 0.997],
  ["dalam", 1.12, 1.38],
  ["sejarah", 1.38, 1.8],
  ["Indonesia", 1.8, 2.24],
  ["—", 2.492, 2.797],
  ["tapi", 2.797, 3.24],
  ["ibu", 3.24, 3.683],
  ["kotanya", 3.683, 4.125],
  ["sawah", 4.125, 4.568],
  ["dan", 4.568, 5.011],
  ["reruntuhan.", 5.011, 5.454],
  ["Ke", 5.78, 6.0],
  ["mana", 6.0, 6.22],
  ["hilangnya", 6.22, 6.68],
  ["Majapahit?", 6.68, 7.24],
  ["Semuanya", 7.802, 8.227],
  ["berawal", 8.227, 8.651],
  ["seribu", 8.651, 9.076],
  ["dua", 9.076, 9.5],
  ["ratus", 9.5, 9.925],
  ["sembilan", 9.925, 10.349],
  ["puluh", 10.349, 10.774],
  ["tiga:", 11.116, 11.513],
  ["Raden", 11.513, 11.91],
  ["Wijaya", 11.91, 12.307],
  ["mendirikan", 12.307, 12.704],
  ["Majapahit", 12.704, 13.101],
  ["setelah", 13.101, 13.499],
  ["mengusir", 13.499, 13.896],
  ["pasukan", 13.896, 14.293],
  ["Mongol", 14.293, 14.69],
  ["dari", 14.69, 15.087],
  ["Jawa.", 15.087, 15.484],
  ["Datang", 15.796, 16.185],
  ["Gajah", 16.185, 16.575],
  ["Mada.", 16.575, 16.964],
  ["Tahun", 17.263, 17.634],
  ["seribu", 17.634, 17.895],
  ["tiga", 17.895, 18.156],
  ["ratus", 18.156, 18.417],
  ["tiga", 18.417, 18.678],
  ["puluh", 18.678, 18.939],
  ["enam,", 18.939, 19.2],
  ["ia", 19.3, 19.5],
  ["bersumpah", 19.5, 20.2],
  ["tidak", 20.2, 20.4],
  ["menikmati", 20.4, 20.86],
  ["palapa", 20.86, 21.42],
  ["sebelum", 21.42, 21.94],
  ["Nusantara", 22.086, 22.457],
  ["bersatu", 22.457, 22.828],
  ["di", 22.94, 23.12],
  ["bawah", 23.12, 23.32],
  ["Majapahit.", 23.32, 23.94],
  ["Di", 24.252, 24.498],
  ["bawah", 24.498, 24.743],
  ["Hayam", 24.743, 24.989],
  ["Wuruk,", 24.989, 25.235],
  ["seribu", 25.409, 25.778],
  ["tiga", 25.778, 26.148],
  ["ratus", 26.148, 26.517],
  ["lima", 26.517, 26.887],
  ["puluh", 26.887, 27.256],
  ["sampai", 27.256, 27.626],
  ["seribu", 27.626, 27.995],
  ["tiga", 27.995, 28.364],
  ["ratus", 28.364, 28.734],
  ["delapan", 28.734, 29.103],
  ["puluh", 29.103, 29.473],
  ["sembilan,", 29.473, 29.842],
  ["Majapahit", 29.842, 30.212],
  ["di", 30.212, 30.581],
  ["puncak", 30.827, 31.186],
  ["—", 31.186, 31.544],
  ["pengaruhnya", 31.544, 31.902],
  ["membentang", 31.902, 32.261],
  ["dari", 32.261, 32.62],
  ["Sumatra", 32.62, 32.978],
  ["sampai", 32.978, 33.337],
  ["Papua.", 33.337, 33.695],
  ["Kitab", 33.994, 34.392],
  ["Nagarakretagama,", 34.392, 34.79],
  ["seribu", 34.79, 35.188],
  ["tiga", 35.188, 35.586],
  ["ratus", 35.586, 35.984],
  ["enam", 35.984, 36.382],
  ["puluh", 36.382, 36.78],
  ["lima,", 36.78, 37.178],
  ["mencatat", 37.178, 37.575],
  ["sembilan", 37.575, 37.973],
  ["puluh", 37.973, 38.371],
  ["delapan", 38.371, 38.769],
  ["daerah", 38.769, 39.167],
  ["yang", 39.167, 39.565],
  ["berhubungan", 39.565, 39.963],
  ["dengan", 40.02, 40.18],
  ["Majapahit.", 40.18, 40.8],
  ["Ibu", 41.04, 41.22],
  ["kotanya,", 41.22, 41.68],
  ["Trowulan,", 42.057, 42.559],
  ["kota", 42.74, 43.1],
  ["dari", 43.1, 43.32],
  ["bata", 43.32, 43.66],
  ["merah", 43.66, 43.98],
  ["—", 44.1, 44.32],
  ["pasar", 44.32, 44.64],
  ["ramai,", 44.64, 45.08],
  ["kanal,", 45.465, 45.848],
  ["dan", 45.848, 46.231],
  ["candi.", 46.231, 46.614],
  ["Tapi", 46.91, 47.276],
  ["setelah", 47.276, 47.642],
  ["Hayam", 47.642, 48.008],
  ["Wuruk", 48.008, 48.374],
  ["wafat", 48.374, 48.74],
  ["seribu", 48.74, 49.106],
  ["tiga", 49.106, 49.471],
  ["ratus", 49.471, 49.837],
  ["delapan", 49.837, 50.203],
  ["puluh", 50.203, 50.569],
  ["sembilan,", 50.569, 50.935],
  ["kerajaan", 50.935, 51.301],
  ["berebut", 51.301, 51.667],
  ["takhta.", 51.667, 52.033],
  ["Perang", 52.26, 52.52],
  ["saudara", 52.52, 53.08],
  ["menggerogotinya.", 53.08, 53.86],
  ["Abad", 54.223, 54.641],
  ["kelima", 54.641, 55.058],
  ["belas,", 55.058, 55.476],
  ["kekuasaan", 55.476, 55.894],
  ["pusat", 55.894, 56.312],
  ["melemah,", 56.312, 56.729],
  ["pelabuhan", 56.729, 57.147],
  ["lepas", 57.147, 57.565],
  ["satu", 57.565, 57.983],
  ["demi", 57.983, 58.4],
  ["satu", 58.4, 58.818],
  ["—", 58.818, 59.04],
  ["Islam", 59.04, 59.456],
  ["menyebar", 59.456, 59.871],
  ["lewat", 59.871, 60.287],
  ["pedagang.", 60.287, 60.703],
  ["Sekitar", 60.937, 61.271],
  ["seribu", 61.271, 61.605],
  ["lima", 61.605, 61.94],
  ["ratus", 61.94, 62.274],
  ["dua", 62.274, 62.608],
  ["puluh", 62.608, 62.942],
  ["tujuh,", 62.942, 63.276],
  ["Majapahit", 63.276, 63.611],
  ["runtuh", 63.611, 63.945],
  ["tanpa", 63.945, 64.279],
  ["satu", 64.279, 64.613],
  ["perang", 64.613, 64.947],
  ["besar", 64.947, 65.282],
  ["yang", 65.282, 65.616],
  ["jelas", 65.616, 65.95],
  ["—", 65.95, 66.169],
  ["lenyap", 66.169, 66.488],
  ["dari", 66.488, 66.808],
  ["peta.", 66.808, 67.127],
];
export const CAPS: [number, number][] = [[0, 2], [2, 4], [4, 7], [7, 9], [9, 11], [11, 12], [12, 14], [14, 16], [16, 18], [18, 20], [20, 22], [22, 24], [24, 26], [26, 28], [28, 30], [30, 32], [32, 34], [34, 36], [36, 37], [37, 44], [38, 40], [40, 42], [42, 44], [44, 46], [46, 48], [48, 50], [50, 52], [52, 54], [54, 55], [55, 57], [57, 59], [59, 62], [62, 64], [64, 65], [65, 67], [67, 69], [69, 71], [71, 73], [73, 76], [76, 78], [78, 80], [80, 81], [81, 83], [83, 85], [85, 87], [87, 89], [89, 93], [90, 93], [93, 95], [95, 97], [97, 98], [98, 100], [100, 101], [101, 103], [103, 105], [106, 108], [108, 109], [109, 111], [111, 113], [113, 115], [115, 122], [116, 118], [118, 120], [120, 122], [122, 124], [124, 125], [125, 127], [127, 128], [128, 131], [129, 131], [131, 133], [133, 134], [134, 136], [136, 138], [138, 141], [141, 143], [143, 144], [144, 151], [145, 147], [147, 149], [149, 151], [151, 153], [153, 155], [155, 157], [157, 159], [160, 162], [162, 163]];
export const CAPTEXT: string[] = [
  "Kerajaan terbesar",
  "dalam sejarah",
  "Indonesia tapi",
  "ibu kotanya",
  "sawah dan",
  "reruntuhan.",
  "Ke mana",
  "hilangnya Majapahit?",
  "Semuanya berawal",
  "1293",
  "1293",
  "1293:",
  "Raden Wijaya",
  "mendirikan Majapahit",
  "setelah mengusir",
  "pasukan Mongol",
  "dari Jawa.",
  "Datang Gajah",
  "Mada.",
  "Tahun 1336",
  "1336",
  "1336",
  "1336,",
  "ia bersumpah",
  "tidak menikmati",
  "palapa sebelum",
  "Nusantara bersatu",
  "di bawah",
  "Majapahit.",
  "Di bawah",
  "Hayam Wuruk,",
  "1350",
  "1350",
  "sampai",
  "1389",
  "1389",
  "1389,",
  "Majapahit di",
  "puncak pengaruhnya",
  "membentang dari",
  "Sumatra sampai",
  "Papua.",
  "Kitab Nagarakretagama,",
  "1365",
  "1365",
  "1365,",
  "mencatat 98",
  "98",
  "daerah yang",
  "berhubungan dengan",
  "Majapahit.",
  "Ibu kotanya,",
  "Trowulan,",
  "kota dari",
  "bata merah",
  "pasar ramai,",
  "kanal,",
  "dan candi.",
  "Tapi setelah",
  "Hayam Wuruk",
  "wafat 1389",
  "1389",
  "1389",
  "1389,",
  "kerajaan berebut",
  "takhta.",
  "Perang saudara",
  "menggerogotinya.",
  "Abad ke-15",
  "ke-15,",
  "kekuasaan pusat",
  "melemah,",
  "pelabuhan lepas",
  "satu demi",
  "satu Islam",
  "menyebar lewat",
  "pedagang.",
  "Sekitar 1527",
  "1527",
  "1527",
  "1527,",
  "Majapahit runtuh",
  "tanpa satu",
  "perang besar",
  "yang jelas",
  "lenyap dari",
  "peta.",
];
export const SHOT_START: Record<string, number> = {"hook": 0, "1293": 234, "sumpah": 474, "puncak": 728, "kitab": 1020, "Trowulan": 1232, "takhta": 1407, "pelabuhan": 1627, "twist": 1828, "outro": 2014};
export const SHOT_REAL: Record<string, number> = {"hook": 0, "1293": 7.802, "sumpah": 15.796, "puncak": 24.252, "kitab": 33.994, "Trowulan": 41.054, "takhta": 46.91, "pelabuhan": 54.223, "twist": 60.937, "outro": 67.127};
export const WORDS_REAL = WORDS;
export const END_REAL = 71.5;
export const VOICE_END = 71.5;
export const WARP: [number, number][] = [[0, 0], [71.5, 71.5]];
export const warp = (t: number) => t;
