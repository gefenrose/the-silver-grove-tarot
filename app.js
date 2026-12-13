import { deck } from './deck.js';

import { localizeCard } from './deck-he.js';
import { spreads, translations } from './locale.js?v=8';
import { lenses, generalLens } from './reading-content.js?v=4';
import { hebrewLenses, hebrewGeneralLens } from './reading-he.js?v=4';
import { composeReading } from './reading-compose.js?v=1';
import { localizeQuestion, selectQuestions } from './reflection-questions.js?v=5';

const byId = id => document.getElementById(id);
const form = byId('spread-form');
const welcome = byId('welcome');
const resultSection = byId('your-cards');
const layout = byId('card-layout');
const cardDialog = byId('card-dialog');
const deckDialog = byId('deck-dialog');
const status = byId('reading-status');
const progress = byId('model-progress');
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
const copy = key => translations[language][key];

let draw;
let worker;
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
  const { lensIndex, emphasis, seed, question } = readingSelection;
  const lens = language === 'he' ? hebrewLenses[lensIndex] ?? hebrewGeneralLens : lenses[lensIndex] ?? generalLens;
  const { paragraphs } = composeReading({
    kind: draw.key,
    cards,
    lensIndex,
    emphasis,
    question: draw.question,
    language,
    lensOpening: lens.opening,
    seed,
  });
  interpretation.replaceChildren(
    ...paragraphs.map(text => element('p', '', text)),
    element('h3', 'reflection-label', copy('reflection')),
    element('p', 'reflection-question', localizeQuestion(question, language)),
  );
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
    if (readingSelection) renderReading(cards);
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
  progress.hidden = true;
  readButton.disabled = false;
  cancelButton.hidden = true;
}

function stopWorker() {
  worker?.terminate();
  worker = undefined;
}

function reset(destination = 'spread-heading') {
  if (busy) stopWorker();
  setIdle();
  draw = undefined;
  readingSelection = undefined;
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

function handleWorkerMessage({ data }) {
  if (!busy) return;

  switch (data.type) {
    case 'progress': {
      if (data.percent != null) {
        progress.hidden = false;
        progress.value = data.percent;
      }
      break;
    }
    case 'generating':
      progress.hidden = true;
      setStatus('connecting');
      break;
    case 'complete':
      setIdle('ready');
      try {
        localStorage.setItem(modelReadyKey, 'yes');
      } catch {
        // The cache check still finds the stored model.
      }
      status.classList.add('sr-only');
      readButton.hidden = true;
      modelNote.hidden = true;
      readingSelection = {
        lensIndex: data.selection.lensIndex,
        emphasis: data.selection.emphasis,
        seed: Math.floor(Math.random() * 2 ** 32),
        question: selectQuestions(draw.key, data.selection.lensIndex)[0],
      };
      renderReading(displayCards());
      break;
    case 'error':
      handleWorkerError();
      break;
  }
}

function handleWorkerError() {
  stopWorker();
  setIdle('failed');
  readButtonKey = 'retry';
  readButton.textContent = copy(readButtonKey);
  if (draw) {
    // Without the model, still offer a full reading of the cards, without topic matching.
    readingSelection = {
      lensIndex: -1,
      emphasis: -1,
      seed: Math.floor(Math.random() * 2 ** 32),
      question: selectQuestions(draw.key, -1)[0],
    };
    renderReading(displayCards());
  }
}

const downloadDialog = byId('download-dialog');
const modelReadyKey = 'silver-grove-model-ready';

async function modelIsStored() {
  try {
    if (localStorage.getItem(modelReadyKey) === 'yes') return true;
  } catch {
    // Fall through to the cache check.
  }
  try {
    return 'caches' in self && await caches.has('transformers-cache');
  } catch {
    return false;
  }
}

async function requestReading() {
  if (!draw || busy) return;
  if (worker || await modelIsStored()) {
    startReading();
    return;
  }
  downloadDialog.returnValue = '';
  downloadDialog.showModal();
}

downloadDialog.addEventListener('close', () => {
  if (downloadDialog.returnValue === 'confirm') startReading();
  else readButton.focus();
});

function startReading() {
  if (!draw || busy) return;
  interpretation.replaceChildren();
  busy = true;
  setStatus('loading');
  readButton.disabled = true;
  cancelButton.hidden = false;
  try {
    if (!worker) {
      worker = new Worker(new URL('./reading-worker.js?v=4', import.meta.url), { type: 'module' });
      worker.onmessage = handleWorkerMessage;
      worker.onerror = handleWorkerError;
      worker.onmessageerror = handleWorkerError;
    }
    const { question, cards } = draw;
    const inputLanguage = /\p{Script=Hebrew}/u.test(question) || (!question && language === 'he') ? 'he' : 'en';
    const meanings = cards.map(card => {
      const localized = localizeCard(card, inputLanguage);
      return card.isReversed ? localized.reversed : localized.upright;
    });
    worker.postMessage({ question, meanings, inputLanguage });
    timer = setTimeout(handleWorkerError, 3 * 60 * 1000);
  } catch {
    handleWorkerError();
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
readButton.addEventListener('click', requestReading);
cancelButton.addEventListener('click', () => {
  stopWorker();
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
