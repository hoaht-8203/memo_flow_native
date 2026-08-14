import { Flashcard } from './domain';

export type StudyPhase = 'question' | 'revealed' | 'resolving' | 'complete';

export type RecallOutcome = 'forgotten' | 'remembered';

// FSRS 4-level rating preserved for domain/scheduler boundary
export type FSRSRating = 'again' | 'hard' | 'good' | 'easy';

export interface RecallTelemetry {
  cardId: string;
  outcome: RecallOutcome;
  latencyMs: number;
  timestamp: string;
}

export interface RecallOptionMeta {
  outcome: RecallOutcome;
  label: string;
  sublabel: string;
  haptic: 'medium' | 'light' | 'selection';
  displacementY: number;
}

export const RECALL_OPTIONS: RecallOptionMeta[] = [
  {
    outcome: 'forgotten',
    label: 'Chưa thuộc',
    sublabel: 'Cần ôn lại sớm',
    haptic: 'medium',
    displacementY: 3,
  },
  {
    outcome: 'remembered',
    label: 'Thuộc',
    sublabel: 'Đã nhớ chính xác',
    haptic: 'selection',
    displacementY: -2,
  },
];

export interface StudySessionState {
  cards: Flashcard[];
  currentIndex: number;
  phase: StudyPhase;
  reviewedCount: number;
  rememberedCount: number;
  learningCount: number;
  telemetryLogs: RecallTelemetry[];
  isExitModalOpen: boolean;
}
