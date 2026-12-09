// SET #03 Gerobak: kit Majapahit (jalan tanah + gapura) + gerobak grocery + hujan streetcar + debu.
// AUDIO: VO gerobak (TTS sistem /opt/hatch/bin/tts, id, 58,0 dtk, -14,3 LUFS —
//   lihat ricks-clips-workflow/video/gerobak-pasukan/vo-report.md). File di
//   code/public/audio/gerobak-voice.wav. Video.tsx yang membungkus staticFile() —
//   JANGAN dibungkus di sini. Bed: null (tidak ada bed musik di v1).
// KIT (dipilih yang paling sedikit risiko — lihat laporan):
//   Majapahit SAJA untuk set (jalan tanah z 11..33 + gapura jalan z=30 + gapura utama z=18).
//   Town (downtown) TIDAK dipakai — jalan kota modern + trotoar berbenturan dengan cerita
//   sejarah; grocery Set (toko) TIDAK dipakai — hanya Cart + useMats-nya yang dipakai.
// GEROBAK: Cart grocery (wood=1, sc=1.2) dirender di SetBefore dari st.carts — engine
//   (Video.tsx) TIDAK merender cart sendiri, hanya bayangan kontaknya.
// BATU PENGUNCI: mesh batu sederhana di SetBefore (tidak ada prop batu di engine) —
//   muncul mulai shot 'dorong' (23 dtk) sampai akhir, di sisi roda gerobak [0,35, 0, 24,3].
//   Dibangun sebagai THREE.Mesh + <primitive> (pola kit Majapahit) — bukan JSX intrinsics.
// BENDERA PASUKAN: mesh tiang + kain merah sederhana di pinggir jalan, hanya shot 'pasukan'
//   (proxy statis — tidak ada prop bendera di engine; di shot 'jalan' tidak dipasang).
// HUJAN: Weather 'rain' dari streetcar kit (engine PUNYA hujan — 1400 partikel deterministik),
//   hanya shot 'hujan' (28-33 dtk), amt 0,7, pusat [0,0,25].
// DEBU: Dust Majapahit di posisi komandan saat extra 'dust' (pasukan + dorong).
// WATERMARK: kit TIDAK punya slot overlay DOM — dicatat di laporan, bukan dikarang di sini.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {shotAt} from '../../engine/core/clock';
import {Majapahit} from '../../engine/kits/majapahit/majapahit';
import {Dust} from '../../engine/kits/majapahit/props';
import {useMats, Cart, type Mats} from '../../engine/kits/grocery/store';
import {Weather} from '../../engine/kits/streetcar/streetcar';
import {drawSign} from '../../engine/look/draw';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'audio/gerobak-voice.wav', bed: null};
export const useSetData = () => useMats();
type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
/** shot-shot yang batu penguncinya sudah terpasang (mulai dorong, 23 dtk, sampai akhir) */
const STONE_SHOTS = new Set(['dorong', 'hujan', 'pagi', 'jawab', 'siap', 'jalan', 'payoff']);
export const SetBefore: React.FC<P> = ({d, f, st, tod, cam}) => {
  const shot = shotAt(f).name;
  // batu pengunci + bendera: THREE.Mesh biasa (pola kit), bukan JSX intrinsics
  const stone = useMemo(() => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), new THREE.MeshToonMaterial({color: '#6a6258'}));
    m.position.set(0.35, 0.12, 24.3); m.scale.set(1, 0.55, 1); return m;
  }, []);
  const flag = useMemo(() => {
    const g = new THREE.Group(); g.position.set(-2.4, 0, 28.5);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.2, 8), new THREE.MeshToonMaterial({color: '#5a4632'}));
    pole.position.set(0, 1.1, 0); g.add(pole);
    const cloth = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.35),
      new THREE.MeshToonMaterial({color: '#c8352a', side: THREE.DoubleSide}));
    cloth.position.set(0.28, 1.85, 0); cloth.name = 'cloth'; g.add(cloth);
    return g;
  }, []);
  // v2 (poin 10/T4): papan kayu "GERBANG KOTA" di gapura utama z=18 — lettering DI DALAM scene
  // (bukan overlay). Pola kit: drawSign -> CanvasTexture (dipakai toko grocery) pada MeshToonMaterial.
  // Papan 1,6 x 0,8 m di y=3,5, z=18,4 (sedikit di selatan muka gapura), menghadap +z (ke kamera utara).
  // v2-r3: y=2,6 -> 3,5 — di y=2,6 papan MENUTUPI kamera az=180 (S2/S4): kamera selatan 2 m dari gapura
  // melihat sisi BELAKANG papan (teks terbalik, S2) / punggung oranye kosong (S4, 40% frame atas).
  // Di y=3,5 papan di atas garis pandang kamera selatan (tepi bawah y=3,1, ~34° di atas sightline)
  // tapi tetap terbaca dari kamera utara (S11-WS/S6). Verifikasi di still r3 S2/S4/S11-WS.
  const gateSign = useMemo(() => {
    const tex = drawSign(['GERBANG KOTA'], {w: 1024, h: 512, bg: '#8a6a48', fg: '#f2e3c0', border: '#241726'});
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.8),
      new THREE.MeshToonMaterial({map: tex, side: THREE.DoubleSide}));
    m.position.set(0, 3.5, 18.4); return m;
  }, []);
  { const cloth = flag.getObjectByName('cloth'); if (cloth) cloth.rotation.z = Math.sin((f / 30) * 2) * 0.05; }   // kibasan kain (pola mutasi-per-frame kit)
  return (<>
    <Majapahit f={f} tod={tod} />
    {st.carts.map((c, i) => <Cart key={i} m={d} c={c} f={f} />)}
    {st.extra.includes('dust') && (() => { const u = st.people.find((p) => p.who === 'gajahmada') ?? st.people[0];
      return u ? <Dust x={u.p[0]} z={u.p[2]} f={f} k={1} /> : null; })()}
    {shot === 'hujan' && <Weather w={{kind: 'rain', amt: 0.7, c: [0, 0, 25]}} f={f} cam={cam} />}
    {STONE_SHOTS.has(shot) && <primitive object={stone} />}
    {shot === 'pasukan' && <primitive object={flag} />}
    <primitive object={gateSign} />
  </>);
};
export const SetAfter: React.FC<P> = () => null;   // tidak ada hand prop di video ini (st.props selalu [])
