import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { VIDEO_CONFIG } from './config';
import { SHOTS } from './shots';
import { Stickman3D } from './characters';
import { Environment3DSet } from './environments';
import { CameraRig } from './CameraRig';

export const BrankasRahasia3D: React.FC = () => {
  const frame = useCurrentFrame();
  const activeShot =
    SHOTS.find((s) => frame >= s.startFrame && frame < s.endFrame) ?? SHOTS[SHOTS.length - 1];
  const localFrame = frame - activeShot.startFrame;
  const durationFrames = activeShot.endFrame - activeShot.startFrame;

  const isHendraMain =
    activeShot.shot === 6 ||
    (activeShot.shot >= 13 && activeShot.shot <= 19) ||
    activeShot.shot === 24;

  const pose =
    activeShot.shot === 1 || activeShot.shot === 20
      ? 'knock_desk'
      : activeShot.shot === 6 || activeShot.shot === 18
      ? 'inspect_book'
      : activeShot.shot === 14 || activeShot.shot === 15
      ? 'hold_flashlight'
      : activeShot.shot === 17 || activeShot.shot === 24
      ? 'open_safe'
      : activeShot.shot === 21
      ? 'block_hand'
      : activeShot.shot === 22
      ? 'panicked_sweat'
      : activeShot.shot === 25
      ? 'slumped'
      : 'idle_counter';

  return (
    <AbsoluteFill style={{ backgroundColor: '#090d16' }}>
      <ThreeCanvas
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
        shadows
        dpr={[1, 2]}
      >
        <CameraRig
          cameraMove={activeShot.cameraMove}
          localFrame={localFrame}
          durationFrames={durationFrames}
        />
        <Environment3DSet setting={activeShot.setting} localFrame={localFrame} />

        {!activeShot.setting.endsWith('_cu') && !activeShot.setting.startsWith('cutaway_') && (
          <Stickman3D
            character={isHendraMain ? 'hendra' : 'bima'}
            position={[0, 0, 0.95]}
            expression={activeShot.expression}
            localFrame={localFrame}
            actionPose={pose}
          />
        )}

        {activeShot.shot === 3 && (
          <Stickman3D
            character="customer"
            position={[-0.75, 0, 1.3]}
            rotationY={0.4}
            expression="focused"
            localFrame={localFrame}
            actionPose="idle_counter"
          />
        )}
        {(activeShot.shot === 21 || activeShot.shot === 22) && (
          <Stickman3D
            character="hendra"
            position={[0.85, 0, 1.05]}
            rotationY={-0.5}
            expression="firm"
            localFrame={localFrame}
            actionPose="block_hand"
          />
        )}
      </ThreeCanvas>

      <div
        style={{
          position: 'absolute',
          left: 64,
          right: 64,
          bottom: 220,
          textAlign: 'center',
          pointerEvents: 'none',
        }}
      >
        <span
          style={{
            display: 'inline-block',
            backgroundColor: 'rgba(9, 13, 22, 0.86)',
            color: '#ffffff',
            fontFamily: 'sans-serif',
            fontWeight: 800,
            fontSize: 44,
            lineHeight: 1.3,
            padding: '18px 28px',
            borderRadius: 18,
            border: '2px solid rgba(250, 204, 21, 0.85)',
          }}
        >
          {activeShot.caption}
        </span>
      </div>
    </AbsoluteFill>
  );
};
