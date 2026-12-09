// SOLIDS #03 Gerobak — kotak solid set baru untuk checker LOGIC/FLOOR/CAMIN.
// Format kotak: [x0, x1, y0, y1, z0, z1, nama] (pola Majapahit: kit yang sama dipakai).
import {majapahitSolids} from '../../engine/kits/majapahit/majapahit';
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [...majapahitSolids()];
export const LOGIC_SOLIDS: Box[] = majapahitSolids().filter((b) => b[2] < 1.0 && !b[6].startsWith('far ') && !b[6].startsWith('jong'));
// jong dikeluarkan dari LOGIC_SOLIDS: pelaut/kapten berdiri DI ATAS geladak (y=2,2), bukan di dalam kotak —
// PS 2D (abaikan y) salah menandai mereka; OCCL/CAMIN tetap memakai SOLIDS (jong tetap di sana).
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
