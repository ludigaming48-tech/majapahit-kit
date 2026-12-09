import React from 'react';
import { useThree } from '@react-three/fiber';
import { interpolate } from 'remotion';
import { CameraMove } from './shots';

export const CameraRig: React.FC<{
  cameraMove: CameraMove;
  localFrame: number;
  durationFrames: number;
}> = ({ cameraMove, localFrame, durationFrames }) => {
  const { camera } = useThree();
  const progress = Math.min(1, Math.max(0, localFrame / Math.max(1, durationFrames)));

  let x = 0;
  let y = 1.75;
  let z = 4.6;
  let lookY = 1.45;

  switch (cameraMove) {
    case 'push_in':
      z = interpolate(progress, [0, 1], [4.8, 3.5]);
      break;
    case 'snap_close':
      z = interpolate(progress, [0, 0.2, 1], [3.6, 2.7, 2.55]);
      y = 1.65;
      break;
    case 'cutaway_zoom':
      z = interpolate(progress, [0, 1], [3.3, 2.45]);
      y = 1.6;
      lookY = 1.6;
      break;
    case 'pan_right':
      x = interpolate(progress, [0, 1], [-0.85, 0.85]);
      z = 4.3;
      break;
    case 'tilt_up':
      y = interpolate(progress, [0, 1], [1.1, 2.25]);
      lookY = interpolate(progress, [0, 1], [1.0, 1.9]);
      z = 4.1;
      break;
    case 'pull_back':
      z = interpolate(progress, [0, 1], [3.3, 4.9]);
      break;
    case 'steady_wide':
    default:
      z = 5.2;
      y = 1.9;
      break;
  }

  camera.position.set(x, y, z);
  camera.lookAt(0, lookY, 0);
  return null;
};
