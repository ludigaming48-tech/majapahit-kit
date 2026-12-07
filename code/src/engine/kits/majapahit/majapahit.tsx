// ENGINE kit "majapahit" (video #6 Majapahit): istana/kota bata merah Trowulan, candi di origin,
// pelabuhan di utara (-z) dengan kapal jong, sawah di selatan (+z), pasar + kanal, reruntuhan,
// masjid pertama di pesisir, dan peta 98 titik menyala di langit.
// Pola: town.tsx (class Build, merge per material, atlas langit silinder) + streetcar.tsx
// (prop besar = geometri bersama + material toon + tekstur canvas).
// LARANGAN MUTLAK: tidak ada teks/label/angka di dalam video — peta = geometri cahaya, bukan papan;
// layar jong polos; surat = lembar kosong bergaris (tanpa huruf).
// Semua animasi murni fungsi frame (deterministik).
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {LOOK_SKY, lookColor, lookToon, type Tod} from '../../look/look';
import {drawBrick, drawWood, drawAsphalt} from '../../look/draw';
import {letterTex} from './props';

export type V3 = [number, number, number];
const INK = '#241726';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const toon = lookToon;

// ---------- frame-driven world functions (dipakai stage.ts + kit; SATU definisi) ----------
/** goyangan jong (m, naik-turun geladak) */
export const shipBobAt = (f: number) => 0.09 * Math.sin((f / 30) * 1.1);
/** kapal menjauh 0 -> 1 sepanjang S8 (f1627-1828) = 34 m ke utara */
export const departAt = (f: number) => cl((f - 1627) / (1828 - 1627));
/** armada Mongol mundur 0 -> 1 sepanjang S2 (f234-474) */
export const retreatAt = (f: number) => cl((f - 234) / (474 - 234));
/** peta menyala 0 -> 1 paruh kedua S5 (t 37,1 -> 41,054 dtk) */
export const mapProgressAt = (f: number) => sm((f / 30 - 37.1) / (41.054 - 37.1));
/** peta padam 1 -> 0 sepanjang S9 (t 60,937 -> 67,127 dtk) */
export const mapFadeAt = (f: number) => 1 - sm((f / 30 - 60.937) / 6.19);

// ---------- peta 98 titik (spec §0/§6.5: HARUS 98 — throw bila bukan) ----------
export const MAP_COUNTS = {sumatra: 22, jawa: 24, kalimantan: 18, sulawesi: 12, maluku: 8, papua: 4, kecil: 10};
type MapPt = {x: number; y: number; z: number; rank: number};
const MAP_REGIONS: [keyof typeof MAP_COUNTS, number, number, number, number][] = [
  // [wilayah, x0, x1, y0, y1] pada bidang langit z = -2, pusat y = 34 di atas candi
  ['sumatra', -30, -14, 30, 40], ['jawa', -12, 12, 27, 31], ['kalimantan', 10, 24, 32, 40],
  ['sulawesi', 22, 30, 30, 38], ['maluku', 26, 32, 26, 30], ['papua', 32, 40, 30, 34],
  ['kecil', -34, 40, 24, 42],
];
export const MAP_POINTS: MapPt[] = (() => {
  const pts: {x: number; y: number; z: number}[] = [];
  MAP_REGIONS.forEach(([name, x0, x1, y0, y1], ri) => {
    const n = MAP_COUNTS[name];
    for (let i = 0; i < n; i++) { const h = hash(ri * 131 + i * 17 + 5);
      pts.push({x: x0 + hash(ri * 57 + i * 3 + 1) * (x1 - x0), y: y0 + h * (y1 - y0), z: -2}); }
  });
  // urutan menyala: dari Jawa (0, 29) menyebar ke luar
  const ranked = pts.map((p) => ({...p, d: Math.hypot(p.x - 0, p.y - 29)})).sort((a, b) => a.d - b.d);
  const out = ranked.map((p, i) => ({x: p.x, y: p.y, z: p.z, rank: i}));
  if (out.length !== 98) throw new Error(`peta Majapahit harus 98 titik, dapat ${out.length}`);
  return out;
})();
export const MAP_TOTAL = MAP_POINTS.length;   // 98 — dijaga oleh throw di atas

// ---------- langit (pola town.tsx paintSky, tanpa skyline kota) ----------
function paintSky(SK: (typeof LOOK_SKY)['day']) {
  const c = cv(2048, 512), g = c.getContext('2d')!, rnd = (() => { let s = 5; return () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647); })();
  const gr = g.createLinearGradient(0, 0, 0, 512);
  SK.stops.forEach(([k, col]) => gr.addColorStop(k, col)); g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  if (SK.glow) { const gl = g.createLinearGradient(0, 512 * (SK.glow[0] - 0.22), 0, 512 * (SK.glow[0] + 0.06));
    gl.addColorStop(0, 'rgba(0,0,0,0)'); gl.addColorStop(0.8, SK.glow[1]); gl.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gl; g.fillRect(0, 0, 2048, 512); }
  for (let i = 0; i < 22; i++) { const x = rnd() * 2048, y = 40 + rnd() * 200, s = 0.6 + rnd() * 1.2; g.fillStyle = SK.cloud;
    for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 34 * s, y - Math.sin(k / 5 * Math.PI) * 18 * s, 44 * s, 26 * s, 0, 0, 7); g.fill(); }
    g.fillStyle = SK.cloudShade; g.fillRect(x - 40 * s, y + 8 * s, 240 * s, 10 * s); }
  return tex(c, true);
}

// ---------- geometry builder (pola town.tsx Build, ringkas) ----------
type Bucket = THREE.BufferGeometry[];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1), CYL = new THREE.CylinderGeometry(1, 1, 1, 14),
  SPH = new THREE.SphereGeometry(1, 12, 8), CONE = new THREE.CylinderGeometry(0.3, 1, 1, 14, 1, true),
  TAPER = new THREE.CylinderGeometry(0.55, 1, 1, 14);
class Build {
  B: Record<string, Bucket> = {}; base = new THREE.Matrix4();
  at(p: V3, s: V3, r: V3 = [0, 0, 0]) { _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s)); return this.base.clone().multiply(_m); }
  push(k: string, g: THREE.BufferGeometry) { (this.B[k] ??= []).push(g); }
  fin(g: THREE.BufferGeometry, col: string, uvMode: 'world' | 'keep', mat: THREE.Matrix4, uvScale: [number, number] = [1, 1]) {
    const c = g.index ? g.toNonIndexed() : g; c.applyMatrix4(mat);
    const n = c.attributes.position.count, P = c.attributes.position, N = c.attributes.normal, colA = new Float32Array(n * 3); _c.copy(lookColor(col));
    for (let i = 0; i < n; i++) colA.set([_c.r, _c.g, _c.b], i * 3);
    c.setAttribute('color', new THREE.BufferAttribute(colA, 3));
    const uv = c.attributes.uv as THREE.BufferAttribute;
    if (uvMode === 'world') for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)); const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
      if (ny > 0.7) uv.setXY(i, x / uvScale[0], z / uvScale[1]); else if (nx > 0.7) uv.setXY(i, z / uvScale[0], y / uvScale[1]); else uv.setXY(i, x / uvScale[0], y / uvScale[1]); }
    return c;
  }
  box(k: string, col: string, p: V3, s: V3, r?: V3, uvs?: [number, number]) { this.push(k, this.fin(BOX, col, 'world', this.at(p, s, r), uvs)); }
  geo(k: string, g: THREE.BufferGeometry, col: string, p: V3, s: V3, r?: V3) { this.push(k, this.fin(g, col, 'keep', this.at(p, s, r))); }
}

// ---------- kapal jong (pola streetcar.tsx: geometri bersama + material toon) ----------
const JONG_MATS = (() => { if (typeof document === 'undefined') return null as any; return {
  hull: toon({color: '#6b3a22'}), hullD: toon({color: '#4a2a1a'}), deck: toon({map: drawWood('#a8824e', {planks: 5, seed: 7})}),
  sail: toon({color: '#e8d8b0', side: THREE.DoubleSide}), mast: toon({color: '#5a3a22'}), rope: toon({color: '#8a6a48'}),
}; })();
export const JONG_DECK_Y = 2.2;   // geladak di atas garis air lokal kapal
/** lambung + tiang + layar; skala 1 = jong penuh (panjang ~9 m). Posisi dunia diatur pemanggil. */
export const Jong: React.FC<{s?: number}> = ({s = 1}) => {
  const m = JONG_MATS;
  return (
    <group scale={[s, s, s]}>
      {/* lambung: badan kotak + haluan/buritan meruncing (tapered cylinder tidur) */}
      <mesh geometry={BOX} material={m.hull} position={[0, 1.1, 0]} scale={[8.4, 1.8, 2.4]} castShadow />
      {[-1, 1].map((e) => <mesh key={e} geometry={TAPER} material={m.hullD} position={[e * 4.6, 1.1, 0]} rotation={[0, 0, e * Math.PI / 2]} scale={[1.0, 1.2, 1.2]} castShadow />)}
      <mesh geometry={BOX} material={m.deck} position={[0, JONG_DECK_Y, 0]} scale={[8.6, 0.12, 2.5]} receiveShadow />
      {/* pagar geladak */}
      {[-1, 1].map((sd) => <mesh key={sd} geometry={BOX} material={m.hullD} position={[0, 2.55, sd * 1.2]} scale={[8.4, 0.18, 0.08]} />)}
      {/* tiang utama + layar persegi (polos — tanpa teks/gambar) */}
      <mesh geometry={CYL} material={m.mast} position={[0.4, 6.4, 0]} scale={[0.09, 8.6, 0.09]} castShadow />
      <mesh geometry={PLANE} material={m.sail} position={[0.4, 7.6, 0]} scale={[5.2, 4.6, 1]} castShadow />
      <mesh geometry={BOX} material={m.mast} position={[0.4, 9.9, 0]} scale={[5.4, 0.09, 0.09]} />
      <mesh geometry={BOX} material={m.mast} position={[0.4, 5.3, 0]} scale={[5.4, 0.09, 0.09]} />
      {/* tiang haluan lebih kecil + layar segitiga */}
      <mesh geometry={CYL} material={m.mast} position={[3.4, 4.6, 0]} scale={[0.07, 5.0, 0.07]} />
      <mesh geometry={PLANE} material={m.sail} position={[3.4, 5.2, 0]} scale={[2.6, 2.8, 1]} />
      {/* tali-temali: 2 garis miring haluan-buritan */}
      {[-1, 1].map((sd) => <mesh key={'r' + sd} geometry={CYL} material={m.rope} position={[sd * 1.9, 7.2, 0]} rotation={[0, 0, sd * 0.62]} scale={[0.02, 6.4, 0.02]} />)}
    </group>
  );
};

// ---------- set statis ----------
export const Majapahit: React.FC<{f: number; tod?: Tod}> = ({f, tod = 'day'}) => {
  const meshes = useMemo(() => {
    const b = new Build();
    b.base = new THREE.Matrix4();
    // tanah: halaman istana berdebu + jalan tanah S1 (z 12..32) + petak bata merah S10
    b.box('ground', '#ffffff', [0, -0.06, 10], [260, 0.12, 260]);
    b.box('ground', '#ffffff', [0, -0.02, 22], [7, 0.06, 22]);   // jalan tanah berdebu (lebih terang)
    b.box('brick', '#ffffff', [10.5, -0.01, 8.5], [4.5, 0.06, 3.5], undefined, [1, 1]);   // petak bata merah tempat surat S10
    // laut utara (z <= -68) + pantai
    b.box('sea', '#ffffff', [0, -0.12, -134], [260, 0.1, 132]);
    b.box('sand', '#ffffff', [0, -0.04, -69], [260, 0.08, 4]);
    // sawah selatan (z 40..100): petak hijau + air berselang-seling
    for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
      const x = -52 + i * 20, z = 48 + j * 18, water = (i + j) % 2 === 0;
      b.box(water ? 'paddyW' : 'paddy', '#ffffff', [x, -0.03, z], [18, 0.06, 16]);
      b.box('ground', '#ffffff', [x, 0.02, z - 8.2], [18, 0.1, 0.5]);   // pematang
      b.box('ground', '#ffffff', [x - 9.2, 0.02, z], [0.5, 0.1, 16]);
    }
    // dinding istana bata merah (kotak halaman x +-24, z -8..20; celah gapura di z=18..20, x -2..2)
    const wall = (x0: number, x1: number, z0: number, z1: number) => b.box('brick', '#ffffff', [(x0 + x1) / 2, 2, (z0 + z1) / 2], [x1 - x0, 4, z1 - z0], undefined, [1, 1]);
    wall(-24, -2, 18, 20); wall(2, 24, 18, 20); wall(-24, 24, -8, -6);
    wall(-24, -22, -8, 20); wall(22, 24, -8, 20);
    // gapura utama (z=18) + gapura jalan S1 (z=30): dua pilar + ambang + atap limas kecil
    for (const [gz, s] of [[18, 1], [30, 0.85]] as [number, number][]) {
      for (const sx of [-1, 1]) b.box('brick', '#ffffff', [sx * 2.6 * s, 2.2 * s, gz], [1.2 * s, 4.4 * s, 1.2 * s], undefined, [1, 1]);
      b.box('brick', '#ffffff', [0, 4.6 * s, gz], [6.4 * s, 1.0 * s, 1.4 * s], undefined, [1, 1]);
      b.geo('brick', CONE, '#ffffff', [0, 5.6 * s, gz], [4.4 * s, 1.6 * s, 4.4 * s]);
    }
    // candi utama di origin (~26 m): teras bertingkat + menara + puncak
    b.box('brick', '#ffffff', [0, 0.75, 0], [18, 1.5, 18], undefined, [1, 1]);
    b.box('brick', '#ffffff', [0, 3.5, 0], [13, 4, 13], undefined, [1, 1]);
    b.box('brick', '#ffffff', [0, 7.5, 0], [9.5, 4, 9.5], undefined, [1, 1]);
    b.box('brick', '#ffffff', [0, 11.5, 0], [6.5, 4, 6.5], undefined, [1, 1]);
    b.box('brick', '#ffffff', [0, 15, 0], [4.2, 3, 4.2], undefined, [1, 1]);
    b.box('brick', '#ffffff', [0, 18, 0], [2.6, 3, 2.6], undefined, [1, 1]);
    b.geo('brick', CONE, '#ffffff', [0, 21.5, 0], [2.2, 4.5, 2.2]);
    b.box('brick', '#ffffff', [0, 24.2, 0], [0.7, 1.2, 0.7]);   // puncak ~25 m
    // tangga candi menghadap selatan (+z)
    for (let i = 0; i < 5; i++) b.box('brick', '#ffffff', [0, 0.3 + i * 0.7, 9.5 + i * 0.9], [4, 0.6, 1.8], undefined, [1, 1]);
    // menara candi kecil pengapit (flanking towers)
    for (const [tx, tz] of [[-14, -4], [14, -4], [-11, 8], [11, 15]] as [number, number][]) {
      b.box('brick', '#ffffff', [tx, 1.5, tz], [3.4, 3, 3.4], undefined, [1, 1]);
      b.box('brick', '#ffffff', [tx, 4, tz], [2.4, 2, 2.4], undefined, [1, 1]);
      b.geo('brick', CONE, '#ffffff', [tx, 6, tz], [1.8, 2.4, 1.8]);
    }
    // reruntuhan candi di sawah (S9/S10): menara patah + balok berserakan
    b.box('brick', '#ffffff', [0, 2.5, 56], [4, 5, 4], undefined, [1, 1]);
    b.geo('brick', CONE, '#ffffff', [0, 6.2, 56], [2.6, 2.2, 2.6], [0, 0, 0.5]);
    for (const [rx, rz, ry] of [[3.5, 58, 0.4], [-3, 54, 0.3], [5, 53, 0.5], [-5.5, 58.5, 0.35]] as [number, number, number][])
      b.box('brick', '#ffffff', [rx, ry, rz], [1.6, 0.8, 1.1], [0, hash(rx * 7) * 0.9, 0.2]);
    // pasar S4b/S6 (x 14..20, z 13..17): 4 kios atap jerami + gerobak + kanal
    for (const [kx, kz] of [[15, 14], [18, 15.5], [16.5, 16.5], [19.5, 13.5]] as [number, number][]) {
      b.box('wood', '#ffffff', [kx, 0.5, kz], [2.2, 1, 1.6]);   // meja kios
      b.box('wood', '#ffffff', [kx, 1.15, kz], [2.4, 0.08, 1.8]);   // papan dagangan
      for (const [bx, bz, bc] of [[-0.6, -0.3, '#d0532f'], [0.2, 0.2, '#f2b234'], [0.7, -0.2, '#7aa04a']] as [number, number, string][])
        b.box('goods', bc, [kx + bx, 1.45, kz + bz], [0.5, 0.5, 0.5]);   // barang dagangan (kotak warna, tanpa label)
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box('wood', '#ffffff', [kx + sx * 1.05, 0.7, kz + sz * 0.75], [0.09, 1.4, 0.09]);
      b.geo('thatch', CONE, '#ffffff', [kx, 2.3, kz], [2.1, 1.0, 2.1]);   // atap jerami
    }
    b.box('wood', '#ffffff', [13.5, 0.45, 18.5], [1.8, 0.9, 1.1]);   // gerobak
    b.geo('wood', CYL, '#ffffff', [12.5, 0.35, 18.5], [0.35, 0.1, 0.35], [Math.PI / 2, 0, 0]);
    b.geo('wood', CYL, '#ffffff', [14.5, 0.35, 18.5], [0.35, 0.1, 0.35], [Math.PI / 2, 0, 0]);
    b.box('canal', '#ffffff', [17, -0.05, 21.5], [20, 0.08, 2.2]);   // kanal pasar
    // masjid pertama di pesisir (siluet jauh, latar kanan S8a): kubah + 2 menara, x=+32
    b.box('mosque', '#ffffff', [32, 2.5, -52], [7, 5, 5]);
    b.geo('mosque', SPH, '#ffffff', [32, 5.6, -52], [2.6, 1.8, 2.6]);
    for (const mx of [27.5, 36.5]) { b.geo('mosque', CYL, '#ffffff', [mx, 5, -52], [0.5, 10, 0.5]); b.geo('mosque', CONE, '#ffffff', [mx, 10.6, -52], [0.7, 1.4, 0.7]); }
    // materials
    const MATS: Record<string, THREE.Material> = {
      brick: toon({map: drawBrick('#b9552f', '#d8c9a8'), vertexColors: true}),
      ground: toon({map: drawAsphalt('#9a7a52'), vertexColors: true}),
      wood: toon({map: drawWood('#8a5a32', {planks: 4, seed: 3}), vertexColors: true}),
      goods: toon({vertexColors: true}),
      thatch: toon({color: '#c8a860', vertexColors: true}),
      sea: new THREE.MeshBasicMaterial({color: new THREE.Color('#3a6a8a')}),
      sand: toon({color: '#d8c090', vertexColors: true}),
      paddy: toon({color: '#5a8a3a', vertexColors: true}),
      paddyW: new THREE.MeshBasicMaterial({color: new THREE.Color('#7ab0a0')}),
      canal: new THREE.MeshBasicMaterial({color: new THREE.Color('#5a8a9a')}),
      mosque: toon({color: '#4a4a58', vertexColors: true}),
    };
    const out: THREE.Mesh[] = [];
    for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((g) => { g.deleteAttribute('uv1'); return g; }))!;
      const m = new THREE.Mesh(geo, MATS[k]); m.castShadow = !['ground', 'sea', 'sand', 'paddy', 'paddyW', 'canal'].includes(k);
      m.receiveShadow = true; m.frustumCulled = false; out.push(m); }
    const skyT = {day: paintSky(LOOK_SKY.day), golden: paintSky(LOOK_SKY.golden)}; skyT.day.repeat.set(2, 1); skyT.golden.repeat.set(2, 1);
    const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true),
      new THREE.MeshBasicMaterial({map: skyT.day, side: THREE.BackSide, fog: false}));
    sky.position.set(0, 55, 10); out.push(sky);
    const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32),
      new THREE.MeshBasicMaterial({color: LOOK_SKY.day.cap, side: THREE.DoubleSide, fog: false}));
    cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10); out.push(cap);
    return {out, sky, cap, skyT};
  }, []);
  // langit ikut TOD (day <-> golden); dim S7/S8 ditangani look.ts (MOOD), bukan langit
  { const gold = tod === 'golden' && meshes.skyT.golden; const sm2 = meshes.sky.material as THREE.MeshBasicMaterial, cm = meshes.cap.material as THREE.MeshBasicMaterial;
    const want = gold ? meshes.skyT.golden : meshes.skyT.day; if (sm2.map !== want) { sm2.map = want; sm2.needsUpdate = true; }
    cm.color.set(gold ? LOOK_SKY.golden.cap : LOOK_SKY.day.cap); }
  const dep = departAt(f), bob = shipBobAt(f), ret = retreatAt(f);
  const prog = mapProgressAt(f), fade = mapFadeAt(f);
  return (
    <group>
      {meshes.out.map((o, i) => <primitive key={i} object={o} />)}
      {/* jong utama: berlabuh S1-S7 (z=-72), menjauh 34 m sepanjang S8 */}
      <group position={[0, bob, -72 - dep * 34]} rotation={[0, 0, 0.02 * Math.sin((f / 30) * 1.1)]}>
        <Jong />
      </group>
      {/* armada Mongol mundur (S2b): 2 jong kecil menjauh ke utara */}
      {f >= 234 && f < 474 && (<>
        <group position={[-8, 0, -58 - ret * 30]}><Jong s={0.7} /></group>
        <group position={[6, 0, -62 - ret * 30]}><Jong s={0.7} /></group>
      </>)}
      {/* peta 98 titik menyala di langit (pusat y=34, di atas candi) */}
      <MapPoints prog={prog} fade={fade} />
      {/* surat tua di tanah S10 — hilang setelah diambil anak (grab f2074) */}
      {f < 2074 && (
        <mesh geometry={PLANE} material={letterMat} position={[10.5, 0.04, 8.5]} rotation={[-Math.PI / 2, 0, 0.4]} scale={[0.45, 0.32, 1]} />
      )}
    </group>
  );
};

const letterMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshToonMaterial({map: letterTex(), color: '#e8dcc0', side: THREE.DoubleSide}); })();
const mapLitMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.7, 0.7), transparent: true, fog: false}); })();
const mapDimMat = (() => { if (typeof document === 'undefined') return null as any;
  return new THREE.MeshBasicMaterial({color: new THREE.Color(0.35, 0.38, 0.5), transparent: true, fog: false}); })();
const mapGeo = new THREE.SphereGeometry(0.35, 10, 8);
/** 98 titik: menyala berurutan dari Jawa (rank), padam bersama di S9 */
const MapPoints: React.FC<{prog: number; fade: number}> = ({prog, fade}) => {
  if (fade <= 0.01) return null;
  mapLitMat.opacity = fade; mapDimMat.opacity = fade * 0.9;
  return (<group>
    {MAP_POINTS.map((p, i) => { const litK = cl((prog * 1.15 - p.rank / 98) / 0.08), s = 0.45 + 0.55 * litK;
      return <mesh key={i} geometry={mapGeo} material={litK > 0.5 ? mapLitMat : mapDimMat} position={[p.x, p.y, p.z]} scale={[s, s, s]} />; })}
  </group>);
};

// ---------- solids untuk checker (kotak [x0,x1,y0,y1,z0,z1,nama]) ----------
export function majapahitSolids(): [number, number, number, number, number, number, string][] {
  const o: [number, number, number, number, number, number, string][] = [];
  o.push([-9, 9, 0, 26, -9, 9, 'candi utama']);
  o.push([-24, -2, 0, 4, 18, 20, 'dinding selatan kiri'], [2, 24, 0, 4, 18, 20, 'dinding selatan kanan']);
  o.push([-24, 24, 0, 4, -8, -6, 'dinding utara'], [-24, -22, 0, 4, -8, 20, 'dinding barat'], [22, 24, 0, 4, -8, 20, 'dinding timur']);
  o.push([-3.2, -2.0, 0, 4.4, 17.4, 18.6, 'gapura utama kiri'], [2.0, 3.2, 0, 4.4, 17.4, 18.6, 'gapura utama kanan'],
    [-3.2, 3.2, 4.1, 5.2, 17.4, 18.6, 'gapura utama ambang'],
    [-2.72, -1.70, 0, 3.74, 29.4, 30.6, 'gapura jalan kiri'], [1.70, 2.72, 0, 3.74, 29.4, 30.6, 'gapura jalan kanan'],
    [-2.72, 2.72, 3.49, 4.34, 29.4, 30.6, 'gapura jalan ambang']);
  for (const [tx, tz] of [[-14, -4], [14, -4], [-11, 8], [11, 15]] as [number, number][]) o.push([tx - 1.7, tx + 1.7, 0, 7.2, tz - 1.7, tz + 1.7, 'menara candi']);
  o.push([-2, 2, 0, 7.3, 54, 58, 'reruntuhan candi']);
  for (const [kx, kz] of [[15, 14], [18, 15.5], [16.5, 16.5], [19.5, 13.5]] as [number, number][]) o.push([kx - 1.2, kx + 1.2, 0, 2.8, kz - 1, kz + 1, 'kios pasar']);
  o.push([13.5 - 1, 13.5 + 1, 0, 0.9, 18, 19, 'gerobak']);
  o.push([28.5, 35.5, 0, 11.3, -54.5, -49.5, 'masjid pesisir']);
  o.push([-4.5, 4.5, 0, 2.2, -76.5, -67.5, 'jong (jangkar S4)']);
  return o;
}
