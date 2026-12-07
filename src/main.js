import './community.js';
import './target-rush.js';
import { readPreference, writePreference } from './preferences.js';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

const notifyButton = document.querySelector('#notify-stream');
const notifyStatus = document.querySelector('#notify-status');
const countdown = document.querySelector('#stream-countdown');
let notifyState = readPreference('stream-notify') === true;

function showNotifyState() {
  notifyButton.textContent = notifyState ? 'Notifications armed ✓' : 'Notify me when live ›';
  notifyStatus.textContent = notifyState ? 'You’ll see the live signal on this device.' : '';
  notifyButton.setAttribute('aria-pressed', String(notifyState));
}

notifyButton.addEventListener('click', async () => {
  if (!notifyState && 'Notification' in window && Notification.permission === 'default') {
    await Notification.requestPermission();
  }
  notifyState = !notifyState;
  writePreference('stream-notify', notifyState);
  showNotifyState();
});
showNotifyState();

const broadcastStart = Date.now() + 1000 * 60 * 60 * 26;
function updateCountdown() {
  const remaining = Math.max(0, broadcastStart - Date.now());
  const hours = Math.floor(remaining / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  countdown.textContent = remaining ? `IN ${hours}H ${minutes}M` : 'LIVE NOW';
}
updateCountdown();
window.setInterval(updateCountdown, 60000);

const filters = document.querySelectorAll('[data-filter]');
const cards = document.querySelectorAll('[data-category]');

for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const option of filters) {
      option.setAttribute('aria-pressed', String(option === filter));
    }

    for (const card of cards) {
      card.hidden = filter.dataset.filter !== 'all'
        && card.dataset.category !== filter.dataset.filter;
    }
  });
}

const game = document.querySelector('.game');
const button = document.querySelector('#game-button');
const label = document.querySelector('#game-label');
const result = document.querySelector('#game-result');
const bestDisplay = document.querySelector('#best');
let state = 'idle';
let timer;
let signalTime;
const savedBest = readPreference('reaction-best');
let best = Number.isFinite(savedBest) && savedBest >= 0 ? savedBest : Infinity;

function showBest() {
  if (Number.isFinite(best)) bestDisplay.textContent = `BEST ${best} ms`;
}

function setRound(nextState, nextLabel, buttonText, message) {
  state = nextState;
  game.dataset.state = nextState;
  label.textContent = nextLabel;
  button.textContent = buttonText;
  result.textContent = message;
}

showBest();

button.addEventListener('click', () => {
  if (state === 'waiting') {
    clearTimeout(timer);
    setRound('idle', 'FALSE START', 'Try again', 'Too early. Wait for the signal before pressing.');
    return;
  }

  if (state === 'go') {
    const elapsed = Math.round(performance.now() - signalTime);
    best = Math.min(best, elapsed);
    writePreference('reaction-best', best);
    showBest();
    setRound('idle', 'ROUND COMPLETE', 'Play again', `Your reaction time was ${elapsed} milliseconds.`);
    return;
  }

  setRound('waiting', 'WAIT', 'Wait for the signal', 'Get ready.');
  timer = setTimeout(() => {
    signalTime = performance.now();
    setRound('go', 'GO!', 'Hit now!', 'Go! Press now.');
  }, 1300 + Math.random() * 2700);
});
