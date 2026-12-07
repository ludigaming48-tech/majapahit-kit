// SET #6 Majapahit: kit Majapahit + VO Tigor + prop tangan (surat/lontar/quill) + debu jalan.
// AUDIO.voice = path relatif 'audio/majapahit-tigor.wav' (file diletakkan worker lain di
// code/public/audio/majapahit-tigor.wav). Video.tsx yang membungkus staticFile() — JANGAN
// dibungkus di sini (double staticFile merusak path).
// WATERMARK: kit TIDAK punya slot overlay DOM — Video.tsx (engine) tidak merender watermark,
// dan set.tsx hidup di dalam ThreeCanvas sehingga tidak bisa menaruh DOM. Watermark
// "INK THE ARCHIVE" (pola Majapahit.tsx lama) BUTUH perubahan engine Video.tsx — dicatat
// di laporan, bukan dikarang di sini.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {Majapahit} from '../../engine/kits/majapahit/majapahit';
import {HandPropView, Dust} from '../../engine/kits/majapahit/props';
import type {Stage} from './stage';
export const AUDIO: {voice: string | null; bed: string | null} = {voice: 'audio/majapahit-tigor.wav', bed: null};
export const useSetData = () => null;
type P = {d: null; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};
export const SetBefore: React.FC<P> = ({f, st, tod}) => (<>
  <Majapahit f={f} tod={tod} />
  {st.extra.includes('dust') && (() => { const u = st.people.find((p) => p.who === 'utusan');
    return u ? <Dust x={u.p[0]} z={u.p[2]} f={f} k={1} /> : null; })()}
</>);
export const SetAfter: React.FC<P> = ({f, st, cam, vel}) => (<>
  {st.props.map((q, i) => <HandPropView key={i} q={q} f={f} people={st.people} cam={cam} vel={vel} />)}
</>);
