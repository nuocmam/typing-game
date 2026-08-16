import { describe, it, expect } from 'vitest';
import { generateWords } from './words.js';

describe('generateWords', () => {
  it('returns the requested number of words', () => {
    expect(generateWords(10)).toHaveLength(10);
  });

  it('returns an empty array for non-positive counts', () => {
    expect(generateWords(0)).toEqual([]);
    expect(generateWords(-5)).toEqual([]);
  });

  it('only returns lowercase alphabetic words', () => {
    for (const word of generateWords(50)) {
      expect(word).toMatch(/^[a-z]+$/);
    }
  });

  it('is deterministic for a given seed', () => {
    expect(generateWords(15, 42)).toEqual(generateWords(15, 42));
  });

  it('produces different sequences for different seeds', () => {
    expect(generateWords(15, 1)).not.toEqual(generateWords(15, 2));
  });
});
