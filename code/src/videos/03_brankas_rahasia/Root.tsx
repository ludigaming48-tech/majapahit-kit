import React from 'react';
import { Composition } from 'remotion';
import { BrankasRahasia3D } from './index';
import { VIDEO_CONFIG } from './config';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={VIDEO_CONFIG.id}
      component={BrankasRahasia3D}
      durationInFrames={VIDEO_CONFIG.durationInFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  );
};
