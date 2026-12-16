import { Preferences } from '@capacitor/preferences';
import { ANATOMY_SYSTEMS } from '../data/anatomySystems';
import type { GradeLevel, MasteryProgressMap, SystemId } from '../types/anatomy';

const PROGRESS_KEY = 'anatomy_ar_mastery_v1';
const GRADE_KEY = 'anatomy_ar_grade_v1';

export function createInitialProgress(): MasteryProgressMap {
  const map = {} as MasteryProgressMap;
  for (const sys of ANATOMY_SYSTEMS) {
    map[sys.id] = {
      exploredHotspotIds: [],
      correctQuizIds: [],
      attempts: 0,
    };
  }
  return map;
}

export async function loadProgress(): Promise<MasteryProgressMap> {
  const fallback = createInitialProgress();
  try {
    const { value } = await Preferences.get({ key: PROGRESS_KEY });
    if (!value) return fallback;
    const parsed = JSON.parse(value) as Partial<MasteryProgressMap>;
    const merged = { ...fallback };
    for (const sys of ANATOMY_SYSTEMS) {
      if (parsed[sys.id]) {
        merged[sys.id] = {
          exploredHotspotIds: parsed[sys.id]?.exploredHotspotIds ?? [],
          correctQuizIds: parsed[sys.id]?.correctQuizIds ?? [],
          attempts: parsed[sys.id]?.attempts ?? 0,
        };
      }
    }
    return merged;
  } catch {
    return fallback;
  }
}

export async function saveProgress(progress: MasteryProgressMap): Promise<void> {
  try {
    await Preferences.set({
      key: PROGRESS_KEY,
      value: JSON.stringify(progress),
    });
  } catch {
    // Ignore storage quota errors
  }
}

export async function loadGradeLevel(): Promise<GradeLevel> {
  try {
    const { value } = await Preferences.get({ key: GRADE_KEY });
    if (value === 'middle' || value === 'high') {
      return value;
    }
  } catch {
    // Ignore
  }
  return 'middle';
}

export async function saveGradeLevel(grade: GradeLevel): Promise<void> {
  try {
    await Preferences.set({ key: GRADE_KEY, value: grade });
  } catch {
    // Ignore
  }
}

export function computeSystemMasteryPercent(
  systemId: SystemId,
  progress: MasteryProgressMap
): number {
  const sys = ANATOMY_SYSTEMS.find((s) => s.id === systemId);
  if (!sys) return 0;
  const p = progress[systemId];
  if (!p) return 0;

  const totalItems = sys.hotspots.length + sys.quizQuestions.length;
  if (totalItems === 0) return 0;
  const completed = p.exploredHotspotIds.length + p.correctQuizIds.length;
  return Math.min(100, Math.round((completed / totalItems) * 100));
}
