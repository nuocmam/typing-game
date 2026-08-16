import { describe, it, expect } from 'vitest';
import { computeWpm, computeAccuracy, computeStats } from './stats.js';

describe('computeWpm', () => {
  it('returns 0 for zero elapsed time', () => {
    expect(computeWpm(50, 0)).toBe(0);
  });

  it('returns 0 when no correct characters typed', () => {
    expect(computeWpm(0, 60000)).toBe(0);
  });

  it('computes 60 wpm for 300 correct chars in one minute', () => {
    // 300 chars / 5 chars-per-word = 60 words in 1 minute
    expect(computeWpm(300, 60000)).toBe(60);
  });

  it('scales with elapsed time', () => {
    // 150 chars = 30 words in 30 seconds => 60 wpm
    expect(computeWpm(150, 30000)).toBe(60);
  });
});

describe('computeAccuracy', () => {
  it('returns 100 when nothing typed', () => {
    expect(computeAccuracy(0, 0)).toBe(100);
  });

  it('computes a partial accuracy', () => {
    expect(computeAccuracy(9, 10)).toBe(90);
  });

  it('returns 100 for a perfect run', () => {
    expect(computeAccuracy(20, 20)).toBe(100);
  });
});

describe('computeStats', () => {
  it('counts correct and incorrect characters', () => {
    const stats = computeStats('hello world', 'hello wxrld', 60000, 11);
    expect(stats.correctChars).toBe(10);
    expect(stats.incorrectChars).toBe(1);
    expect(stats.accuracy).toBe(91);
  });

  it('accounts for corrected keystrokes in accuracy', () => {
    // typed 12 keystrokes to produce 5 correct chars
    const stats = computeStats('hello', 'hello', 60000, 12);
    expect(stats.correctChars).toBe(5);
    expect(stats.accuracy).toBe(42);
  });

  it('produces a perfect result for exact input', () => {
    const stats = computeStats('quick fox', 'quick fox', 60000, 9);
    expect(stats.incorrectChars).toBe(0);
    expect(stats.accuracy).toBe(100);
  });
});
