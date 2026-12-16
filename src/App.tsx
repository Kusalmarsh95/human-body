import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  GraduationCap,
  HelpCircle,
  Link2,
  Sparkles,
  Target,
} from 'lucide-react';
import { ANATOMY_SYSTEMS, SYSTEM_BY_ID } from './data/anatomySystems';
import type {
  AnatomyHotspot,
  GradeLevel,
  MasteryProgressMap,
  SystemId,
  ViewerMode,
} from './types/anatomy';
import { AnatomyARViewer } from './components/AnatomyARViewer';
import {
  computeSystemMasteryPercent,
  createInitialProgress,
  loadGradeLevel,
  loadProgress,
  saveGradeLevel,
  saveProgress,
} from './services/progressStorage';

type BottomTab = 'learn' | 'quiz';

export function App() {
  const [activeSystemId, setActiveSystemId] = useState<SystemId>('circulatory');
  const [viewerMode, setViewerMode] = useState<ViewerMode>('full-body');
  const [visibleSystems, setVisibleSystems] = useState<Set<SystemId>>(
    () => new Set<SystemId>(['skeletal', 'circulatory', 'respiratory'])
  );
  const [skinOpacity, setSkinOpacity] = useState<number>(0.2);
  const [gradeLevel, setGradeLevel] = useState<GradeLevel>('middle');
  const [selectedHotspotId, setSelectedHotspotId] = useState<string | null>(null);
  const [bottomTab, setBottomTab] = useState<BottomTab>('learn');
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizFeedback, setQuizFeedback] = useState<{
    type: 'correct' | 'wrong';
    message: string;
  } | null>(null);
  const [progress, setProgress] = useState<MasteryProgressMap>(() => createInitialProgress());

  useEffect(() => {
    loadProgress().then(setProgress);
    loadGradeLevel().then(setGradeLevel);
  }, []);

  const activeSystem = SYSTEM_BY_ID[activeSystemId];
  const selectedHotspot = useMemo(
    () => activeSystem.hotspots.find((h) => h.id === selectedHotspotId) ?? null,
    [activeSystem, selectedHotspotId]
  );
  const currentQuestion = activeSystem.quizQuestions[quizIndex] ?? activeSystem.quizQuestions[0];

  const activeMastery = computeSystemMasteryPercent(activeSystemId, progress);
  const overallMastery = useMemo(() => {
    const sum = ANATOMY_SYSTEMS.reduce(
      (acc, s) => acc + computeSystemMasteryPercent(s.id, progress),
      0
    );
    return Math.round(sum / ANATOMY_SYSTEMS.length);
  }, [progress]);

  const handleGradeChange = (next: GradeLevel) => {
    setGradeLevel(next);
    saveGradeLevel(next);
  };

  const handleSelectSystem = (id: SystemId) => {
    setActiveSystemId(id);
    setSelectedHotspotId(null);
    setQuizIndex(0);
    setQuizFeedback(null);
    setVisibleSystems((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const toggleSystemVisibility = (id: SystemId) => {
    setVisibleSystems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectHotspot = (hotspot: AnatomyHotspot) => {
    setSelectedHotspotId(hotspot.id);

    if (bottomTab === 'quiz' && currentQuestion) {
      const isCorrect = hotspot.id === currentQuestion.targetHotspotId;
      setProgress((prev) => {
        const cur = prev[activeSystemId];
        const nextCorrect =
          isCorrect && !cur.correctQuizIds.includes(currentQuestion.id)
            ? [...cur.correctQuizIds, currentQuestion.id]
            : cur.correctQuizIds;
        const updated: MasteryProgressMap = {
          ...prev,
          [activeSystemId]: {
            ...cur,
            attempts: cur.attempts + 1,
            correctQuizIds: nextCorrect,
          },
        };
        saveProgress(updated);
        return updated;
      });

      if (isCorrect) {
        setQuizFeedback({
          type: 'correct',
          message: `Correct! That is the ${hotspot.name}.`,
        });
      } else {
        setQuizFeedback({
          type: 'wrong',
          message: `You tapped ${hotspot.name}. Hint: ${currentQuestion.hint}`,
        });
      }
      return;
    }

    // Track explored hotspot in Learn mode
    setProgress((prev) => {
      const cur = prev[activeSystemId];
      if (cur.exploredHotspotIds.includes(hotspot.id)) return prev;
      const updated: MasteryProgressMap = {
        ...prev,
        [activeSystemId]: {
          ...cur,
          exploredHotspotIds: [...cur.exploredHotspotIds, hotspot.id],
        },
      };
      saveProgress(updated);
      return updated;
    });
  };

  const handleNextQuestion = () => {
    setQuizFeedback(null);
    setSelectedHotspotId(null);
    setQuizIndex((prev) => (prev + 1) % activeSystem.quizQuestions.length);
  };

  return (
    <div className="flex h-[100dvh] w-full flex-col bg-slate-950 text-slate-100">
      {/* Top Header */}
      <header className="safe-top safe-x flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-slate-950/95 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 shadow-md shadow-cyan-500/20">
            <Sparkles className="h-4 w-4" />
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight tracking-tight text-white">
              AnatomyAR 3D
            </h1>
            <p className="flex items-center gap-1 text-[11px] text-slate-400">
              <Award className="h-3 w-3 text-amber-400" />
              Mastery: {overallMastery}%
            </p>
          </div>
        </div>

        {/* Grade Level Toggle */}
        <div className="flex items-center rounded-full bg-slate-900 p-0.5 ring-1 ring-white/10">
          <button
            type="button"
            onClick={() => handleGradeChange('middle')}
            className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              gradeLevel === 'middle'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <GraduationCap className="h-3 w-3" />
            6–8
          </button>
          <button
            type="button"
            onClick={() => handleGradeChange('high')}
            className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
              gradeLevel === 'high'
                ? 'bg-cyan-500 text-slate-950'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            9–11
          </button>
        </div>
      </header>

      {/* 11-System Horizontal Pill Strip */}
      <nav
        aria-label="Human Body Systems"
        className="no-scrollbar safe-x flex shrink-0 items-center gap-2 overflow-x-auto border-b border-white/10 bg-slate-900/60 py-2"
      >
        {ANATOMY_SYSTEMS.map((sys) => {
          const isActive = sys.id === activeSystemId;
          const isVisible = visibleSystems.has(sys.id);
          const mastery = computeSystemMasteryPercent(sys.id, progress);

          return (
            <div
              key={sys.id}
              className={`flex shrink-0 items-center gap-1 rounded-full border pl-2.5 pr-1.5 py-1 text-xs font-medium transition ${
                isActive
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-white'
                  : 'border-white/10 bg-slate-900 text-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() => handleSelectSystem(sys.id)}
                className="flex items-center gap-1.5"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: sys.color }}
                />
                <span>{sys.shortName}</span>
                {mastery > 0 && (
                  <span className="text-[10px] text-cyan-300">{mastery}%</span>
                )}
              </button>

              {viewerMode === 'full-body' && (
                <button
                  type="button"
                  onClick={() => toggleSystemVisibility(sys.id)}
                  title={isVisible ? `Hide ${sys.name}` : `Show ${sys.name}`}
                  className="ml-0.5 rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  {isVisible ? (
                    <Eye className="h-3 w-3 text-cyan-400" />
                  ) : (
                    <EyeOff className="h-3 w-3 opacity-50" />
                  )}
                </button>
              )}
            </div>
          );
        })}
      </nav>

      {/* 3D & AR Interactive Viewport */}
      <main className="relative min-h-[240px] flex-1">
        <AnatomyARViewer
          activeSystem={activeSystem}
          viewerMode={viewerMode}
          visibleSystems={visibleSystems}
          skinOpacity={skinOpacity}
          selectedHotspotId={selectedHotspotId}
          quizMode={bottomTab === 'quiz'}
          onChangeViewerMode={setViewerMode}
          onChangeSkinOpacity={setSkinOpacity}
          onSelectHotspot={handleSelectHotspot}
          onSelectSystem={(id) => {
            handleSelectSystem(id);
            setViewerMode('organ-inspect');
          }}
        />
      </main>

      {/* Bottom Curriculum & Interactive Tap Quiz Drawer */}
      <section className="safe-bottom safe-x flex h-[40dvh] max-h-[360px] min-h-[220px] shrink-0 flex-col border-t border-white/10 bg-slate-900/95 backdrop-blur-lg">
        {/* Drawer Header + Tabs */}
        <div className="flex items-center justify-between border-b border-white/10 py-2">
          <div className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: activeSystem.color }}
            />
            <h2 className="text-sm font-bold text-white">{activeSystem.name}</h2>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-cyan-300">
              {activeMastery}% Mastery
            </span>
          </div>

          <div className="flex rounded-lg bg-slate-950 p-0.5 ring-1 ring-white/10">
            <button
              type="button"
              onClick={() => {
                setBottomTab('learn');
                setQuizFeedback(null);
              }}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                bottomTab === 'learn'
                  ? 'bg-cyan-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Learn
            </button>
            <button
              type="button"
              onClick={() => {
                setBottomTab('quiz');
                setSelectedHotspotId(null);
                setQuizFeedback(null);
              }}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition ${
                bottomTab === 'quiz'
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Target className="h-3.5 w-3.5" />
              3D Quiz
            </button>
          </div>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto py-2.5 pr-1">
          {bottomTab === 'learn' ? (
            <div className="space-y-3">
              {/* Clickable Hotspot Chips */}
              <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
                {activeSystem.hotspots.map((spot) => {
                  const isSelected = spot.id === selectedHotspotId;
                  const isExplored = progress[activeSystemId]?.exploredHotspotIds.includes(
                    spot.id
                  );
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => handleSelectHotspot(spot)}
                      className={`flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        isSelected
                          ? 'bg-cyan-500 text-slate-950'
                          : 'bg-slate-800 text-slate-200 ring-1 ring-white/10 hover:bg-slate-700'
                      }`}
                    >
                      {isExplored && !isSelected && (
                        <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                      )}
                      {spot.name}
                    </button>
                  );
                })}
              </div>

              {selectedHotspot ? (
                <div className="rounded-xl bg-slate-950/80 p-3 ring-1 ring-cyan-500/30">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-cyan-300">
                      {selectedHotspot.name}
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSelectedHotspotId(null)}
                      className="text-[11px] text-slate-400 hover:text-white"
                    >
                      Overview
                    </button>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-200">
                    {selectedHotspot.function[gradeLevel]}
                  </p>

                  {/* How It Works With Other Systems */}
                  <div className="mt-2.5 border-t border-white/10 pt-2">
                    <p className="flex items-center gap-1 text-[11px] font-semibold text-emerald-300">
                      <Link2 className="h-3 w-3" />
                      How It Works With Other Systems
                    </p>
                    <div className="mt-1.5 space-y-1.5">
                      {selectedHotspot.interactsWith.map((link) => (
                        <div
                          key={link.systemId}
                          className="rounded-lg bg-slate-900/90 p-2 text-[11px] text-slate-300"
                        >
                          <button
                            type="button"
                            onClick={() => handleSelectSystem(link.systemId)}
                            className="font-bold text-cyan-400 hover:underline"
                          >
                            {link.systemName}:
                          </button>{' '}
                          {link.note}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-2.5">
                  <p className="text-xs leading-relaxed text-slate-200">
                    {activeSystem.summary[gradeLevel]}
                  </p>
                  <div className="rounded-xl bg-slate-950/70 p-2.5 ring-1 ring-white/10">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      {gradeLevel === 'middle'
                        ? 'Middle School Key Facts (Grades 6–8)'
                        : 'High School Exam Notes (Grades 9–11)'}
                    </p>
                    <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs text-slate-300">
                      {activeSystem.keyFacts[gradeLevel].map((fact, idx) => (
                        <li key={idx}>{fact}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* 3D Tap Quiz Mode */
            <div className="space-y-3">
              <div className="rounded-xl bg-slate-950/80 p-3 ring-1 ring-amber-500/30">
                <div className="flex items-center justify-between text-[11px] text-amber-300">
                  <span className="font-bold uppercase tracking-wider">
                    Question {quizIndex + 1} of {activeSystem.quizQuestions.length}
                  </span>
                  <span>Tap a glowing pin on the 3D model!</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {currentQuestion.prompt[gradeLevel]}
                </p>

                {quizFeedback && (
                  <div
                    className={`mt-2.5 rounded-lg p-2 text-xs font-medium ${
                      quizFeedback.type === 'correct'
                        ? 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40'
                        : 'bg-rose-500/20 text-rose-200 ring-1 ring-rose-500/40'
                    }`}
                  >
                    {quizFeedback.message}
                  </div>
                )}

                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setQuizFeedback({
                        type: 'wrong',
                        message: `Hint: ${currentQuestion.hint}`,
                      })
                    }
                    className="flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-amber-300"
                  >
                    <HelpCircle className="h-3.5 w-3.5" />
                    Show Hint
                  </button>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 transition active:scale-95"
                  >
                    Next Question
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default App;
