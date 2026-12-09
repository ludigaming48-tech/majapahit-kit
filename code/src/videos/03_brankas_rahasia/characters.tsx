import React from 'react';

export type CharacterId = 'bima' | 'hendra' | 'customer' | 'guard';
export type ExpressionType = 'sly' | 'focused' | 'shocked' | 'panicked' | 'firm';

interface Stickman3DProps {
  character: CharacterId;
  position: [number, number, number];
  rotationY?: number;
  expression: ExpressionType;
  localFrame: number;
  actionPose: 'knock_desk' | 'idle_counter' | 'inspect_book' | 'hold_flashlight' | 'open_safe' | 'block_hand' | 'panicked_sweat' | 'slumped';
}

const CHARACTER_STYLE: Record<CharacterId, { shirt: string; apronOrVest?: string; hasCap?: boolean; hasGlasses?: boolean }> = {
  bima: { shirt: '#38bdf8', apronOrVest: '#1e293b', hasCap: true },
  hendra: { shirt: '#f59e0b', apronOrVest: '#78350f', hasGlasses: true },
  customer: { shirt: '#ef4444' },
  guard: { shirt: '#1d4ed8', apronOrVest: '#0f172a', hasCap: true },
};

export const Stickman3D: React.FC<Stickman3DProps> = ({
  character,
  position,
  rotationY = 0,
  expression,
  localFrame,
  actionPose,
}) => {
  const style = CHARACTER_STYLE[character];

  const knockSwing =
    actionPose === 'knock_desk'
      ? Math.sin((localFrame / 66) * Math.PI * 4) * 0.65
      : 0;
  const breathe = Math.sin(localFrame * 0.15) * 0.03;
  const panicShake = actionPose === 'panicked_sweat' ? Math.sin(localFrame * 0.9) * 0.06 : 0;
  const slumpAngle = actionPose === 'slumped' ? 0.35 : 0;

  const rightShoulderX =
    actionPose === 'knock_desk'
      ? -0.9 + knockSwing
      : actionPose === 'hold_flashlight'
      ? -1.1
      : actionPose === 'block_hand'
      ? -1.35
      : actionPose === 'panicked_sweat'
      ? -1.6
      : -0.2 + breathe;

  const leftShoulderX =
    actionPose === 'open_safe'
      ? -1.15
      : actionPose === 'inspect_book'
      ? -0.85
      : actionPose === 'panicked_sweat'
      ? -1.5
      : -0.2 - breathe;

  const eyeScaleY = expression === 'shocked' || expression === 'panicked' ? 1.35 : expression === 'sly' ? 0.65 : 1.0;
  const browTilt = expression === 'sly' ? -0.22 : expression === 'panicked' ? 0.28 : expression === 'firm' ? -0.18 : 0;

  return (
    <group position={[position[0] + panicShake, position[1], position[2]]} rotation={[0, rotationY, 0]}>
      <mesh position={[-0.18, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.06, 1.1, 16]} />
        <meshStandardMaterial color="#111827" roughness={0.45} />
      </mesh>
      <mesh position={[0.18, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.065, 0.06, 1.1, 16]} />
        <meshStandardMaterial color="#111827" roughness={0.45} />
      </mesh>

      <mesh position={[-0.18, 0.06, 0.08]} castShadow>
        <boxGeometry args={[0.16, 0.12, 0.3]} />
        <meshStandardMaterial color="#090d16" roughness={0.6} />
      </mesh>
      <mesh position={[0.18, 0.06, 0.08]} castShadow>
        <boxGeometry args={[0.16, 0.12, 0.3]} />
        <meshStandardMaterial color="#090d16" roughness={0.6} />
      </mesh>

      <group position={[0, 1.1, 0]} rotation={[slumpAngle, 0, 0]}>
        <mesh position={[0, 0.52, 0]} castShadow>
          <capsuleGeometry args={[0.24, 0.65, 12, 24]} />
          <meshStandardMaterial color={style.shirt} roughness={0.5} />
        </mesh>

        {style.apronOrVest && (
          <mesh position={[0, 0.45, 0.03]} castShadow>
            <cylinderGeometry args={[0.255, 0.27, 0.72, 20]} />
            <meshStandardMaterial color={style.apronOrVest} roughness={0.65} />
          </mesh>
        )}

        <group position={[0.31, 0.82, 0]} rotation={[rightShoulderX, 0, -0.12]}>
          <mesh position={[0, -0.36, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.05, 0.72, 16]} />
            <meshStandardMaterial color={style.shirt} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.75, 0]} castShadow>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#fde68a" roughness={0.4} />
          </mesh>
        </group>

        <group position={[-0.31, 0.82, 0]} rotation={[leftShoulderX, 0, 0.12]}>
          <mesh position={[0, -0.36, 0]} castShadow>
            <cylinderGeometry args={[0.055, 0.05, 0.72, 16]} />
            <meshStandardMaterial color={style.shirt} roughness={0.5} />
          </mesh>
          <mesh position={[0, -0.75, 0]} castShadow>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color="#fde68a" roughness={0.4} />
          </mesh>
        </group>

        <group position={[0, 1.32, 0]} rotation={[slumpAngle * 0.6, 0, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.36, 32, 32]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.35} />
          </mesh>

          <mesh position={[-0.12, 0.04, 0.33]} scale={[1, eyeScaleY, 1]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.12, 0.04, 0.33]} scale={[1, eyeScaleY, 1]}>
            <sphereGeometry args={[0.048, 16, 16]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>

          <mesh position={[-0.12, 0.13, 0.34]} rotation={[0, 0, browTilt]}>
            <boxGeometry args={[0.11, 0.024, 0.03]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
          <mesh position={[0.12, 0.13, 0.34]} rotation={[0, 0, -browTilt]}>
            <boxGeometry args={[0.11, 0.024, 0.03]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>

          <mesh position={[0, -0.11, 0.34]} scale={[expression === 'shocked' ? 0.7 : 1.1, expression === 'shocked' ? 1.8 : 0.7, 1]}>
            <boxGeometry args={[0.13, 0.035, 0.03]} />
            <meshStandardMaterial color="#7f1d1d" />
          </mesh>

          {style.hasCap && (
            <group position={[0, 0.28, 0.02]} rotation={[actionPose === 'slumped' ? 0.25 : -0.08, 0, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.31, 0.35, 0.16, 24]} />
                <meshStandardMaterial color="#0f172a" roughness={0.5} />
              </mesh>
              <mesh position={[0, -0.06, 0.28]} castShadow>
                <boxGeometry args={[0.42, 0.03, 0.26]} />
                <meshStandardMaterial color="#020617" roughness={0.4} />
              </mesh>
            </group>
          )}

          {style.hasGlasses && (
            <group position={[0, 0.04, 0.36]}>
              <mesh position={[-0.12, 0, 0]}>
                <torusGeometry args={[0.075, 0.012, 12, 24]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} />
              </mesh>
              <mesh position={[0.12, 0, 0]}>
                <torusGeometry args={[0.075, 0.012, 12, 24]} />
                <meshStandardMaterial color="#1e293b" metalness={0.6} />
              </mesh>
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.09, 0.015, 0.015]} />
                <meshStandardMaterial color="#1e293b" />
              </mesh>
            </group>
          )}

          {actionPose === 'panicked_sweat' && (
            <mesh position={[0.38, 0.12 - ((localFrame % 20) * 0.015), 0.1]}>
              <sphereGeometry args={[0.035, 12, 12]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0284c7" emissiveIntensity={0.5} />
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
};
