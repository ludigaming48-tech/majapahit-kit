// ENGINE kit "majapahit" — hand props: surat / lontar / quill di tangan karakter + debu jalan.
// TANPA HURUF: lembar surat hanya bergaris abu-abu (larangan teks di video). Posisi tangan
// dihitung dari rig via charPts (forward kinematics yang sama dengan solver kamera),
// jadi prop mengikuti tangan hasil simulasi aksi — bukan path manual.
import React from 'react';
import * as THREE from 'three';
import {charPts} from '../../camera/camera';
import type {PersonP} from '../../chars/rig';

const INK = '#241726';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** lembar surat tua: krem + bingkai tinta + garis-garis tulisan (BUKAN huruf) */
export const letterTex = () => { const c = cv(256, 340), g = c.getContext('2d')!;
  g.fillStyle = '#f4ecd6'; g.fillRect(0, 0, 256, 340);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(120,90,50,${0.02 + hash(i) * 0.03})`; g.fillRect(hash(i * 3) * 256, hash(i * 5) * 340, 2, 2); }
  g.lineWidth = 8; g.strokeStyle = INK; g.strokeRect(6, 6, 244, 328);
  g.fillStyle = '#9a917c'; for (let r = 0; r < 8; r++) g.fillRect(28, 44 + r * 34, 200 - (r % 3) * 26, 8);
  g.fillStyle = '#b2391f'; g.beginPath(); g.arc(196, 300, 16, 0, 7); g.fill();   // cap lilin merah (tanpa huruf)
  return tex(c); };
/** lontar/kitab terbuka: lebih lebar, kuning tua, garis horizontal (BUKAN huruf) */
export const scrollTex = () => { const c = cv(512, 300), g = c.getContext('2d')!;
  g.fillStyle = '#e8d8a8'; g.fillRect(0, 0, 512, 300);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(120,90,50,${0.02 + hash(i) * 0.03})`; g.fillRect(hash(i * 3) * 512, hash(i * 5) * 300, 2, 2); }
  g.lineWidth = 7; g.strokeStyle = INK; g.strokeRect(5, 5, 502, 290);
  g.strokeStyle = '#8a7a5a'; g.lineWidth = 3; g.beginPath(); g.moveTo(256, 8); g.lineTo(256, 292); g.stroke();   // lipatan tengah
  g.fillStyle = '#9a917c'; for (const x0 of [24, 272]) for (let r = 0; r < 6; r++) g.fillRect(x0, 36 + r * 40, 200 - (r % 2) * 30, 8);
  return tex(c); };

const letterMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({map: letterTex(), color: '#e8dcc0', side: THREE.DoubleSide}); })();
const scrollMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({map: scrollTex(), color: '#e8d8a8', side: THREE.DoubleSide}); })();
const quillMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshBasicMaterial({color: new THREE.Color('#f2ead8'), side: THREE.DoubleSide}); })();
const jugMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#a85f36', side: THREE.DoubleSide}); })();   // kendi tanah liat
const jugDarkMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#7a3b22', side: THREE.DoubleSide}); })();
const breadMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#b5762e'}); })();   // roti: kerak cokelat keemasan
const breadTopMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#d9a85e'}); })();
const steelMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#c8ccd4'}); })();   // pedang: bilah baja
const brassMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#b08d3e'}); })();
const gripMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({color: '#3a2620'}); })();
const PLANE = new THREE.PlaneGeometry(1, 1), BOX = new THREE.BoxGeometry(1, 1, 1);
const CYL = new THREE.CylinderGeometry(0.5, 0.42, 1, 14), SPH = new THREE.SphereGeometry(1, 12, 8);

export type HandPropKind = 'letter' | 'scroll' | 'quill' | 'jug' | 'bread' | 'sword';
export type HandProp = {who: string; hand: 'L' | 'R' | 'both'; kind: HandPropKind; idx?: number};   // idx = orang ke-n dengan who yang sama (0 = pertama; pedagang/prajurit berbagi who)
/** satu prop di tangan karakter (posisi = FK rig frame ini). k = pop-in 0..1. */
export const HandPropView: React.FC<{q: HandProp; k?: number; f: number; people: PersonP[]; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]}> =
({q, k = 1, f, people, cam, vel}) => {
  const same = people.map((p, j) => (p.who === q.who ? j : -1)).filter((j) => j >= 0);
  const i = same[q.idx ?? 0] ?? -1;
  if (i < 0 || k <= 0.01) return null;
  const c = people[i], pts = charPts(c, f, cam, vel[i] ?? null);
  const hand = q.hand === 'L' ? pts.handL : q.hand === 'R' ? pts.handR : pts.handL.clone().add(pts.handR).multiplyScalar(0.5);
  const ry = Math.atan2(cam.x - hand.x, cam.z - hand.z);
  if (q.kind === 'quill') {
    return (<group position={[hand.x, hand.y + 0.05, hand.z]} rotation={[0.5, ry, 0.7]}>
      <mesh geometry={BOX} material={quillMat} scale={[0.012, 0.22, 0.004]} />
      <mesh geometry={BOX} material={quillMat} position={[0, 0.12, 0]} scale={[0.05, 0.1, 0.002]} />
    </group>);
  }
  if (q.kind === 'jug') {
    // kendi: badan + leher + cerat, dimiringkan ~0,5 rad ke depan (tuang) — dipakai act pour
    return (<group position={[hand.x, hand.y + 0.02, hand.z]} rotation={[0.5, ry, 0]} scale={k}>
      <mesh geometry={CYL} material={jugMat} scale={[0.11, 0.13, 0.11]} />
      <mesh geometry={CYL} material={jugDarkMat} position={[0, 0.09, 0]} scale={[0.05, 0.05, 0.05]} />
      <mesh geometry={CYL} material={jugMat} position={[0.055, 0.05, 0]} rotation={[0, 0, -0.7]} scale={[0.025, 0.07, 0.025]} />
    </group>);
  }
  if (q.kind === 'bread') {
    // roti: bulat keemasan + 2 guratan atas
    return (<group position={[hand.x, hand.y + 0.03, hand.z]} rotation={[0.15, ry, 0]} scale={k}>
      <mesh geometry={SPH} material={breadMat} scale={[0.09, 0.05, 0.055]} />
      <mesh geometry={BOX} material={breadTopMat} position={[0, 0.045, 0]} rotation={[0, 0.5, 0]} scale={[0.07, 0.008, 0.012]} />
      <mesh geometry={BOX} material={breadTopMat} position={[0, 0.045, 0]} rotation={[0, -0.5, 0]} scale={[0.07, 0.008, 0.012]} />
    </group>);
  }
  if (q.kind === 'sword') {
    // pedang di pinggang: gagang di tangan (handToHilt), bilah ke bawah
    return (<group position={[hand.x, hand.y, hand.z]} rotation={[0, ry, 0]} scale={k}>
      <mesh geometry={BOX} material={gripMat} position={[0, 0.03, 0]} scale={[0.02, 0.09, 0.02]} />
      <mesh geometry={BOX} material={brassMat} position={[0, -0.015, 0]} scale={[0.09, 0.018, 0.02]} />
      <mesh geometry={BOX} material={steelMat} position={[0, -0.28, 0]} scale={[0.024, 0.5, 0.006]} />
    </group>);
  }
  const s = q.kind === 'scroll' ? [0.52, 0.3, 1] as const : [0.26, 0.34, 1] as const;
  return (<mesh geometry={PLANE} material={q.kind === 'scroll' ? scrollMat : letterMat}
    position={[hand.x, hand.y + 0.02, hand.z]} rotation={[0.15, ry, 0]} scale={[s[0] * k, s[1] * k, 1]} />);
};

/** debu jalan di kaki pelari S1: 2 kepul bergantian, mengikuti posisi utusan dari stage */
const dustMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshBasicMaterial({color: new THREE.Color('#c8b088'), transparent: true, opacity: 0.5, depthWrite: false}); })();
const dustGeo = new THREE.CircleGeometry(1, 20);
export const Dust: React.FC<{x: number; z: number; f: number; k: number}> = ({x, z, f, k}) => {
  if (k <= 0.01) return null;
  const ph = (f % 20) / 20;   // 2 kepul bergantian tiap ~0,33 dtk
  return (<group>
    {[0, 1].map((i) => { const u = (ph + i * 0.5) % 1, s = 0.15 + u * 0.3;
      return <mesh key={i} geometry={dustGeo} material={dustMat} position={[x + (i ? 0.25 : -0.2), 0.03 + u * 0.12, z + 0.3 - u * 0.4]}
        rotation={[-Math.PI / 2, 0, 0]} scale={[s, s * 0.7, 1]} />; })}
  </group>);
};
