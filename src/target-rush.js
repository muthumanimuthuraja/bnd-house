import { readPreference, writePreference } from './preferences.js';

const tiles = [...document.querySelectorAll('#targets button')];
const start = document.querySelector('#target-start');
const timeDisplay = document.querySelector('#target-timer');
const bestDisplay = document.querySelector('#target-best');
const result = document.querySelector('#target-result');
const roundLength = 15_000;
const savedBest = readPreference('target-best');
let best = Number.isInteger(savedBest) && savedBest >= 0 ? savedBest : 0;
let active;
let score;
let deadline;
let timer;

function showBest() {
  bestDisplay.textContent = `BEST ${best}`;
}

function pickTarget() {
  let next = Math.floor(Math.random() * (active === -1 ? tiles.length : tiles.length - 1));
  if (active >= 0) {
    if (next >= active) next += 1;
    tiles[active].removeAttribute('data-active');
    tiles[active].textContent = '';
    tiles[active].setAttribute('aria-label', `Target ${active + 1}`);
  }

  active = next;
  tiles[active].setAttribute('data-active', '');
  tiles[active].textContent = '✦';
  tiles[active].setAttribute('aria-label', `Target ${active + 1}, active`);
}

function finishRound() {
  clearInterval(timer);
  deadline = 0;
  timeDisplay.textContent = '0s';
  best = Math.max(best, score);
  writePreference('target-best', best);
  showBest();
  start.disabled = false;
  start.textContent = 'Play again';
  if (tiles.includes(document.activeElement)) start.focus();

  for (const [index, tile] of tiles.entries()) {
    tile.disabled = true;
    tile.removeAttribute('data-active');
    tile.textContent = '';
    tile.setAttribute('aria-label', `Target ${index + 1}`);
  }

  result.textContent = `Time’s up. Targets hit: ${score}.`;
}

showBest();
start.addEventListener('click', () => {
  deadline = performance.now() + roundLength;
  active = -1;
  score = 0;
  timeDisplay.textContent = '15s';
  result.textContent = 'Targets hit: 0.';
  for (const tile of tiles) tile.disabled = false;
  pickTarget();
  if (document.activeElement === start) tiles[0].focus();
  start.disabled = true;

  timer = setInterval(() => {
    const remaining = deadline - performance.now();
    if (remaining <= 0) {
      finishRound();
      return;
    }

    timeDisplay.textContent = `${Math.ceil(remaining / 1000)}s`;
  }, 100);
});

for (const [index, tile] of tiles.entries()) {
  tile.addEventListener('click', () => {
    if (!deadline) return;
    if (performance.now() >= deadline) {
      finishRound();
      return;
    }

    if (index !== active) return;
    score += 1;
    result.textContent = `Targets hit: ${score}.`;
    pickTarget();
  });
}

document.querySelector('#targets').addEventListener('keydown', event => {
  if (!deadline || !/^[1-9]$/.test(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
  event.preventDefault();
  if (!event.repeat) tiles[Number(event.key) - 1].click();
});
