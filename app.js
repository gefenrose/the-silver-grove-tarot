import { deck } from './deck.js';

import { localizeCard } from './deck-he.js';
import { spreads, translations } from './locale.js?v=7';
import { lenses, generalLens, makeReading } from './reading-content.js?v=4';
import { hebrewLenses, hebrewGeneralLens, makeHebrewReading } from './reading-he.js?v=4';
import { localizeQuestion, selectQuestions } from './reflection-questions.js?v=5';

const byId = id => document.getElementById(id);
const form = byId('spread-form');
const welcome = byId('welcome');
const resultSection = byId('your-cards');
const layout = byId('card-layout');
const cardDialog = byId('card-dialog');
const deckDialog = byId('deck-dialog');
const status = byId('reading-status');
const readButton = byId('read-button');
const cancelButton = byId('cancel-button');
const interpretation = byId('ai-result');
const modelNote = byId('model-note');
const languageButton = document.querySelector('.language-toggle');
const languageStorageKey = 'silver-grove-language';

function initialLanguage() {
  const chosen = new URLSearchParams(location.search).get('lang');
  if (chosen === 'en' || chosen === 'he') return chosen;
  try {
    const preferred = localStorage.getItem(languageStorageKey);
    if (preferred === 'en' || preferred === 'he') return preferred;
  } catch {
    // Language selection still works when storage is unavailable.
  }
  return /^(?:he|iw)(?:-|$)/i.test(navigator.language) ? 'he' : 'en';
}

let language = initialLanguage();
let statusKey = '';
let readButtonKey = 'generate';
let readingSelection;
let aiReading;
const copy = key => translations[language][key];

let draw;
let controller;
let timer;
let busy = false;

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function pickCards(count, reversals) {
  const available = deck.slice();
  return Array.from({ length: count }, () => {
    const index = Math.floor(Math.random() * available.length);
    const card = available.splice(index, 1)[0];
    return { ...card, isReversed: reversals && Math.random() < 0.5 };
  });
}

function imagePath(card) {
  return './assets/tarot/' + card.id + '.webp';
}

function displayCards() {
  const positions = spreads[draw.key][language][2];
  return draw.cards.map((card, index) => ({ ...localizeCard(card, language), position: positions[index] }));
}

function openCard(index) {
  const card = displayCards()[index];
  byId('detail-position').textContent = card.position + (card.isReversed ? ' · ' + copy('reversed') : '');
  byId('detail-heading').textContent = card.name;
  const image = byId('detail-image');
  image.src = imagePath(card);
  image.alt = copy('artwork')(card.name);
  image.classList.toggle('reversed', card.isReversed);
  byId('detail-symbol').textContent = card.symbol;
  byId('detail-keywords').textContent = (card.isReversed ? card.reversed : card.upright) + '.';
  byId('detail-source').href = card.source;
  cardDialog.showModal();
}

function renderCard(card, index) {
  const item = element('li', 'drawn');
  const position = element('span', 'card-count card-position', card.position);
  position.id = 'card-position-' + index;

  const button = element('button', 'card-inspect');
  button.type = 'button';
  button.setAttribute('aria-describedby', position.id);
  button.addEventListener('click', () => openCard(index));

  const art = element('span', 'card-art');
  art.setAttribute('aria-hidden', 'true');
  const turn = element('span', 'card-turn');
  turn.style.setProperty('--delay', (index * 70) + 'ms');
  const front = element('img', card.isReversed ? 'face reversed' : 'face');
  front.src = imagePath(card);
  front.alt = '';
  const back = element('img', 'back');
  back.src = './assets/card-back-silver.webp';
  back.alt = '';
  turn.append(back, front);
  art.append(turn);
  const name = element('span', 'card-label', card.name);
  const orientation = card.isReversed ? element('span', 'orientation', copy('reversed')) : null;
  button.append(art);

  if (draw.key === 'celtic' && index < 2) {
    const caption = element('span', 'cross-caption');
    name.id = 'card-name-' + index;
    caption.append(position, name);
    if (orientation) {
      orientation.id = 'card-orientation-' + index;
      caption.append(orientation);
    }
    button.setAttribute('aria-labelledby', orientation ? name.id + ' ' + orientation.id : name.id);
    button.append(caption);
  } else {
    item.append(position);
    button.append(name);
    if (orientation) button.append(orientation);
  }
  item.append(button);
  return item;
}

function updateDrawLabels(cards) {
  byId('result-spread').textContent = spreads[draw.key][language][0];
  Array.from(layout.children).forEach((item, index) => {
    const card = cards[index];
    item.querySelector('.card-position').textContent = card.position;
    item.querySelector('.card-label').textContent = card.name;
    if (card.isReversed) item.querySelector('.orientation').textContent = copy('reversed');
  });
  byId('card-meanings').replaceChildren(...cards.flatMap(card => [
    element('dt', '', card.position + ' · ' + card.name + (card.isReversed ? ' · ' + copy('reversed') : '')),
    element('dd', '', (card.isReversed ? card.reversed : card.upright) + '.'),
  ]));
}

function renderReading(cards) {
  const { lensIndex, question } = readingSelection;
  const { paragraphs } = language === 'he'
    ? makeHebrewReading(draw.key, cards, hebrewLenses[lensIndex] ?? hebrewGeneralLens)
    : makeReading(draw.key, cards, lenses[lensIndex] ?? generalLens);
  interpretation.replaceChildren(
    ...paragraphs.map(text => element('p', '', text)),
    element('h3', 'reflection-label', copy('reflection')),
    element('p', 'reflection-question', localizeQuestion(question, language)),
  );
}

function renderAiReading(text, done) {
  const paragraphs = text.split(/\n\s*\n/).map(part => part.trim()).filter(Boolean);
  const closing = done && paragraphs.length > 1 && paragraphs.at(-1).endsWith('?') ? paragraphs.pop() : null;
  interpretation.lang = aiReading.language;
  interpretation.dir = aiReading.language === 'he' ? 'rtl' : 'ltr';
  const existing = Array.from(interpretation.children);
  if (existing.some(node => node.tagName !== 'P' || node.classList.contains('reflection-question'))) {
    interpretation.replaceChildren();
    existing.length = 0;
  }
  // Update paragraphs in place so streamed text does not restart their entrance animation.
  paragraphs.forEach((part, index) => {
    if (existing[index]) {
      if (existing[index].textContent !== part) existing[index].textContent = part;
    } else {
      interpretation.append(element('p', '', part));
    }
  });
  existing.slice(paragraphs.length).forEach(node => node.remove());
  if (closing) {
    interpretation.append(element('h3', 'reflection-label', translations[aiReading.language].reflection), element('p', 'reflection-question', closing));
  }
}

function showFallbackReading() {
  aiReading = undefined;
  interpretation.removeAttribute('lang');
  interpretation.dir = 'auto';
  readingSelection = { lensIndex: -1, question: selectQuestions(draw.key, -1)[0] };
  renderReading(displayCards());
}

function showDraw(key, question, reversals) {
  draw = { key, cards: pickCards(spreads[key][language][2].length, reversals), question };
  const cards = displayCards();
  const questionLabel = byId('result-question');
  questionLabel.textContent = question;
  questionLabel.hidden = !question;
  layout.className = 'card-layout ' + key;
  layout.replaceChildren(...cards.map(renderCard));
  updateDrawLabels(cards);
  byId('meanings').open = false;
  welcome.hidden = true;
  resultSection.hidden = false;
  byId('reading-link').href = '#your-cards';
  jumpTo('result-heading');
}

function updateDrawButton() {
  const count = spreads[form.elements.spread.value][language][2].length;
  byId('draw-button').textContent = copy('draw')(count);
}

function setStatus(key) {
  statusKey = key;
  status.textContent = key ? copy(key) : '';
}

function setLanguage(next, persist = false) {
  language = next;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'he' ? 'rtl' : 'ltr';
  document.title = copy('title');
  document.querySelector('meta[name="description"]').content = copy('description');
  document.querySelectorAll('[data-i18n]').forEach(node => {
    node.textContent = copy(node.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-label]').forEach(node => {
    node.setAttribute('aria-label', copy(node.dataset.i18nLabel));
  });
  form.elements.question.placeholder = copy(form.elements.question.dataset.i18nPlaceholder);
  const autonym = languageButton.firstElementChild;
  autonym.textContent = language === 'he' ? 'English' : 'עברית';
  autonym.lang = language === 'he' ? 'en' : 'he';
  languageButton.setAttribute('aria-label', copy('switchLanguage'));

  document.querySelectorAll('[data-spread]').forEach(option => {
    const [name, description, positions] = spreads[option.dataset.spread][language];
    option.querySelector('.spread-name').textContent = name;
    option.querySelector('.spread-description').textContent = description;
    option.querySelector('.card-count').textContent = copy('cardCount')(positions.length);
  });

  updateDrawButton();
  setStatus(statusKey);
  readButton.textContent = copy(readButtonKey);

  if (draw) {
    const cards = displayCards();
    updateDrawLabels(cards);
    if (readingSelection && !aiReading) renderReading(cards);
    if (aiReading?.done) renderAiReading(aiReading.text, true);
  }

  if (persist) {
    try {
      localStorage.setItem(languageStorageKey, language);
    } catch {
      // The query parameter still preserves the language on reload.
    }
    const url = new URL(location.href);
    url.searchParams.set('lang', language);
    history.replaceState(null, '', url);
  }
}

function jumpTo(id) {
  const target = byId(id);
  target.focus({ preventScroll: true });
  target.scrollIntoView({ behavior: 'instant', block: 'start' });
}

function setIdle(key = '') {
  clearTimeout(timer);
  busy = false;
  setStatus(key);
  status.classList.remove('sr-only');
  readButton.disabled = false;
  cancelButton.hidden = true;
}

function stopReading() {
  controller?.abort();
  controller = undefined;
}

function reset(destination = 'spread-heading') {
  if (busy) stopReading();
  setIdle();
  draw = undefined;
  readingSelection = undefined;
  aiReading = undefined;
  layout.replaceChildren();
  interpretation.replaceChildren();
  byId('card-meanings').replaceChildren();
  byId('result-question').textContent = '';
  form.elements.question.value = '';
  readButtonKey = 'generate';
  readButton.textContent = copy(readButtonKey);
  readButton.hidden = false;
  modelNote.hidden = false;
  welcome.hidden = false;
  resultSection.hidden = true;
  byId('reading-link').href = '#reading';
  jumpTo(destination);
}

function finishReading() {
  setIdle('ready');
  status.classList.add('sr-only');
  readButton.hidden = true;
  modelNote.hidden = true;
}

function failReading() {
  stopReading();
  setIdle('failed');
  readButtonKey = 'retry';
  readButton.textContent = copy(readButtonKey);
  showFallbackReading();
  byId('meanings').open = true;
}

async function startReading() {
  if (!draw || busy) return;
  interpretation.replaceChildren();
  readingSelection = undefined;
  busy = true;
  setStatus('loading');
  readButton.disabled = true;
  cancelButton.hidden = false;
  const current = new AbortController();
  controller = current;
  timer = setTimeout(() => current.abort(), 90 * 1000);
  const readingLanguage = /\p{Script=Hebrew}/u.test(draw.question) ? 'he' : draw.question && /[a-z]/i.test(draw.question) ? 'en' : language;
  aiReading = { language: readingLanguage, text: '', done: false };
  try {
    const response = await fetch('./api/reading', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        spread: draw.key,
        language: readingLanguage,
        question: draw.question,
        cards: draw.cards.map(card => ({ id: card.id, reversed: card.isReversed })),
      }),
      signal: current.signal,
    });
    if (!response.ok || !response.body) throw new Error('Reading unavailable');
    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
    let started = false;
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      aiReading.text += value;
      if (!started && aiReading.text.trim()) {
        started = true;
        setStatus('connecting');
      }
      renderAiReading(aiReading.text, false);
    }
    if (controller !== current) return;
    if (aiReading.text.trim().length < 40) throw new Error('Empty reading');
    aiReading.done = true;
    renderAiReading(aiReading.text, true);
    controller = undefined;
    finishReading();
  } catch {
    if (controller !== current) return;
    failReading();
  }
}

form.addEventListener('change', updateDrawButton);
languageButton.addEventListener('click', () => setLanguage(language === 'he' ? 'en' : 'he', true));
setLanguage(language);

form.addEventListener('submit', event => {
  event.preventDefault();
  showDraw(form.elements.spread.value, form.elements.question.value.trim(), form.elements.reversals.checked);
});

byId('reset-button').addEventListener('click', () => reset());
readButton.addEventListener('click', startReading);
cancelButton.addEventListener('click', () => {
  stopReading();
  aiReading = undefined;
  interpretation.replaceChildren();
  setIdle('canceled');
  readButton.focus();
});

document.querySelector('.wordmark').addEventListener('click', event => {
  event.preventDefault();
  if (draw) reset('hero-heading');
  else jumpTo('hero-heading');
});
byId('reading-link').addEventListener('click', event => {
  event.preventDefault();
  jumpTo(draw ? 'result-heading' : 'spread-heading');
});

document.querySelectorAll('.deck-open').forEach(button => {
  button.addEventListener('click', () => deckDialog.showModal());
});
