// Diag sementara Fase B ronde 2: untuk frame-frame gagal, cetak kamera + anchor + tokoh + ray hits.
// Jalankan: npx tsx --tsconfig src/videos/02_majapahit/tsconfig.json src/engine/check/diag3.ts <f...>
// HAPUS file ini setelah dipakai.
import * as THREE from 'three';
import {camAt, setupAt, charPts, findPerson, oldF} from '../camera/camera';
import {stage, velocities} from '../core/staging';
import {SOLIDS} from '@story/solids';

type Box = [number, number, number, number, number, number, string];
const V3v = (p: [number, number, number]) => new THREE.Vector3(p[0], 1.0, p[2]);
const inside = (p: THREE.Vector3, b: Box, m = 0.04) => p.x > b[0] - m && p.x < b[1] + m && p.y > b[2] - m && p.y < b[3] + m && p.z > b[4] - m && p.z < b[5] + m;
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
const v3 = (v: THREE.Vector3) => `(${v.x.toFixed(2)},${v.y.toFixed(2)},${v.z.toFixed(2)})`;
const frames = process.argv.slice(2).map(Number);
for (const fr of frames) {
  const rt = fr / 30, c = camAt(rt), {s, moving} = setupAt(rt) as any, f = oldF(rt), st = stage(f), vel = velocities(f, st);
  console.log(`\n=== f${fr} key=${c.key} moving=${moving} sub=[${s.sub.join(' | ')}] size=${s.size} az=${s.az} el=${s.el} crane=${s.crane ?? 0}`);
  console.log(`  cam=${v3(c.p)} anchor=${v3(c.anchor)} focus=${c.focus.toFixed(1)}`);
  const camin = SOLIDS.filter((b) => inside(c.p, b as Box));
  if (c.p.y < 0.05) console.log(`  CAMIN under floor y=${c.p.y.toFixed(2)}`);
  if (camin.length) console.log(`  CAMIN inside: ${camin.map((b) => b[6]).join(', ')}`);
  for (let i = 0; i < st.people.length; i++) {
    const p = st.people[i], q = charPts(p, f, c.p, vel[i]);
    console.log(`  ${p.who} p=(${p.p[0].toFixed(2)},${p.p[1].toFixed(2)},${p.p[2].toFixed(2)}) head=${v3(q.head)} eyes=${v3(q.eyes)}`);
  }
  // OCCL face rays untuk tiap subjek char
  for (const sub of s.sub as string[]) {
    const [k, arg] = sub.includes(':') ? sub.split(':') : ['char', sub];
    if (k === 'char' || k === 'arms') {
      const i = findPerson(st, arg); if (i < 0) continue;
      const q = charPts(st.people[i], f, c.p, vel[i]);
      for (const [n, v] of [['eyes', q.eyes], ['head', q.head], ['cheekL', q.cheekL], ['cheekR', q.cheekR]] as [string, THREE.Vector3][]) {
        const hits = (SOLIDS as Box[]).filter((b) => !inside(V3v(st.people[i].p), b, 0.02) && segHits(c.p, v, b));
        if (hits.length) console.log(`  OCCL ${arg} ${n} ${v3(v)} behind: ${hits.map((b) => b[6]).join(', ')}`);
      }
    } else if (k === 'pos') {
      const pp = arg.split(',').map(Number), ctr = new THREE.Vector3(pp[0], pp[1], pp[2]);
      const hits = (SOLIDS as Box[]).filter((b) => segHits(c.p, ctr, b, 0.3));
      console.log(`  POS ctr=${v3(ctr)} behind: ${hits.length ? hits.map((b) => b[6]).join(', ') : '(none)'}`);
    }
  }
}
