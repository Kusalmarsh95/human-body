import { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import '@google/model-viewer';
import {
  Camera,
  Crosshair,
  Eye,
  FolderOpen,
  Layers,
  Pause,
  Play,
  RotateCcw,
  Scissors,
  Sparkles,
  X,
} from 'lucide-react';
import type { AnatomyHotspot, AnatomySystem, SystemId, ViewerMode } from '../types/anatomy';
import type { ModelViewerElement } from '../types/model-viewer';
import { FullBodyMannequin } from './three/FullBodyMannequin';
import { OrganSystemModels } from './three/OrganSystemModels';
import {
  exportObject3DToGlbUrl,
  fetchAndCacheGlb,
  saveGlbToCache,
} from '../services/modelCache';

interface SceneExporterBridgeProps {
  exportTrigger: number;
  onExported: (url: string) => void;
}

function SceneExporterBridge({ exportTrigger, onExported }: SceneExporterBridgeProps) {
  const { scene } = useThree();
  const lastTrigger = useRef(0);

  useEffect(() => {
    if (exportTrigger === 0 || exportTrigger === lastTrigger.current) return;
    lastTrigger.current = exportTrigger;
    exportObject3DToGlbUrl(scene)
      .then(onExported)
      .catch(() => {
        // Ignore export errors if scene is empty
      });
  }, [exportTrigger, scene, onExported]);

  return null;
}

interface AnatomyARViewerProps {
  activeSystem: AnatomySystem;
  viewerMode: ViewerMode;
  visibleSystems: Set<SystemId>;
  skinOpacity: number;
  selectedHotspotId: string | null;
  quizMode: boolean;
  onChangeViewerMode: (mode: ViewerMode) => void;
  onChangeSkinOpacity: (opacity: number) => void;
  onSelectHotspot: (hotspot: AnatomyHotspot) => void;
  onSelectSystem: (systemId: SystemId) => void;
}

export function AnatomyARViewer({
  activeSystem,
  viewerMode,
  visibleSystems,
  skinOpacity,
  selectedHotspotId,
  quizMode,
  onChangeViewerMode,
  onChangeSkinOpacity,
  onSelectHotspot,
  onSelectSystem,
}: AnatomyARViewerProps) {
  const [cutawayProgress, setCutawayProgress] = useState(0);
  const [animationPlaying, setAnimationPlaying] = useState(true);
  const [customGlbUrls, setCustomGlbUrls] = useState<Partial<Record<SystemId, string>>>({});
  const [arGlbUrl, setArGlbUrl] = useState<string | null>(null);
  const [exportTrigger, setExportTrigger] = useState(0);
  const [pickerMode, setPickerMode] = useState(false);
  const [pickedCoord, setPickedCoord] = useState<[number, number, number] | null>(null);
  const [arStatus, setArStatus] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const modelViewerRef = useRef<ModelViewerElement>(null);
  const controlsRef = useRef<React.ComponentRef<typeof OrbitControls>>(null);

  // Load external Draco-compressed .glb from offline cache if system defines glbUrl
  useEffect(() => {
    if (!activeSystem.glbUrl || customGlbUrls[activeSystem.id]) return;
    let cancelled = false;
    fetchAndCacheGlb(`system_${activeSystem.id}`, activeSystem.glbUrl)
      .then((blobUrl) => {
        if (!cancelled) {
          setCustomGlbUrls((prev) => ({ ...prev, [activeSystem.id]: blobUrl }));
        }
      })
      .catch(() => {
        // Gracefully keep procedural 3D model if offline or no external URL
      });
    return () => {
      cancelled = true;
    };
  }, [activeSystem.id, activeSystem.glbUrl, customGlbUrls]);

  const handleOpenAr = useCallback(() => {
    const existingCustom = customGlbUrls[activeSystem.id];
    if (existingCustom) {
      setArGlbUrl(existingCustom);
      onChangeViewerMode('ar-preview');
      return;
    }
    setArStatus('Preparing 3D model for AR...');
    setExportTrigger((c) => c + 1);
  }, [activeSystem.id, customGlbUrls, onChangeViewerMode]);

  const handleExportedGlb = useCallback(
    (url: string) => {
      setArGlbUrl(url);
      setArStatus(null);
      onChangeViewerMode('ar-preview');
    },
    [onChangeViewerMode]
  );

  const handleLocalGlbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const buffer = await file.arrayBuffer();
      await saveGlbToCache(`custom_${activeSystem.id}`, buffer);
      const blobUrl = URL.createObjectURL(new Blob([buffer], { type: 'model/gltf-binary' }));
      setCustomGlbUrls((prev) => ({ ...prev, [activeSystem.id]: blobUrl }));
      setArGlbUrl(blobUrl);
      if (viewerMode === 'full-body') {
        onChangeViewerMode('organ-inspect');
      }
    } catch {
      setArStatus('Could not read .glb file.');
    }
  };

  const resetCamera = () => {
    controlsRef.current?.reset();
    setCutawayProgress(0);
  };

  const triggerNativeAR = () => {
    const mv = modelViewerRef.current;
    if (mv && typeof mv.activateAR === 'function') {
      mv.activateAR().catch(() => {
        setArStatus('Native AR requires an ARCore (Android) or ARKit (iOS) device.');
      });
    }
  };

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
      {/* Top-Left Mode Switcher */}
      <div className="absolute left-3 top-3 z-20 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onChangeViewerMode('full-body')}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
            viewerMode === 'full-body'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
              : 'bg-slate-900/80 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          Full Body
        </button>

        <button
          type="button"
          onClick={() => onChangeViewerMode('organ-inspect')}
          className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold backdrop-blur-md transition ${
            viewerMode === 'organ-inspect'
              ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30'
              : 'bg-slate-900/80 text-slate-200 ring-1 ring-white/10 hover:bg-slate-800'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          Inspect Organ
        </button>
      </div>

      {/* Top-Right Prominent AR Button + Utility Tools */}
      <div className="absolute right-3 top-3 z-20 flex items-center gap-1.5">
        {viewerMode !== 'ar-preview' ? (
          <button
            type="button"
            onClick={handleOpenAr}
            className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 shadow-lg shadow-emerald-500/30 transition active:scale-95"
          >
            <Camera className="h-3.5 w-3.5" />
            Place Body in AR
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onChangeViewerMode('full-body')}
            className="flex items-center gap-1.5 rounded-full bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur-md"
          >
            <X className="h-3.5 w-3.5" />
            Exit AR View
          </button>
        )}

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          title="Load custom .glb model"
          className="rounded-full bg-slate-900/80 p-2 text-slate-200 ring-1 ring-white/10 backdrop-blur-md hover:bg-slate-800"
        >
          <FolderOpen className="h-3.5 w-3.5" />
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".glb,.gltf"
          onChange={handleLocalGlbUpload}
          className="hidden"
        />
      </div>

      {/* Status Toast */}
      {arStatus && (
        <div className="absolute left-1/2 top-14 z-30 -translate-x-1/2 rounded-full bg-slate-900/95 px-3.5 py-1.5 text-xs font-medium text-cyan-300 ring-1 ring-cyan-500/40 backdrop-blur-md">
          {arStatus}
        </div>
      )}

      {/* Main 3D Canvas OR Model-Viewer AR Preview */}
      {viewerMode === 'ar-preview' && arGlbUrl ? (
        <div className="relative flex h-full w-full flex-col items-center justify-center">
          <model-viewer
            ref={modelViewerRef}
            src={arGlbUrl}
            ios-src={activeSystem.iosUsdzUrl ?? ''}
            alt={`${activeSystem.name} 3D AR Model`}
            ar
            ar-modes="scene-viewer webxr quick-look"
            camera-controls
            auto-rotate
            shadow-intensity="1"
            exposure="1.05"
          >
            <button
              slot="ar-button"
              type="button"
              onClick={triggerNativeAR}
              className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-xl shadow-emerald-500/30"
            >
              <Sparkles className="h-4 w-4" />
              Launch Camera AR
            </button>
          </model-viewer>
          <p className="pointer-events-none absolute top-14 rounded-full bg-slate-900/80 px-3 py-1 text-[11px] text-slate-300 ring-1 ring-white/10">
            Android: Scene Viewer / WebXR • iOS: AR Quick Look
          </p>
        </div>
      ) : (
        <Canvas
          camera={{ position: [0, 0.2, 2.35], fov: 44 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[2.5, 4, 3]} intensity={1.25} />
          <directionalLight position={[-2.5, -1, -2]} intensity={0.5} color="#38bdf8" />

          {viewerMode === 'full-body' ? (
            <FullBodyMannequin
              visibleSystems={visibleSystems}
              activeSystemId={activeSystem.id}
              skinOpacity={skinOpacity}
              hotspots={activeSystem.hotspots}
              selectedHotspotId={selectedHotspotId}
              quizMode={quizMode}
              onSelectHotspot={onSelectHotspot}
              onSelectSystem={onSelectSystem}
            />
          ) : (
            <OrganSystemModels
              systemId={activeSystem.id}
              cutawayProgress={cutawayProgress}
              animationPlaying={animationPlaying}
              hotspots={activeSystem.hotspots}
              selectedHotspotId={selectedHotspotId}
              quizMode={quizMode}
              customGlbUrl={customGlbUrls[activeSystem.id] ?? null}
              pickerMode={pickerMode}
              onSelectHotspot={onSelectHotspot}
              onPickCoordinate={setPickedCoord}
            />
          )}

          <SceneExporterBridge exportTrigger={exportTrigger} onExported={handleExportedGlb} />
          <OrbitControls
            ref={controlsRef}
            enablePan={false}
            minDistance={0.9}
            maxDistance={4.2}
            enableDamping
            dampingFactor={0.07}
          />
        </Canvas>
      )}

      {/* Bottom Floating Controls inside 3D Viewport */}
      {viewerMode !== 'ar-preview' && (
        <div className="pointer-events-none absolute bottom-3 left-3 right-3 z-20 flex flex-wrap items-end justify-between gap-2">
          {/* Left Slider: Skin X-Ray (Full Body) OR Cutaway Slice (Organ Inspect) */}
          <div className="pointer-events-auto flex items-center gap-2 rounded-2xl bg-slate-900/85 px-3 py-2 ring-1 ring-white/10 backdrop-blur-md">
            {viewerMode === 'full-body' ? (
              <>
                <span className="text-[11px] font-semibold text-slate-300">X-Ray</span>
                <input
                  type="range"
                  min={0}
                  max={0.65}
                  step={0.05}
                  value={skinOpacity}
                  onChange={(e) => onChangeSkinOpacity(parseFloat(e.target.value))}
                  aria-label="X-Ray Skin Transparency"
                  className="h-1.5 w-24 accent-cyan-400"
                />
              </>
            ) : (
              <>
                <Scissors className="h-3.5 w-3.5 text-cyan-400" />
                <span className="text-[11px] font-semibold text-slate-300">Cutaway</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={cutawayProgress}
                  onChange={(e) => setCutawayProgress(parseFloat(e.target.value))}
                  aria-label="Organ Cutaway Slider"
                  className="h-1.5 w-24 accent-cyan-400"
                />
              </>
            )}
          </div>

          {/* Right Quick Actions */}
          <div className="pointer-events-auto flex items-center gap-1.5">
            {viewerMode === 'organ-inspect' && (
              <>
                <button
                  type="button"
                  onClick={() => setAnimationPlaying((p) => !p)}
                  title={animationPlaying ? 'Pause animation' : 'Play animation'}
                  className="rounded-xl bg-slate-900/85 p-2 text-slate-200 ring-1 ring-white/10 backdrop-blur-md hover:bg-slate-800"
                >
                  {animationPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPickerMode((p) => !p);
                    setPickedCoord(null);
                  }}
                  title="Hotspot Coordinate Picker"
                  className={`rounded-xl p-2 ring-1 backdrop-blur-md transition ${
                    pickerMode
                      ? 'bg-amber-500 text-slate-950 ring-amber-400'
                      : 'bg-slate-900/85 text-slate-200 ring-white/10 hover:bg-slate-800'
                  }`}
                >
                  <Crosshair className="h-3.5 w-3.5" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={resetCamera}
              title="Reset 3D View"
              className="rounded-xl bg-slate-900/85 p-2 text-slate-200 ring-1 ring-white/10 backdrop-blur-md hover:bg-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Hotspot Coordinate Picker Readout */}
      {pickerMode && pickedCoord && viewerMode === 'organ-inspect' && (
        <div className="absolute bottom-14 right-3 z-20 rounded-xl bg-amber-500/95 px-3 py-1.5 text-[11px] font-mono font-bold text-slate-950 shadow-lg">
          Picked: [{pickedCoord.join(', ')}]
        </div>
      )}
    </div>
  );
}
