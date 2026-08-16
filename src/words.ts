const WORD_POOL: readonly string[] = [
  'the', 'quick', 'brown', 'fox', 'jumps', 'over', 'lazy', 'dog', 'time', 'people',
  'year', 'work', 'first', 'water', 'because', 'story', 'begin', 'life', 'always',
  'these', 'thing', 'never', 'world', 'sound', 'below', 'small', 'every', 'great',
  'where', 'through', 'before', 'large', 'right', 'house', 'point', 'answer',
  'letter', 'mother', 'change', 'follow', 'around', 'travel', 'garden', 'planet',
  'silver', 'strong', 'bright', 'gentle', 'wander', 'simple', 'orange', 'friend',
  'coffee', 'window', 'random', 'system', 'design', 'server', 'client', 'update',
];

/**
 * Deterministic pseudo-random generator so tests can assert on output.
 * Uses a mulberry32 PRNG when a seed is provided.
 */
function makeRandom(seed?: number): () => number {
  if (seed === undefined) {
    return Math.random;
  }
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Generate a list of `count` words drawn from the word pool. */
export function generateWords(count: number, seed?: number): string[] {
  if (count <= 0) return [];
  const random = makeRandom(seed);
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    const index = Math.floor(random() * WORD_POOL.length);
    words.push(WORD_POOL[index]);
  }
  return words;
}
