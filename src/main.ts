import './style.css';
import { TypingGame } from './game.js';

const app = document.querySelector<HTMLDivElement>('#app');
if (!app) {
  throw new Error('Missing #app root element');
}

app.innerHTML = `
  <main class="app">
    <header class="header">
      <h1>Typing Game</h1>
      <p>Type the words below as fast and accurately as you can.</p>
    </header>
    <section class="stats-bar">
      <div class="stat"><div class="value" id="wpm">0</div><div class="label">WPM</div></div>
      <div class="stat"><div class="value" id="accuracy">100</div><div class="label">Accuracy %</div></div>
      <div class="stat"><div class="value" id="progress">0</div><div class="label">Progress %</div></div>
    </section>
    <div class="words" id="words"></div>
    <input class="hidden-input" id="input" autocomplete="off" autocorrect="off"
           autocapitalize="off" spellcheck="false" aria-label="Typing input" />
    <div class="result" id="result"></div>
    <div class="controls">
      <button id="restart" type="button">New Test</button>
    </div>
  </main>
`;

const byId = <T extends HTMLElement>(id: string): T => {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing element #${id}`);
  return node as T;
};

new TypingGame({
  words: byId('words'),
  input: byId<HTMLInputElement>('input'),
  wpm: byId('wpm'),
  accuracy: byId('accuracy'),
  progress: byId('progress'),
  result: byId('result'),
  restart: byId('restart'),
});
