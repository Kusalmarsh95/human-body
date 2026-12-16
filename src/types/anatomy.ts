export type SystemId =
  | 'skeletal'
  | 'muscular'
  | 'circulatory'
  | 'respiratory'
  | 'digestive'
  | 'nervous'
  | 'excretory'
  | 'endocrine'
  | 'lymphatic'
  | 'integumentary'
  | 'reproductive';

export type GradeLevel = 'middle' | 'high';

export type ViewerMode = 'full-body' | 'organ-inspect' | 'ar-preview';

export interface GradeText {
  middle: string;
  high: string;
}

export interface SystemInteraction {
  systemId: SystemId;
  systemName: string;
  note: string;
}

export interface AnatomyHotspot {
  id: string;
  name: string;
  /** Position in Dedicated Organ Inspection 3D space */
  position: [number, number, number];
  /** Position on the Full-Body Mannequin 3D space */
  fullBodyPosition: [number, number, number];
  /** Physiological function tailored by grade level */
  function: GradeText;
  /** How this structure works with other organ systems */
  interactsWith: SystemInteraction[];
}

export interface QuizQuestion {
  id: string;
  targetHotspotId: string;
  prompt: GradeText;
  hint: string;
}

export interface AnatomySystem {
  id: SystemId;
  name: string;
  shortName: string;
  color: string;
  accentColor: string;
  /** Optional external Draco-compressed .glb URL for custom/production models */
  glbUrl?: string;
  /** Optional iOS USDZ URL for AR Quick Look */
  iosUsdzUrl?: string;
  /** Animation capability in inspection mode */
  animationType: 'heartbeat' | 'breathing' | 'peristalsis' | 'neural' | 'filtration' | 'static';
  summary: GradeText;
  keyFacts: {
    middle: string[];
    high: string[];
  };
  hotspots: AnatomyHotspot[];
  quizQuestions: QuizQuestion[];
}

export interface SystemProgress {
  exploredHotspotIds: string[];
  correctQuizIds: string[];
  attempts: number;
}

export type MasteryProgressMap = Record<SystemId, SystemProgress>;
