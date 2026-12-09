import React from 'react';
import { SettingId } from './shots';

export const Environment3DSet: React.FC<{ setting: SettingId; localFrame: number }> = ({
  setting,
  localFrame,
}) => {
  const isNight =
    setting === 'store_night_outside' ||
    setting === 'counter_night' ||
    setting === 'backroom_night' ||
    setting === 'safe_reveal';

  const leverSlide = Math.sin(localFrame * 0.12) * 0.22;
  const signalPulse = (localFrame % 30) / 30;

  return (
    <group>
      <ambientLight intensity={isNight ? 0.35 : 0.95} color={isNight ? '#93c5fd' : '#fffbeb'} />
      <directionalLight
        position={[4, 8, 6]}
        intensity={isNight ? 0.65 : 1.45}
        color={isNight ? '#60a5fa' : '#ffffff'}
        castShadow
      />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[18, 18]} />
        <meshStandardMaterial
          color={
            setting.startsWith('cutaway_')
              ? '#0f172a'
              : isNight
              ? '#1e293b'
              : '#e2e8f0'
          }
          roughness={0.55}
        />
      </mesh>

      <mesh position={[0, 3.2, -3.5]} receiveShadow>
        <boxGeometry args={[16, 7, 0.3]} />
        <meshStandardMaterial
          color={
            setting.startsWith('cutaway_')
              ? '#1e293b'
              : isNight
              ? '#0f172a'
              : '#fef3c7'
          }
          roughness={0.7}
        />
      </mesh>

      {(setting === 'counter_day' || setting === 'counter_night') && (
        <group position={[0, 0, 0.4]}>
          <mesh position={[0, 0.62, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.6, 1.24, 1.05]} />
            <meshStandardMaterial color="#92400e" roughness={0.45} />
          </mesh>
          <mesh position={[0.55, 1.45, 0.1]} castShadow>
            <boxGeometry args={[0.55, 0.42, 0.38]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} />
          </mesh>
          <mesh position={[0.55, 1.72, 0.14]} rotation={[-0.25, 0, 0]}>
            <boxGeometry args={[0.16, 0.32, 0.02]} />
            <meshStandardMaterial color="#ffffff" />
          </mesh>
          {[-2.4, 2.4].map((xPos, idx) => (
            <mesh key={idx} position={[xPos, 1.8, -2.5]} castShadow>
              <boxGeometry args={[1.8, 3.2, 0.7]} />
              <meshStandardMaterial color="#15803d" roughness={0.5} />
            </mesh>
          ))}
          {setting === 'counter_night' && (
            <spotLight position={[0.4, 2.4, 2.2]} angle={0.38} penumbra={0.2} intensity={4.5} color="#fef08a" />
          )}
        </group>
      )}

      {setting === 'store_aisle_day' && (
        <group>
          {[-1.9, 1.9].map((xPos, idx) => (
            <mesh key={idx} position={[xPos, 1.7, -0.5]} castShadow>
              <boxGeometry args={[1.1, 3.4, 5.2]} />
              <meshStandardMaterial color={idx === 0 ? '#0284c7' : '#16a34a'} roughness={0.5} />
            </mesh>
          ))}
        </group>
      )}

      {setting === 'pos_screen_cu' && (
        <group position={[0, 1.6, 0.6]}>
          <mesh castShadow>
            <boxGeometry args={[2.2, 1.5, 0.25]} />
            <meshStandardMaterial color="#0f172a" roughness={0.25} />
          </mesh>
          <mesh position={[0, 0, 0.14]}>
            <planeGeometry args={[1.95, 1.25]} />
            <meshStandardMaterial color="#10b981" emissive="#059669" emissiveIntensity={0.45} />
          </mesh>
          <mesh position={[0.72, 0.42, 0.16]}>
            <circleGeometry args={[0.12, 24]} />
            <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={localFrame % 12 < 6 ? 1.5 : 0.1} />
          </mesh>
        </group>
      )}

      {setting === 'office_desk_day' && (
        <group position={[0, 0, 0.3]}>
          <mesh position={[0, 0.58, 0]} castShadow>
            <boxGeometry args={[2.4, 1.16, 1.1]} />
            <meshStandardMaterial color="#78350f" roughness={0.5} />
          </mesh>
          <mesh position={[0, 1.2, 0.15]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[0.95, 0.06, 0.68]} />
            <meshStandardMaterial color="#fefce8" />
          </mesh>
        </group>
      )}

      {(setting === 'cutaway_under_desk' ||
        setting === 'cutaway_wall_pipe' ||
        setting === 'cutaway_split_box' ||
        setting === 'cutaway_chute') && (
        <group position={[0, 1.6, 0.4]}>
          <mesh>
            <boxGeometry args={[3.2, 2.2, 0.2]} />
            <meshStandardMaterial color="#1e293b" metalness={0.3} roughness={0.4} />
          </mesh>
          <mesh position={[leverSlide, 0.35, 0.22]} rotation={[0, 0, 0.2]}>
            <boxGeometry args={[1.2, 0.16, 0.16]} />
            <meshStandardMaterial color="#f59e0b" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.25, 0.2]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.09, 0.09, 2.6, 16]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.3} />
          </mesh>
          <mesh position={[-1.1 + signalPulse * 2.2, -0.25, 0.32]}>
            <sphereGeometry args={[0.11, 16, 16]} />
            <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={1.6} />
          </mesh>
          <mesh position={[0.75, -0.65, 0.24]}>
            <boxGeometry args={[0.75, 0.55, 0.28]} />
            <meshStandardMaterial color="#020617" roughness={0.3} />
          </mesh>
          <mesh position={[-0.65, -0.68 - signalPulse * 0.25, 0.25]} rotation={[0, 0, -0.35]}>
            <boxGeometry args={[0.45, 0.22, 0.02]} />
            <meshStandardMaterial color="#22c55e" />
          </mesh>
        </group>
      )}

      {setting === 'cctv_dead_cu' && (
        <group position={[0, 2.1, 0.6]}>
          <mesh>
            <sphereGeometry args={[0.55, 24, 24]} />
            <meshStandardMaterial color="#334155" roughness={0.4} />
          </mesh>
          <mesh position={[0.25, -0.15, 0.48]}>
            <sphereGeometry args={[0.07, 16, 16]} />
            <meshStandardMaterial color="#1f2937" />
          </mesh>
        </group>
      )}

      {setting === 'store_night_outside' && (
        <group position={[0, 0, -0.8]}>
          <mesh position={[0, 1.9, 0]} castShadow>
            <boxGeometry args={[4.4, 3.8, 1.2]} />
            <meshStandardMaterial color="#475569" roughness={0.6} />
          </mesh>
          <mesh position={[0, 3.4, 0.65]}>
            <boxGeometry args={[3.4, 0.65, 0.15]} />
            <meshStandardMaterial color="#facc15" emissive="#eab308" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}

      {(setting === 'backroom_night' ||
        setting === 'safe_reveal' ||
        setting === 'evidence_note_cu' ||
        setting === 'sensor_counter_cu') && (
        <group position={[0, 0, 0.3]}>
          <mesh position={[0, 1.5, -0.4]} castShadow>
            <boxGeometry args={[2.1, 3.0, 1.0]} />
            <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0, 1.05, 0.35]} castShadow>
            <boxGeometry args={[1.55, 0.65, 0.85]} />
            <meshStandardMaterial color="#64748b" metalness={0.6} roughness={0.3} />
          </mesh>
          <mesh position={[-0.25, 1.42, 0.45]}>
            <boxGeometry args={[0.65, 0.28, 0.38]} />
            <meshStandardMaterial color="#16a34a" roughness={0.4} />
          </mesh>
          <mesh position={[0.42, 1.45, 0.48]}>
            <boxGeometry args={[0.42, 0.3, 0.25]} />
            <meshStandardMaterial color="#dc2626" emissive="#991b1b" emissiveIntensity={0.4} />
          </mesh>
        </group>
      )}
    </group>
  );
};
