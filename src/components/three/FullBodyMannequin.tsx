import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { AnatomyHotspot, SystemId } from '../../types/anatomy';

interface FullBodyMannequinProps {
  visibleSystems: Set<SystemId>;
  activeSystemId: SystemId;
  skinOpacity: number;
  hotspots: AnatomyHotspot[];
  selectedHotspotId: string | null;
  quizMode: boolean;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  onSelectSystem: (systemId: SystemId) => void;
}

export function FullBodyMannequin({
  visibleSystems,
  activeSystemId,
  skinOpacity,
  hotspots,
  selectedHotspotId,
  quizMode,
  onSelectHotspot,
  onSelectSystem,
}: FullBodyMannequinProps) {
  const heartRef = useRef<THREE.Mesh>(null);
  const lungsRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (heartRef.current) {
      const beat = 1 + Math.sin(t * 5.2) * 0.06;
      heartRef.current.scale.setScalar(beat);
    }
    if (lungsRef.current) {
      const breath = 1 + Math.sin(t * 1.8) * 0.04;
      lungsRef.current.scale.set(breath, 1 + Math.sin(t * 1.8) * 0.025, breath);
    }
  });

  const show = (id: SystemId) => visibleSystems.has(id);

  return (
    <group position={[0, -0.05, 0]}>
      {/* Outer Skin / Integumentary & X-Ray Shell */}
      {(skinOpacity > 0.02 || show('integumentary')) && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            if (show('integumentary')) onSelectSystem('integumentary');
          }}
        >
          {/* Head */}
          <mesh position={[0, 0.94, 0]}>
            <sphereGeometry args={[0.145, 24, 24]} />
            <meshPhysicalMaterial
              color={show('integumentary') ? '#fb923c' : '#94a3b8'}
              transparent
              opacity={show('integumentary') ? Math.max(0.35, skinOpacity) : skinOpacity}
              roughness={0.5}
              depthWrite={false}
            />
          </mesh>
          {/* Neck */}
          <mesh position={[0, 0.74, 0]}>
            <cylinderGeometry args={[0.06, 0.07, 0.16, 16]} />
            <meshPhysicalMaterial
              color={show('integumentary') ? '#fb923c' : '#94a3b8'}
              transparent
              opacity={show('integumentary') ? Math.max(0.35, skinOpacity) : skinOpacity}
              depthWrite={false}
            />
          </mesh>
          {/* Torso */}
          <mesh position={[0, 0.34, 0]}>
            <capsuleGeometry args={[0.21, 0.48, 12, 24]} />
            <meshPhysicalMaterial
              color={show('integumentary') ? '#fb923c' : '#94a3b8'}
              transparent
              opacity={show('integumentary') ? Math.max(0.3, skinOpacity) : skinOpacity}
              depthWrite={false}
            />
          </mesh>
          {/* Pelvis */}
          <mesh position={[0, -0.05, 0]}>
            <sphereGeometry args={[0.2, 20, 16]} />
            <meshPhysicalMaterial
              color={show('integumentary') ? '#fb923c' : '#94a3b8'}
              transparent
              opacity={show('integumentary') ? Math.max(0.3, skinOpacity) : skinOpacity}
              depthWrite={false}
            />
          </mesh>
          {/* Arms */}
          {[-1, 1].map((side) => (
            <group key={`arm-skin-${side}`}>
              <mesh position={[side * 0.32, 0.42, 0]} rotation={[0, 0, side * -0.18]}>
                <capsuleGeometry args={[0.06, 0.32, 8, 16]} />
                <meshPhysicalMaterial
                  color={show('integumentary') ? '#fb923c' : '#94a3b8'}
                  transparent
                  opacity={show('integumentary') ? Math.max(0.3, skinOpacity) : skinOpacity}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[side * 0.4, 0.08, 0.02]} rotation={[0, 0, side * -0.08]}>
                <capsuleGeometry args={[0.05, 0.3, 8, 16]} />
                <meshPhysicalMaterial
                  color={show('integumentary') ? '#fb923c' : '#94a3b8'}
                  transparent
                  opacity={show('integumentary') ? Math.max(0.3, skinOpacity) : skinOpacity}
                  depthWrite={false}
                />
              </mesh>
            </group>
          ))}
          {/* Legs */}
          {[-1, 1].map((side) => (
            <group key={`leg-skin-${side}`}>
              <mesh position={[side * 0.13, -0.44, 0]}>
                <capsuleGeometry args={[0.085, 0.38, 8, 16]} />
                <meshPhysicalMaterial
                  color={show('integumentary') ? '#fb923c' : '#94a3b8'}
                  transparent
                  opacity={show('integumentary') ? Math.max(0.3, skinOpacity) : skinOpacity}
                  depthWrite={false}
                />
              </mesh>
              <mesh position={[side * 0.14, -0.84, 0]}>
                <capsuleGeometry args={[0.065, 0.36, 8, 16]} />
                <meshPhysicalMaterial
                  color={show('integumentary') ? '#fb923c' : '#94a3b8'}
                  transparent
                  opacity={show('integumentary') ? Math.max(0.3, skinOpacity) : skinOpacity}
                  depthWrite={false}
                />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* 1. Skeletal System */}
      {show('skeletal') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('skeletal');
          }}
        >
          {/* Cranium */}
          <mesh position={[0, 0.94, 0]}>
            <sphereGeometry args={[0.115, 20, 20]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
          </mesh>
          {/* Spine */}
          <mesh position={[0, 0.35, -0.08]}>
            <cylinderGeometry args={[0.028, 0.032, 0.72, 12]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
          </mesh>
          {/* Ribcage rings */}
          {[0.56, 0.49, 0.42, 0.35].map((y, idx) => (
            <mesh key={`rib-${idx}`} position={[0, y, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.135 - idx * 0.008, 0.012, 8, 24]} />
              <meshStandardMaterial color="#f1f5f9" roughness={0.4} />
            </mesh>
          ))}
          {/* Pelvis */}
          <mesh position={[0, -0.04, 0]} rotation={[0.2, 0, 0]}>
            <torusGeometry args={[0.12, 0.028, 10, 20]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
          </mesh>
          {/* Femurs & Tibias */}
          {[-1, 1].map((side) => (
            <group key={`leg-bone-${side}`}>
              <mesh position={[side * 0.13, -0.42, 0]}>
                <cylinderGeometry args={[0.024, 0.02, 0.42, 10]} />
                <meshStandardMaterial color="#f1f5f9" />
              </mesh>
              <mesh position={[side * 0.14, -0.82, 0]}>
                <cylinderGeometry args={[0.018, 0.015, 0.38, 10]} />
                <meshStandardMaterial color="#f1f5f9" />
              </mesh>
              <mesh position={[side * 0.33, 0.38, 0]} rotation={[0, 0, side * -0.18]}>
                <cylinderGeometry args={[0.016, 0.014, 0.34, 10]} />
                <meshStandardMaterial color="#f1f5f9" />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* 2. Muscular System */}
      {show('muscular') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('muscular');
          }}
        >
          {/* Pectorals */}
          {[-1, 1].map((side) => (
            <mesh key={`pec-${side}`} position={[side * 0.09, 0.49, 0.11]}>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color="#dc2626" roughness={0.6} transparent opacity={0.82} />
            </mesh>
          ))}
          {/* Abs */}
          <mesh position={[0, 0.2, 0.1]}>
            <boxGeometry args={[0.13, 0.28, 0.06]} />
            <meshStandardMaterial color="#b91c1c" roughness={0.6} transparent opacity={0.82} />
          </mesh>
          {/* Deltoids & Biceps */}
          {[-1, 1].map((side) => (
            <group key={`arm-musc-${side}`}>
              <mesh position={[side * 0.27, 0.56, 0.02]}>
                <sphereGeometry args={[0.055, 12, 12]} />
                <meshStandardMaterial color="#ef4444" transparent opacity={0.82} />
              </mesh>
              <mesh position={[side * 0.34, 0.37, 0.03]} rotation={[0, 0, side * -0.18]}>
                <capsuleGeometry args={[0.038, 0.18, 8, 12]} />
                <meshStandardMaterial color="#dc2626" transparent opacity={0.82} />
              </mesh>
              {/* Quadriceps & Calves */}
              <mesh position={[side * 0.135, -0.4, 0.03]}>
                <capsuleGeometry args={[0.055, 0.26, 8, 12]} />
                <meshStandardMaterial color="#dc2626" transparent opacity={0.82} />
              </mesh>
              <mesh position={[side * 0.14, -0.78, -0.03]}>
                <capsuleGeometry args={[0.04, 0.2, 8, 12]} />
                <meshStandardMaterial color="#b91c1c" transparent opacity={0.82} />
              </mesh>
            </group>
          ))}
        </group>
      )}

      {/* 3. Circulatory System */}
      {show('circulatory') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('circulatory');
          }}
        >
          <mesh ref={heartRef} position={[0.03, 0.45, 0.07]}>
            <sphereGeometry args={[0.062, 16, 16]} />
            <meshStandardMaterial color="#ef4444" emissive="#7f1d1d" emissiveIntensity={0.35} />
          </mesh>
          {/* Aorta & Vena Cava */}
          <mesh position={[0.01, 0.3, 0.04]}>
            <cylinderGeometry args={[0.014, 0.014, 0.68, 10]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>
          <mesh position={[-0.03, 0.3, 0.03]}>
            <cylinderGeometry args={[0.013, 0.013, 0.65, 10]} />
            <meshStandardMaterial color="#3b82f6" />
          </mesh>
        </group>
      )}

      {/* 4. Respiratory System */}
      {show('respiratory') && (
        <group
          ref={lungsRef}
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('respiratory');
          }}
        >
          <mesh position={[0, 0.66, 0.05]}>
            <cylinderGeometry args={[0.018, 0.018, 0.22, 12]} />
            <meshStandardMaterial color="#cbd5e1" />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={`lung-${side}`} position={[side * 0.1, 0.47, 0.05]} scale={[0.85, 1.3, 0.7]}>
              <sphereGeometry args={[0.085, 16, 16]} />
              <meshStandardMaterial color="#f472b6" transparent opacity={0.88} roughness={0.45} />
            </mesh>
          ))}
          <mesh position={[0, 0.31, 0.05]} scale={[1.4, 0.35, 0.8]}>
            <sphereGeometry args={[0.11, 16, 12]} />
            <meshStandardMaterial color="#fb7185" />
          </mesh>
        </group>
      )}

      {/* 5. Digestive System */}
      {show('digestive') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('digestive');
          }}
        >
          <mesh position={[0, 0.52, 0.02]}>
            <cylinderGeometry args={[0.012, 0.012, 0.45, 10]} />
            <meshStandardMaterial color="#f59e0b" />
          </mesh>
          {/* Liver */}
          <mesh position={[-0.09, 0.24, 0.07]} scale={[1.2, 0.75, 0.75]}>
            <sphereGeometry args={[0.07, 14, 14]} />
            <meshStandardMaterial color="#9a3412" />
          </mesh>
          {/* Stomach */}
          <mesh position={[0.08, 0.2, 0.07]} scale={[0.9, 1.15, 0.7]}>
            <sphereGeometry args={[0.055, 14, 14]} />
            <meshStandardMaterial color="#fb923c" />
          </mesh>
          {/* Intestines */}
          <mesh position={[0, 0.04, 0.07]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.085, 0.028, 10, 20]} />
            <meshStandardMaterial color="#f59e0b" />
          </mesh>
          <mesh position={[0, 0.04, 0.07]}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshStandardMaterial color="#fbbf24" />
          </mesh>
        </group>
      )}

      {/* 6. Nervous System */}
      {show('nervous') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('nervous');
          }}
        >
          <mesh position={[0, 0.96, 0.01]} scale={[1, 0.9, 1.1]}>
            <sphereGeometry args={[0.095, 18, 18]} />
            <meshStandardMaterial color="#fde047" emissive="#ca8a04" emissiveIntensity={0.25} />
          </mesh>
          {/* Eyes */}
          {[-1, 1].map((side) => (
            <mesh key={`eye-${side}`} position={[side * 0.042, 0.94, 0.11]}>
              <sphereGeometry args={[0.018, 12, 12]} />
              <meshStandardMaterial color="#38bdf8" />
            </mesh>
          ))}
          {/* Spinal Cord */}
          <mesh position={[0, 0.45, -0.07]}>
            <cylinderGeometry args={[0.014, 0.012, 0.85, 10]} />
            <meshStandardMaterial color="#eab308" emissive="#ca8a04" emissiveIntensity={0.3} />
          </mesh>
        </group>
      )}

      {/* 7. Excretory System */}
      {show('excretory') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('excretory');
          }}
        >
          {[-1, 1].map((side) => (
            <group key={`kidney-${side}`}>
              <mesh position={[side * 0.09, 0.18 + (side > 0 ? 0.02 : 0), -0.02]} scale={[0.7, 1.1, 0.55]}>
                <sphereGeometry args={[0.042, 14, 14]} />
                <meshStandardMaterial color="#06b6d4" />
              </mesh>
              <mesh position={[side * 0.055, 0.05, 0.02]} rotation={[0, 0, side * 0.2]}>
                <cylinderGeometry args={[0.007, 0.007, 0.24, 8]} />
                <meshStandardMaterial color="#67e8f9" />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -0.08, 0.06]}>
            <sphereGeometry args={[0.045, 14, 14]} />
            <meshStandardMaterial color="#22d3ee" />
          </mesh>
        </group>
      )}

      {/* 8. Endocrine System */}
      {show('endocrine') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('endocrine');
          }}
        >
          {/* Pituitary */}
          <mesh position={[0, 0.9, 0.04]}>
            <sphereGeometry args={[0.02, 12, 12]} />
            <meshStandardMaterial color="#c084fc" emissive="#9333ea" emissiveIntensity={0.4} />
          </mesh>
          {/* Thyroid */}
          <mesh position={[0, 0.72, 0.06]} scale={[1.4, 0.7, 0.6]}>
            <sphereGeometry args={[0.03, 12, 12]} />
            <meshStandardMaterial color="#a855f7" />
          </mesh>
          {/* Pancreas */}
          <mesh position={[0.04, 0.16, 0.06]} rotation={[0, 0, 0.2]} scale={[1.6, 0.5, 0.5]}>
            <sphereGeometry args={[0.035, 12, 12]} />
            <meshStandardMaterial color="#d8b4fe" />
          </mesh>
        </group>
      )}

      {/* 9. Lymphatic & Immune System */}
      {show('lymphatic') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('lymphatic');
          }}
        >
          {/* Thymus */}
          <mesh position={[0, 0.56, 0.07]}>
            <sphereGeometry args={[0.032, 12, 12]} />
            <meshStandardMaterial color="#10b981" />
          </mesh>
          {/* Spleen */}
          <mesh position={[0.14, 0.22, 0.02]}>
            <sphereGeometry args={[0.042, 12, 12]} />
            <meshStandardMaterial color="#059669" />
          </mesh>
          {/* Lymph Nodes */}
          {[
            [-0.07, 0.74, 0.05],
            [0.07, 0.74, 0.05],
            [-0.1, -0.14, 0.07],
            [0.1, -0.14, 0.07],
          ].map((pos, idx) => (
            <mesh key={`node-${idx}`} position={pos as [number, number, number]}>
              <sphereGeometry args={[0.018, 10, 10]} />
              <meshStandardMaterial color="#34d399" emissive="#059669" emissiveIntensity={0.35} />
            </mesh>
          ))}
        </group>
      )}

      {/* 11. Reproductive System */}
      {show('reproductive') && (
        <group
          onClick={(e) => {
            e.stopPropagation();
            onSelectSystem('reproductive');
          }}
        >
          <mesh position={[0, -0.06, 0.05]}>
            <sphereGeometry args={[0.04, 14, 14]} />
            <meshStandardMaterial color="#ec4899" />
          </mesh>
          {[-1, 1].map((side) => (
            <mesh key={`gonad-${side}`} position={[side * 0.075, -0.06, 0.04]}>
              <sphereGeometry args={[0.02, 10, 10]} />
              <meshStandardMaterial color="#f472b6" />
            </mesh>
          ))}
          <mesh position={[0, -0.17, 0.06]}>
            <sphereGeometry args={[0.024, 10, 10]} />
            <meshStandardMaterial color="#f472b6" />
          </mesh>
        </group>
      )}

      {/* Interactive 3D Hotspots for Active System */}
      {hotspots.map((hotspot) => {
        const isSelected = hotspot.id === selectedHotspotId;
        const pinColor = quizMode ? '#f59e0b' : isSelected ? '#22d3ee' : '#ffffff';
        return (
          <group
            key={hotspot.id}
            position={hotspot.fullBodyPosition}
            onClick={(e) => {
              e.stopPropagation();
              onSelectHotspot(hotspot);
            }}
          >
            <mesh>
              <sphereGeometry args={[isSelected ? 0.032 : 0.024, 16, 16]} />
              <meshStandardMaterial
                color={pinColor}
                emissive={isSelected ? '#06b6d4' : quizMode ? '#d97706' : '#0284c7'}
                emissiveIntensity={0.9}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.048, 12, 12]} />
              <meshBasicMaterial color={pinColor} transparent opacity={0.22} />
            </mesh>
          </group>
        );
      })}

      {/* Ground pedestal ring */}
      <mesh position={[0, -1.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.38, 0.44, 48]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -1.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.38, 48]} />
        <meshBasicMaterial color="#0f172a" transparent opacity={0.5} />
      </mesh>
      <pointLight position={[0, 1.5, 1.5]} intensity={0.8} color="#e0f2fe" />
      <pointLight position={[0, -0.5, -1.2]} intensity={0.4} color="#38bdf8" />
      <group name={`active-marker-${activeSystemId}`} />
    </group>
  );
}
