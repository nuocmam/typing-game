export interface TypingStats {
  /** Words per minute, using the standard 5-characters-per-word convention. */
  wpm: number;
  /** Accuracy as a percentage from 0 to 100. */
  accuracy: number;
  correctChars: number;
  incorrectChars: number;
}

const CHARS_PER_WORD = 5;

/** Compute words-per-minute from a character count and elapsed time. */
export function computeWpm(correctChars: number, elapsedMs: number): number {
  if (elapsedMs <= 0 || correctChars <= 0) return 0;
  const minutes = elapsedMs / 60000;
  return Math.round(correctChars / CHARS_PER_WORD / minutes);
}

/** Compute accuracy percentage from correct and total keystrokes. */
export function computeAccuracy(correctChars: number, totalTyped: number): number {
  if (totalTyped <= 0) return 100;
  return Math.round((correctChars / totalTyped) * 100);
}

/**
 * Compare the typed text against the target and produce full typing stats.
 * `elapsedMs` is the time taken and `totalKeystrokes` counts every character
 * the player typed (including ones they later corrected).
 */
export function computeStats(
  target: string,
  typed: string,
  elapsedMs: number,
  totalKeystrokes: number,
): TypingStats {
  let correctChars = 0;
  let incorrectChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) {
      correctChars++;
    } else {
      incorrectChars++;
    }
  }
  const denominator = totalKeystrokes > 0 ? totalKeystrokes : typed.length;
  return {
    wpm: computeWpm(correctChars, elapsedMs),
    accuracy: computeAccuracy(correctChars, denominator),
    correctChars,
    incorrectChars,
  };
}
