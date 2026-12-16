import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import type { AnatomyHotspot, SystemId } from '../../types/anatomy';

interface OrganSystemModelsProps {
  systemId: SystemId;
  cutawayProgress: number;
  animationPlaying: boolean;
  hotspots: AnatomyHotspot[];
  selectedHotspotId: string | null;
  quizMode: boolean;
  customGlbUrl?: string | null;
  pickerMode?: boolean;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  onPickCoordinate?: (coord: [number, number, number]) => void;
}

export function OrganSystemModels({
  systemId,
  cutawayProgress,
  animationPlaying,
  hotspots,
  selectedHotspotId,
  quizMode,
  customGlbUrl,
  pickerMode = false,
  onSelectHotspot,
  onPickCoordinate,
}: OrganSystemModelsProps) {
  const { gl } = useThree();
  const groupRef = useRef<THREE.Group>(null);
  const animatedRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Group>(null);
  const [loadedGltf, setLoadedGltf] = useState<THREE.Group | null>(null);

  // Enable local clipping on the WebGLRenderer for the Cutaway slider
  useEffect(() => {
    gl.localClippingEnabled = true;
  }, [gl]);

  const clippingPlanes = useMemo(() => {
    if (cutawayProgress <= 0.01) return [];
    // Slice from front (+Z = 0.6) to back (-Z = -0.3)
    const constant = 0.55 - cutawayProgress * 0.9;
    return [new THREE.Plane(new THREE.Vector3(0, 0, -1), constant)];
  }, [cutawayProgress]);

  // Optional custom .glb loader with Draco support
  useEffect(() => {
    if (!customGlbUrl) {
      setLoadedGltf(null);
      return;
    }
    let cancelled = false;
    const loader = new GLTFLoader();
    const draco = new DRACOLoader();
    draco.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    loader.setDRACOLoader(draco);

    loader.load(
      customGlbUrl,
      (gltf) => {
        if (cancelled) return;
        const scene = gltf.scene;
        const box = new THREE.Box3().setFromObject(scene);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);
        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 1.4 / maxDim;
        scene.scale.setScalar(scale);
        scene.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
        setLoadedGltf(scene);
      },
      undefined,
      () => {
        if (!cancelled) setLoadedGltf(null);
      }
    );

    return () => {
      cancelled = true;
      draco.dispose();
    };
  }, [customGlbUrl]);

  // Apply clipping planes to loaded GLTF materials if present
  useEffect(() => {
    if (!loadedGltf) return;
    loadedGltf.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
        mats.forEach((m) => {
          if (m) {
            m.clippingPlanes = clippingPlanes;
            m.clipShadows = true;
            m.side = THREE.DoubleSide;
          }
        });
      }
    });
  }, [loadedGltf, clippingPlanes]);

  useFrame(({ clock }) => {
    if (!animationPlaying) return;
    const t = clock.getElapsedTime();

    if (animatedRef.current) {
      if (systemId === 'circulatory') {
        const beat = 1 + Math.pow(Math.max(0, Math.sin(t * 4.5)), 4) * 0.09;
        animatedRef.current.scale.setScalar(beat);
      } else if (systemId === 'respiratory') {
        const breath = 1 + Math.sin(t * 1.6) * 0.065;
        animatedRef.current.scale.set(breath, 1 + Math.sin(t * 1.6) * 0.04, breath);
      } else if (systemId === 'digestive') {
        animatedRef.current.position.y = Math.sin(t * 2.2) * 0.015;
      } else if (systemId === 'nervous') {
        animatedRef.current.rotation.y = Math.sin(t * 0.6) * 0.04;
      }
    }

    if (particlesRef.current) {
      particlesRef.current.children.forEach((child, idx) => {
        const phase = (t * 0.65 + idx * 0.17) % 1;
        if (systemId === 'circulatory') {
          const angle = phase * Math.PI * 2;
          child.position.set(
            Math.sin(angle) * 0.24,
            0.15 + Math.cos(angle) * 0.34,
            0.18 + Math.sin(angle * 2) * 0.06
          );
        } else if (systemId === 'nervous') {
          child.position.set(
            Math.sin(idx * 1.4) * 0.08,
            0.35 - phase * 0.85,
            -0.02 + Math.cos(phase * 6) * 0.03
          );
        } else if (systemId === 'excretory') {
          child.position.set(
            (idx % 2 === 0 ? -1 : 1) * (0.22 - phase * 0.18),
            0.25 - phase * 0.58,
            0.08
          );
        }
      });
    }
  });

  const handleSurfaceClick = (e: ThreeEvent<MouseEvent>) => {
    if (!pickerMode || !onPickCoordinate) return;
    e.stopPropagation();
    const p = e.point;
    onPickCoordinate([
      Number(p.x.toFixed(2)),
      Number(p.y.toFixed(2)),
      Number(p.z.toFixed(2)),
    ]);
  };

  const matProps = (color: string, extra?: Partial<THREE.MeshStandardMaterialParameters>) => ({
    color,
    roughness: 0.45,
    metalness: 0.08,
    clippingPlanes,
    side: THREE.DoubleSide,
    ...extra,
  });

  return (
    <group ref={groupRef} onClick={handleSurfaceClick}>
      {loadedGltf ? (
        <primitive object={loadedGltf} />
      ) : (
        <group ref={animatedRef}>
          {systemId === 'skeletal' && (
            <group>
              {/* Cranium */}
              <mesh position={[0, 0.72, 0]}>
                <sphereGeometry args={[0.2, 24, 24]} />
                <meshStandardMaterial {...matProps('#f1f5f9')} />
              </mesh>
              <mesh position={[0, 0.56, 0.08]}>
                <boxGeometry args={[0.16, 0.14, 0.14]} />
                <meshStandardMaterial {...matProps('#e2e8f0')} />
              </mesh>
              {/* Spine */}
              {Array.from({ length: 11 }).map((_, i) => (
                <mesh key={`v-${i}`} position={[0, 0.42 - i * 0.06, -0.1]}>
                  <cylinderGeometry args={[0.045, 0.05, 0.04, 12]} />
                  <meshStandardMaterial {...matProps('#cbd5e1')} />
                </mesh>
              ))}
              {/* Ribcage */}
              {[0.42, 0.34, 0.26, 0.18, 0.1].map((y, idx) => (
                <mesh key={`r-${idx}`} position={[0, y, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.22 - idx * 0.012, 0.018, 10, 28]} />
                  <meshStandardMaterial {...matProps('#f8fafc')} />
                </mesh>
              ))}
              {/* Sternum */}
              <mesh position={[0, 0.28, 0.22]}>
                <boxGeometry args={[0.05, 0.34, 0.03]} />
                <meshStandardMaterial {...matProps('#e2e8f0')} />
              </mesh>
              {/* Pelvis */}
              <mesh position={[0, -0.14, 0.02]} rotation={[0.25, 0, 0]}>
                <torusGeometry args={[0.2, 0.048, 12, 24]} />
                <meshStandardMaterial {...matProps('#e2e8f0')} />
              </mesh>
              {/* Femurs */}
              {[-1, 1].map((side) => (
                <mesh key={`fem-${side}`} position={[side * 0.22, -0.52, 0]}>
                  <cylinderGeometry args={[0.038, 0.032, 0.62, 12]} />
                  <meshStandardMaterial {...matProps('#f8fafc')} />
                </mesh>
              ))}
              {/* Humeri */}
              {[-1, 1].map((side) => (
                <mesh key={`hum-${side}`} position={[side * 0.4, 0.25, 0]} rotation={[0, 0, side * -0.15]}>
                  <cylinderGeometry args={[0.028, 0.024, 0.46, 12]} />
                  <meshStandardMaterial {...matProps('#f8fafc')} />
                </mesh>
              ))}
            </group>
          )}

          {systemId === 'muscular' && (
            <group>
              {/* Pectorals */}
              {[-1, 1].map((side) => (
                <mesh key={`pect-${side}`} position={[side * 0.17, 0.36, 0.14]} scale={[1.1, 0.9, 0.65]}>
                  <sphereGeometry args={[0.14, 20, 20]} />
                  <meshStandardMaterial {...matProps('#dc2626')} />
                </mesh>
              ))}
              {/* Rectus Abdominis 6-pack segments */}
              {[-0.07, 0.07].map((x, xi) =>
                [0.16, 0.05, -0.06].map((y, yi) => (
                  <mesh key={`ab-${xi}-${yi}`} position={[x, y, 0.16]} scale={[0.9, 0.75, 0.55]}>
                    <sphereGeometry args={[0.065, 14, 14]} />
                    <meshStandardMaterial {...matProps('#b91c1c')} />
                  </mesh>
                ))
              )}
              {/* Deltoids & Biceps */}
              {[-1, 1].map((side) => (
                <group key={`arm-m-${side}`}>
                  <mesh position={[side * 0.4, 0.44, 0.04]}>
                    <sphereGeometry args={[0.11, 16, 16]} />
                    <meshStandardMaterial {...matProps('#ef4444')} />
                  </mesh>
                  <mesh position={[side * 0.42, 0.2, 0.06]} rotation={[0, 0, side * -0.1]}>
                    <capsuleGeometry args={[0.065, 0.26, 10, 16]} />
                    <meshStandardMaterial {...matProps('#dc2626')} />
                  </mesh>
                  {/* Quadriceps */}
                  <mesh position={[side * 0.2, -0.45, 0.06]}>
                    <capsuleGeometry args={[0.095, 0.42, 10, 16]} />
                    <meshStandardMaterial {...matProps('#dc2626')} />
                  </mesh>
                  {/* Gastrocnemius */}
                  <mesh position={[side * 0.2, -0.78, -0.06]}>
                    <capsuleGeometry args={[0.065, 0.24, 10, 16]} />
                    <meshStandardMaterial {...matProps('#b91c1c')} />
                  </mesh>
                </group>
              ))}
            </group>
          )}

          {systemId === 'circulatory' && (
            <group>
              {/* Right & Left Heart Chambers */}
              <mesh position={[-0.14, 0.02, 0.06]} scale={[0.95, 1.15, 0.9]}>
                <sphereGeometry args={[0.2, 24, 24]} />
                <meshStandardMaterial {...matProps('#991b1b')} />
              </mesh>
              <mesh position={[0.12, -0.06, 0.08]} scale={[1.05, 1.35, 0.95]} rotation={[0, 0, 0.25]}>
                <sphereGeometry args={[0.22, 24, 24]} />
                <meshStandardMaterial {...matProps('#dc2626')} />
              </mesh>
              {/* Aortic Arch */}
              <mesh position={[0.02, 0.34, 0.02]} rotation={[0, 0, Math.PI * 0.1]}>
                <torusGeometry args={[0.16, 0.055, 16, 28, Math.PI * 1.1]} />
                <meshStandardMaterial {...matProps('#ef4444')} />
              </mesh>
              {/* Superior Vena Cava */}
              <mesh position={[-0.18, 0.32, 0]}>
                <cylinderGeometry args={[0.05, 0.055, 0.36, 16]} />
                <meshStandardMaterial {...matProps('#2563eb')} />
              </mesh>
              {/* Pulmonary Trunk */}
              <mesh position={[0.08, 0.22, 0.14]} rotation={[0.4, 0, -0.35]}>
                <cylinderGeometry args={[0.045, 0.048, 0.28, 16]} />
                <meshStandardMaterial {...matProps('#3b82f6')} />
              </mesh>
              {/* Coronary Artery */}
              <mesh position={[0.04, 0.02, 0.24]} rotation={[0, 0, -0.4]}>
                <torusGeometry args={[0.12, 0.014, 10, 24, Math.PI * 0.8]} />
                <meshStandardMaterial {...matProps('#f87171', { emissive: '#dc2626', emissiveIntensity: 0.3 })} />
              </mesh>
            </group>
          )}

          {systemId === 'respiratory' && (
            <group>
              {/* Trachea + Rings */}
              <mesh position={[0, 0.54, 0]}>
                <cylinderGeometry args={[0.065, 0.065, 0.44, 18]} />
                <meshStandardMaterial {...matProps('#cbd5e1')} />
              </mesh>
              {[0.68, 0.6, 0.52, 0.44].map((y, idx) => (
                <mesh key={`ring-${idx}`} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.072, 0.012, 8, 20]} />
                  <meshStandardMaterial {...matProps('#f1f5f9')} />
                </mesh>
              ))}
              {/* Bronchi */}
              {[-1, 1].map((side) => (
                <mesh key={`br-${side}`} position={[side * 0.11, 0.28, 0]} rotation={[0, 0, side * 0.7]}>
                  <cylinderGeometry args={[0.042, 0.036, 0.24, 14]} />
                  <meshStandardMaterial {...matProps('#e2e8f0')} />
                </mesh>
              ))}
              {/* Right Lung (3 lobes) & Left Lung (2 lobes) */}
              <mesh position={[-0.26, 0.08, 0.02]} scale={[0.9, 1.45, 0.75]}>
                <sphereGeometry args={[0.24, 24, 24]} />
                <meshStandardMaterial {...matProps('#f472b6', { transparent: true, opacity: 0.9 })} />
              </mesh>
              <mesh position={[0.26, 0.09, 0.02]} scale={[0.82, 1.4, 0.75]}>
                <sphereGeometry args={[0.23, 24, 24]} />
                <meshStandardMaterial {...matProps('#fb7185', { transparent: true, opacity: 0.9 })} />
              </mesh>
              {/* Diaphragm */}
              <mesh position={[0, -0.26, 0.02]} scale={[1.65, 0.42, 0.95]}>
                <sphereGeometry args={[0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
                <meshStandardMaterial {...matProps('#e11d48')} />
              </mesh>
            </group>
          )}

          {systemId === 'digestive' && (
            <group>
              {/* Esophagus */}
              <mesh position={[0, 0.55, -0.02]}>
                <cylinderGeometry args={[0.045, 0.045, 0.45, 16]} />
                <meshStandardMaterial {...matProps('#fb923c')} />
              </mesh>
              {/* Liver */}
              <mesh position={[-0.24, 0.22, 0.06]} scale={[1.3, 0.8, 0.75]} rotation={[0, 0, 0.2]}>
                <sphereGeometry args={[0.18, 22, 22]} />
                <meshStandardMaterial {...matProps('#9a3412')} />
              </mesh>
              {/* Stomach */}
              <mesh position={[0.22, 0.16, 0.06]} scale={[0.95, 1.25, 0.75]} rotation={[0, 0, -0.3]}>
                <sphereGeometry args={[0.15, 22, 22]} />
                <meshStandardMaterial {...matProps('#f59e0b')} />
              </mesh>
              {/* Large Intestine Frame */}
              <mesh position={[0, -0.18, 0.06]} rotation={[0.1, 0, 0]}>
                <torusGeometry args={[0.26, 0.068, 14, 28]} />
                <meshStandardMaterial {...matProps('#d97706')} />
              </mesh>
              {/* Small Intestine Coils */}
              <mesh position={[0, -0.16, 0.08]}>
                <torusKnotGeometry args={[0.12, 0.036, 64, 10, 2, 3]} />
                <meshStandardMaterial {...matProps('#fbbf24')} />
              </mesh>
            </group>
          )}

          {systemId === 'nervous' && (
            <group>
              {/* Brain Hemispheres (Cerebrum) */}
              {[-1, 1].map((side) => (
                <mesh key={`hemi-${side}`} position={[side * 0.11, 0.42, 0.04]} scale={[0.95, 1.05, 1.25]}>
                  <sphereGeometry args={[0.2, 24, 24]} />
                  <meshStandardMaterial {...matProps('#facc15')} />
                </mesh>
              ))}
              {/* Cerebellum */}
              <mesh position={[0, 0.14, -0.16]} scale={[1.25, 0.75, 0.8]}>
                <sphereGeometry args={[0.14, 20, 20]} />
                <meshStandardMaterial {...matProps('#eab308')} />
              </mesh>
              {/* Spinal Cord */}
              <mesh position={[0, -0.28, -0.06]}>
                <cylinderGeometry args={[0.045, 0.035, 0.65, 16]} />
                <meshStandardMaterial {...matProps('#fde047', { emissive: '#ca8a04', emissiveIntensity: 0.25 })} />
              </mesh>
              {/* Human Eye (Detailed) */}
              <group position={[0.24, 0.34, 0.28]}>
                <mesh>
                  <sphereGeometry args={[0.095, 20, 20]} />
                  <meshStandardMaterial {...matProps('#f8fafc')} />
                </mesh>
                <mesh position={[0, 0, 0.085]}>
                  <sphereGeometry args={[0.045, 16, 16]} />
                  <meshStandardMaterial {...matProps('#0284c7')} />
                </mesh>
                <mesh position={[0, 0, 0.095]}>
                  <sphereGeometry args={[0.022, 12, 12]} />
                  <meshStandardMaterial {...matProps('#0f172a')} />
                </mesh>
              </group>
              {/* Human Ear (Outer + Cochlea Spiral) */}
              <group position={[-0.35, 0.28, 0.02]}>
                <mesh rotation={[0, -0.4, 0]}>
                  <torusGeometry args={[0.075, 0.026, 12, 20, Math.PI * 1.4]} />
                  <meshStandardMaterial {...matProps('#fdba74')} />
                </mesh>
                <mesh position={[0.06, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <torusGeometry args={[0.038, 0.014, 10, 18]} />
                  <meshStandardMaterial {...matProps('#38bdf8')} />
                </mesh>
              </group>
            </group>
          )}

          {systemId === 'excretory' && (
            <group>
              {/* Kidneys */}
              <mesh position={[-0.25, 0.26, 0]} scale={[0.75, 1.25, 0.6]}>
                <sphereGeometry args={[0.16, 20, 20]} />
                <meshStandardMaterial {...matProps('#0891b2')} />
              </mesh>
              <mesh position={[0.25, 0.32, 0]} scale={[0.75, 1.25, 0.6]}>
                <sphereGeometry args={[0.16, 20, 20]} />
                <meshStandardMaterial {...matProps('#06b6d4')} />
              </mesh>
              {/* Central Renal Vessels */}
              <mesh position={[-0.03, 0.16, -0.02]}>
                <cylinderGeometry args={[0.04, 0.04, 0.6, 14]} />
                <meshStandardMaterial {...matProps('#ef4444')} />
              </mesh>
              <mesh position={[0.04, 0.16, -0.02]}>
                <cylinderGeometry args={[0.04, 0.04, 0.6, 14]} />
                <meshStandardMaterial {...matProps('#3b82f6')} />
              </mesh>
              {/* Ureters */}
              {[-1, 1].map((side) => (
                <mesh key={`ur-${side}`} position={[side * 0.14, -0.04, 0.04]} rotation={[0, 0, side * 0.24]}>
                  <cylinderGeometry args={[0.018, 0.018, 0.56, 10]} />
                  <meshStandardMaterial {...matProps('#67e8f9')} />
                </mesh>
              ))}
              {/* Urinary Bladder */}
              <mesh position={[0, -0.34, 0.08]} scale={[1.15, 0.95, 0.9]}>
                <sphereGeometry args={[0.15, 22, 22]} />
                <meshStandardMaterial {...matProps('#22d3ee')} />
              </mesh>
            </group>
          )}

          {systemId === 'endocrine' && (
            <group>
              {/* Translucent Head/Torso Reference */}
              <mesh position={[0, 0.62, 0]}>
                <sphereGeometry args={[0.22, 20, 20]} />
                <meshStandardMaterial {...matProps('#334155', { transparent: true, opacity: 0.25 })} />
              </mesh>
              {/* Pituitary & Pineal */}
              <mesh position={[0, 0.62, 0.05]}>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial {...matProps('#c084fc', { emissive: '#9333ea', emissiveIntensity: 0.4 })} />
              </mesh>
              <mesh position={[0, 0.72, -0.06]}>
                <sphereGeometry args={[0.035, 14, 14]} />
                <meshStandardMaterial {...matProps('#e879f9')} />
              </mesh>
              {/* Butterfly Thyroid */}
              {[-1, 1].map((side) => (
                <mesh key={`thy-${side}`} position={[side * 0.07, 0.34, 0.08]} scale={[0.9, 1.3, 0.6]}>
                  <sphereGeometry args={[0.065, 16, 16]} />
                  <meshStandardMaterial {...matProps('#a855f7')} />
                </mesh>
              ))}
              {/* Adrenals */}
              {[-1, 1].map((side) => (
                <mesh key={`adr-${side}`} position={[side * 0.22, 0.02, 0.04]}>
                  <coneGeometry args={[0.075, 0.12, 12]} />
                  <meshStandardMaterial {...matProps('#d8b4fe')} />
                </mesh>
              ))}
              {/* Pancreas */}
              <mesh position={[0.1, -0.06, 0.1]} rotation={[0, 0, 0.22]} scale={[2.2, 0.65, 0.65]}>
                <sphereGeometry args={[0.09, 18, 18]} />
                <meshStandardMaterial {...matProps('#9333ea')} />
              </mesh>
            </group>
          )}

          {systemId === 'lymphatic' && (
            <group>
              {/* Central Lymphatic Vessel */}
              <mesh position={[0, 0.16, 0]}>
                <cylinderGeometry args={[0.022, 0.022, 0.95, 12]} />
                <meshStandardMaterial {...matProps('#34d399')} />
              </mesh>
              {/* Tonsils */}
              {[-1, 1].map((side) => (
                <mesh key={`ton-${side}`} position={[side * 0.07, 0.64, 0.06]}>
                  <sphereGeometry args={[0.045, 14, 14]} />
                  <meshStandardMaterial {...matProps('#10b981')} />
                </mesh>
              ))}
              {/* Cervical Nodes */}
              {[-1, 1].map((side) => (
                <mesh key={`cerv-${side}`} position={[side * 0.14, 0.52, 0.04]}>
                  <sphereGeometry args={[0.055, 14, 14]} />
                  <meshStandardMaterial {...matProps('#6ee7b7')} />
                </mesh>
              ))}
              {/* Thymus */}
              <mesh position={[0, 0.34, 0.08]} scale={[1.2, 1, 0.6]}>
                <sphereGeometry args={[0.11, 18, 18]} />
                <meshStandardMaterial {...matProps('#059669')} />
              </mesh>
              {/* Spleen */}
              <mesh position={[0.28, 0.14, 0.04]} scale={[0.85, 1.25, 0.7]}>
                <sphereGeometry args={[0.13, 18, 18]} />
                <meshStandardMaterial {...matProps('#10b981')} />
              </mesh>
              {/* Inguinal Nodes */}
              {[-1, 1].map((side) => (
                <mesh key={`ing-${side}`} position={[side * 0.2, -0.26, 0.06]}>
                  <sphereGeometry args={[0.06, 14, 14]} />
                  <meshStandardMaterial {...matProps('#34d399')} />
                </mesh>
              ))}
            </group>
          )}

          {systemId === 'integumentary' && (
            <group>
              {/* 3D Skin Cross-Section Block */}
              {/* Epidermis */}
              <mesh position={[0, 0.34, 0]}>
                <boxGeometry args={[0.75, 0.1, 0.48]} />
                <meshStandardMaterial {...matProps('#fdba74')} />
              </mesh>
              {/* Dermis */}
              <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.75, 0.38, 0.48]} />
                <meshStandardMaterial {...matProps('#fb923c')} />
              </mesh>
              {/* Hypodermis (Adipose) */}
              <mesh position={[0, -0.22, 0]}>
                <boxGeometry args={[0.75, 0.26, 0.48]} />
                <meshStandardMaterial {...matProps('#facc15')} />
              </mesh>
              {/* Hair Shaft & Follicle */}
              <mesh position={[0, 0.36, 0.04]} rotation={[0, 0, -0.15]}>
                <cylinderGeometry args={[0.025, 0.032, 0.62, 12]} />
                <meshStandardMaterial {...matProps('#451a03')} />
              </mesh>
              {/* Eccrine Sweat Gland Coil */}
              <mesh position={[-0.22, 0.08, 0.12]}>
                <torusKnotGeometry args={[0.06, 0.018, 48, 8, 2, 3]} />
                <meshStandardMaterial {...matProps('#38bdf8')} />
              </mesh>
            </group>
          )}

          {systemId === 'reproductive' && (
            <group>
              {/* Uterus */}
              <mesh position={[0, 0.12, 0.04]} scale={[1.1, 1.35, 0.75]}>
                <sphereGeometry args={[0.16, 22, 22]} />
                <meshStandardMaterial {...matProps('#ec4899')} />
              </mesh>
              {/* Fallopian Tubes & Ovaries */}
              {[-1, 1].map((side) => (
                <group key={`ov-${side}`}>
                  <mesh position={[side * 0.18, 0.24, 0.04]} rotation={[0, 0, side * -0.4]}>
                    <cylinderGeometry args={[0.024, 0.024, 0.24, 12]} />
                    <meshStandardMaterial {...matProps('#f472b6')} />
                  </mesh>
                  <mesh position={[side * 0.28, 0.14, 0.04]}>
                    <sphereGeometry args={[0.07, 16, 16]} />
                    <meshStandardMaterial {...matProps('#fbcfe8')} />
                  </mesh>
                </group>
              ))}
              {/* Testes */}
              {[-1, 1].map((side) => (
                <mesh key={`test-${side}`} position={[side * 0.09, -0.34, 0.06]} scale={[0.85, 1.2, 0.85]}>
                  <sphereGeometry args={[0.07, 16, 16]} />
                  <meshStandardMaterial {...matProps('#f472b6')} />
                </mesh>
              ))}
              {/* HPG Pituitary Node */}
              <mesh position={[0, 0.52, 0]}>
                <sphereGeometry args={[0.06, 16, 16]} />
                <meshStandardMaterial {...matProps('#c084fc', { emissive: '#9333ea', emissiveIntensity: 0.35 })} />
              </mesh>
            </group>
          )}
        </group>
      )}

      {/* Animated Physiological Flow Particles */}
      {(systemId === 'circulatory' || systemId === 'nervous' || systemId === 'excretory') && (
        <group ref={particlesRef}>
          {Array.from({ length: 6 }).map((_, idx) => (
            <mesh key={`p-${idx}`}>
              <sphereGeometry args={[0.022, 10, 10]} />
              <meshBasicMaterial
                color={
                  systemId === 'circulatory'
                    ? idx % 2 === 0
                      ? '#fca5a5'
                      : '#93c5fd'
                    : systemId === 'nervous'
                    ? '#fef08a'
                    : '#67e8f9'
                }
              />
            </mesh>
          ))}
        </group>
      )}

      {/* Clickable 3D Anatomical Hotspot Pins */}
      {hotspots.map((hotspot) => {
        const isSelected = hotspot.id === selectedHotspotId;
        const pinColor = quizMode ? '#f59e0b' : isSelected ? '#22d3ee' : '#ffffff';
        return (
          <group
            key={hotspot.id}
            position={hotspot.position}
            onClick={(e) => {
              if (pickerMode) return;
              e.stopPropagation();
              onSelectHotspot(hotspot);
            }}
          >
            <mesh>
              <sphereGeometry args={[isSelected ? 0.044 : 0.034, 16, 16]} />
              <meshStandardMaterial
                color={pinColor}
                emissive={isSelected ? '#06b6d4' : quizMode ? '#d97706' : '#0284c7'}
                emissiveIntensity={0.95}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.068, 12, 12]} />
              <meshBasicMaterial color={pinColor} transparent opacity={0.22} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}
