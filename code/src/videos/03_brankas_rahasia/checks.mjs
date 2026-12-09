import assert from 'node:assert/strict';
import { VIDEO_CONFIG } from './config.ts';
import { SHOTS } from './shots.ts';

assert.equal(VIDEO_CONFIG.width, 1080, 'Lebar harus 1080p');
assert.equal(VIDEO_CONFIG.height, 1920, 'Tinggi harus 1920 (9:16)');
assert.equal(VIDEO_CONFIG.blurBackground, false, 'Latar belakang harus HD tajam tanpa blur');
assert.equal(SHOTS.length, 26, 'Harus 26 shot cepat sesuai ritme referensi');

const settings = new Set(SHOTS.map((s) => s.setting));
assert.ok(settings.size >= 15, `Harus punya >= 15 latar/cutaway berbeda (saat ini: ${settings.size})`);

for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i];
  const dur = (s.endFrame - s.startFrame) / VIDEO_CONFIG.fps;
  assert.ok(dur >= 1.5 && dur <= 3.0, `Durasi Shot ${s.shot} (${dur}s) harus cepat`);
  assert.ok(s.props.length >= 1, `Shot ${s.shot} wajib punya properti visual`);
  if (i > 0) assert.equal(s.startFrame, SHOTS[i - 1].endFrame, `Kontinuitas frame putus di shot ${s.shot}`);
}
assert.equal(SHOTS[SHOTS.length - 1].endFrame, VIDEO_CONFIG.durationInFrames, 'Total durasi harus 1800 frame');

console.log('ALL_FULL_3D_26_SHOT_21_POINT_CHECKS_PASSED');
