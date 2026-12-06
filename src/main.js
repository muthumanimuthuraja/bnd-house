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
let best = Infinity;

function setRound(nextState, nextLabel, buttonText, message) {
  state = nextState;
  game.dataset.state = nextState;
  label.textContent = nextLabel;
  button.textContent = buttonText;
  result.textContent = message;
}

button.addEventListener('click', () => {
  if (state === 'waiting') {
    clearTimeout(timer);
    setRound('idle', 'FALSE START', 'Try again', 'Too early. Wait for the signal before pressing.');
    return;
  }

  if (state === 'go') {
    const elapsed = Math.round(performance.now() - signalTime);
    best = Math.min(best, elapsed);
    bestDisplay.textContent = `BEST ${best} ms`;
    setRound('idle', 'ROUND COMPLETE', 'Play again', `Your reaction time was ${elapsed} milliseconds.`);
    return;
  }

  setRound('waiting', 'WAIT', 'Wait for the signal', 'Get ready.');
  timer = setTimeout(() => {
    signalTime = performance.now();
    setRound('go', 'GO!', 'Hit now!', 'Go! Press now.');
  }, 1300 + Math.random() * 2700);
});
