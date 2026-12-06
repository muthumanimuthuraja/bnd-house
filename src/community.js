import { readPreference, writePreference } from './preferences.js';

const form = document.querySelector('#player-form');
const output = document.querySelector('#player-card');
const copyButton = document.querySelector('#copy-card');
const shareButton = document.querySelector('#share-card');
const status = document.querySelector('#card-status');
const tag = form.elements.namedItem('tag');
const platform = form.elements.namedItem('platform');
const style = form.elements.namedItem('style');

function formatCard(card) {
  return `${card.tag} · ${card.platform} · ${card.style} | BND Arena`;
}

function showCard(card) {
  output.textContent = formatCard(card);
  copyButton.disabled = false;
  shareButton.disabled = false;
}

const saved = readPreference('player-card');
if (typeof saved?.tag === 'string'
  && [...platform.options].some(option => option.value === saved.platform)
  && [...style.options].some(option => option.value === saved.style)) {
  tag.value = saved.tag;
  platform.value = saved.platform;
  style.value = saved.style;
  showCard(saved);
}

tag.addEventListener('input', () => tag.setCustomValidity(''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const handle = tag.value.trim();
  if (!handle) {
    tag.setCustomValidity('Enter your in-game handle.');
    tag.reportValidity();
    return;
  }

  const card = { tag: handle, platform: platform.value, style: style.value };
  showCard(card);
  status.textContent = writePreference('player-card', card)
    ? 'Player card saved on this device.'
    : 'Player card created for this session.';
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.textContent);
    status.textContent = 'Player card copied.';
  } catch {
    status.textContent = 'Select and copy the player card text to share it.';
  }
});

shareButton.addEventListener('click', async () => {
  const text = output.textContent;
  try {
    if (navigator.share) {
      await navigator.share({ title: 'My BND Arena player card', text });
      status.textContent = 'Player card shared.';
    } else {
      await navigator.clipboard.writeText(text);
      status.textContent = 'Sharing is unavailable here, so the card was copied.';
    }
  } catch (error) {
    if (error.name !== 'AbortError') status.textContent = 'Use Copy card to share your player card.';
  }
});
