// DIAGNOSIS gates FAIL — pakai fungsi engine sendiri (camAt/stage/charPts), bukan tebakan.
// Jalankan: npx tsx --tsconfig src/videos/02_majapahit/tsconfig.json diag-kit.ts
// (dijalankan dari code/; path work relatif ke code/)
import * as THREE from 'three';
import {camAt, applyCam, oldF, charPts, findPerson, ASPECT} from './src/engine/camera/camera';
import {stage, velocities} from './src/engine/core/staging';
import {SOLIDS} from './src/videos/02_majapahit/solids';

type Box = [number, number, number, number, number, number, string];
function segHits(a: THREE.Vector3, b: THREE.Vector3, bx: Box, tail = 0.05) {
  const d = b.clone().sub(a), L = d.length(); let t0 = 0, t1 = 1 - tail / Math.max(L, 1e-6);
  const A = [a.x, a.y, a.z], D = [d.x, d.y, d.z], lo = [bx[0], bx[2], bx[4]], hi = [bx[1], bx[3], bx[5]];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(D[i]) < 1e-9) { if (A[i] < lo[i] || A[i] > hi[i]) return false; continue; }
    let u = (lo[i] - A[i]) / D[i], v = (hi[i] - A[i]) / D[i]; if (u > v) [u, v] = [v, u];
    t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) return false;
  }
  return true;
}
const inside = (p: THREE.Vector3, b: Box, m = 0.04) => p.x > b[0] - m && p.x < b[1] + m && p.y > b[2] - m && p.y < b[3] + m && p.z > b[4] - m && p.z < b[5] + m;
const v3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const fmt = (v: THREE.Vector3) => `(${v.x.toFixed(1)},${v.y.toFixed(1)},${v.z.toFixed(1)})`;

const FRAMES = [250, 280, 300, 382, 395, 474, 530, 590, 918, 970, 1010, 1020, 1080, 1130, 1242, 1252, 1306, 1522, 1580, 1620, 2086, 2110, 2128];
for (const fr of FRAMES) {
  const rt = fr / 30, f = oldF(rt), st = stage(f), vel = velocities(f, st), c = camAt(rt);
  const cam = new THREE.PerspectiveCamera(40, ASPECT, 0.05, 450); applyCam(cam, c);
  console.log(`\n=== f${fr} take=${c.key} cam=${fmt(c.p)} anchor=${fmt(c.anchor)} focus=${c.focus.toFixed(1)}`);
  const camIn = (SOLIDS as Box[]).filter((b) => inside(c.p, b)).map((b) => b[6]);
  if (camIn.length) console.log(`  CAMIN: kamera di dalam: ${camIn.join(' | ')}`);
  // subjek take ini: dari setupAt — pakai semua orang di staging (cukup untuk diagnosis)
  for (let i = 0; i < st.people.length; i++) {
    const p = st.people[i], q = charPts(p, f, c.p, vel[i]);
    const hits = new Set<string>();
    for (const v of [q.eyes, q.head]) for (const b of SOLIDS as Box[]) if (segHits(c.p, v, b)) hits.add(b[6]);
    if (hits.size) console.log(`  ${p.who} @${fmt(v3(p.p[0], p.p[1], p.p[2]))} eyes=${fmt(q.eyes)} head=${fmt(q.head)} -> ${[...hits].join(' | ')}`);
  }
}
