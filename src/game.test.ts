import { describe, it, expect, beforeEach } from 'vitest';
import { TypingGame } from './game.js';

function buildDom() {
  document.body.innerHTML = `
    <div class="words" id="words"></div>
    <input id="input" />
    <div id="wpm"></div>
    <div id="accuracy"></div>
    <div id="progress"></div>
    <div id="result"></div>
    <button id="restart"></button>
  `;
  const byId = (id: string) => document.getElementById(id)!;
  return {
    words: byId('words'),
    input: byId('input') as HTMLInputElement,
    wpm: byId('wpm'),
    accuracy: byId('accuracy'),
    progress: byId('progress'),
    result: byId('result'),
    restart: byId('restart'),
  };
}

describe('TypingGame', () => {
  let els: ReturnType<typeof buildDom>;

  beforeEach(() => {
    els = buildDom();
  });

  function type(input: HTMLInputElement, value: string) {
    input.value = value;
    input.dispatchEvent(new Event('input'));
  }

  it('renders one span per target character', () => {
    const game = new TypingGame(els);
    game.reset(7);
    const target = els.words.textContent ?? '';
    expect(els.words.querySelectorAll('.char')).toHaveLength(target.length);
  });

  it('marks typed characters as correct or incorrect', () => {
    const game = new TypingGame(els);
    game.reset(7);
    const target = els.words.textContent ?? '';
    type(els.input, target.slice(0, 3));
    const chars = els.words.querySelectorAll('.char');
    expect(chars[0].classList.contains('correct')).toBe(true);
    expect(chars[1].classList.contains('correct')).toBe(true);
    expect(chars[2].classList.contains('correct')).toBe(true);
  });

  it('flags a wrong character as incorrect', () => {
    const game = new TypingGame(els);
    game.reset(7);
    const target = els.words.textContent ?? '';
    const wrong = target[0] === 'z' ? 'a' : 'z';
    type(els.input, wrong);
    const first = els.words.querySelector('.char')!;
    expect(first.classList.contains('incorrect')).toBe(true);
  });

  it('finishes and reports a result when the full text is typed', () => {
    const game = new TypingGame(els);
    game.reset(7);
    const target = els.words.textContent ?? '';
    type(els.input, target);
    expect(els.result.textContent).toContain('WPM');
    expect(els.input.disabled).toBe(true);
    expect(els.progress.textContent).toBe('100');
  });

  it('resets all stats when starting a new test', () => {
    const game = new TypingGame(els);
    game.reset(7);
    const target = els.words.textContent ?? '';
    type(els.input, target);
    expect(els.progress.textContent).toBe('100');
    game.reset(8);
    expect(els.wpm.textContent).toBe('0');
    expect(els.accuracy.textContent).toBe('100');
    expect(els.progress.textContent).toBe('0');
    expect(els.result.textContent).toBe('');
    expect(els.input.disabled).toBe(false);
  });
});
