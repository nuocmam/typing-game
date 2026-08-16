import { generateWords } from './words.js';
import { computeStats } from './stats.js';

const WORD_COUNT = 25;
const WARMUP_MS = 1000;

interface GameElements {
  words: HTMLElement;
  input: HTMLInputElement;
  wpm: HTMLElement;
  accuracy: HTMLElement;
  progress: HTMLElement;
  result: HTMLElement;
  restart: HTMLElement;
}

export class TypingGame {
  private target = '';
  private startedAt: number | null = null;
  private totalKeystrokes = 0;
  private finished = false;

  constructor(private readonly el: GameElements) {
    this.el.input.addEventListener('input', () => this.handleInput());
    this.el.words.addEventListener('click', () => this.el.input.focus());
    this.el.input.addEventListener('focus', () => this.el.words.classList.add('focused'));
    this.el.input.addEventListener('blur', () => this.el.words.classList.remove('focused'));
    this.el.restart.addEventListener('click', () => this.reset());
    this.reset();
  }

  reset(seed?: number): void {
    this.target = generateWords(WORD_COUNT, seed).join(' ');
    this.startedAt = null;
    this.totalKeystrokes = 0;
    this.finished = false;
    this.el.input.value = '';
    this.el.input.disabled = false;
    this.el.result.textContent = '';
    this.el.wpm.textContent = '0';
    this.el.accuracy.textContent = '100';
    this.el.progress.textContent = '0';
    this.render();
    this.el.input.focus();
  }

  private handleInput(): void {
    if (this.finished) return;
    const typed = this.el.input.value;
    if (this.startedAt === null && typed.length > 0) {
      this.startedAt = performance.now();
    }
    this.totalKeystrokes++;
    this.render();
    this.updateLiveStats();
    if (typed.length >= this.target.length) {
      this.finish();
    }
  }

  private currentStats() {
    const elapsed = this.startedAt === null ? 0 : performance.now() - this.startedAt;
    return computeStats(this.target, this.el.input.value, elapsed, this.totalKeystrokes);
  }

  private updateLiveStats(): void {
    const stats = this.currentStats();
    const elapsed = this.startedAt === null ? 0 : performance.now() - this.startedAt;
    // WPM is unstable for the first fraction of a second (dividing correct chars
    // by a near-zero interval), so only show it once enough time has passed.
    this.el.wpm.textContent = elapsed >= WARMUP_MS ? String(stats.wpm) : '0';
    this.el.accuracy.textContent = String(stats.accuracy);
    const typedLen = Math.min(this.el.input.value.length, this.target.length);
    const pct = Math.round((typedLen / this.target.length) * 100);
    this.el.progress.textContent = String(pct);
  }

  private finish(): void {
    this.finished = true;
    this.el.input.disabled = true;
    const stats = this.currentStats();
    this.el.wpm.textContent = String(stats.wpm);
    this.el.accuracy.textContent = String(stats.accuracy);
    this.el.progress.textContent = '100';
    this.el.result.textContent = `Done! ${stats.wpm} WPM at ${stats.accuracy}% accuracy.`;
  }

  private render(): void {
    const typed = this.el.input.value;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < this.target.length; i++) {
      const span = document.createElement('span');
      span.className = 'char';
      span.textContent = this.target[i];
      if (i < typed.length) {
        span.classList.add(typed[i] === this.target[i] ? 'correct' : 'incorrect');
      } else if (i === typed.length) {
        span.classList.add('current');
      }
      frag.appendChild(span);
    }
    this.el.words.replaceChildren(frag);
  }
}
