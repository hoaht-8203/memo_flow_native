import { Flashcard } from '../types/domain';
import { RecallOutcome, FSRSRating, RecallTelemetry } from '../types/study';

/**
 * RatingResolver Interface
 * Clean architectural boundary between user-facing Binary Recall intent and future FSRS scheduling.
 */
export interface IRatingResolver {
  resolve(card: Flashcard, outcome: RecallOutcome, latencyMs: number): FSRSRating;
}

/**
 * MockRatingResolver (Phase 2.1 Adapter)
 * Deterministic placeholder without fake heuristic magic.
 * Full FSRS calculation (using card difficulty, stability, lapse history, latency)
 * will be connected during backend/scheduler integration.
 */
export class MockRatingResolver implements IRatingResolver {
  resolve(card: Flashcard, outcome: RecallOutcome, latencyMs: number): FSRSRating {
    // Deterministic direct mapping for mock environment
    if (outcome === 'forgotten') {
      return 'again';
    }
    return 'good';
  }
}

export const ratingResolver = new MockRatingResolver();
