import { env, pipeline } from 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js';
import { lenses } from './reading-content.js?v=4';
import { hebrewLenses } from './reading-he.js?v=4';

const model = 'Xenova/multilingual-e5-small';
const revision = '761b726dd34fb83930e26aab4e9ac3899aa1fa78';

env.allowLocalModels = false;
env.backends.onnx.wasm.numThreads = 1;

const signals = { en: lenses, he: hebrewLenses };
const lensVectors = new Map();
let embed;

function closest(target, candidates) {
  let index = -1;
  let score = -Infinity;
  candidates.forEach((candidate, i) => {
    const match = target.reduce((total, value, j) => total + value * candidate[j], 0);
    if (match > score) {
      score = match;
      index = i;
    }
  });
  return { index, score };
}

async function loadModel() {
  if (!embed) {
    embed = await pipeline('feature-extraction', model, {
      revision,
      dtype: 'q8',
      device: 'wasm',
      progress_callback: event => {
        if (event.status === 'progress' && event.file.endsWith('.onnx') && Number.isFinite(event.progress)) {
          self.postMessage({ type: 'progress', percent: Math.min(100, event.progress) });
        }
      },
    });
  }
}

async function vectors(texts) {
  const features = await embed(texts.map(text => 'query: ' + text), { pooling: 'mean', normalize: true });
  return features.tolist();
}

self.addEventListener('message', async ({ data }) => {
  try {
    const { question, meanings, inputLanguage } = data;
    await loadModel();
    self.postMessage({ type: 'generating' });
    const focus = question || meanings.join('. ');
    const [target, ...cardVectors] = await vectors([focus, ...meanings]);
    let lensIndex = -1;
    if (question) {
      if (!lensVectors.has(inputLanguage)) {
        lensVectors.set(inputLanguage, await vectors(signals[inputLanguage].map(lens => lens.signal)));
      }
      const lensMatch = closest(target, lensVectors.get(inputLanguage));
      if (lensMatch.score >= 0.77) lensIndex = lensMatch.index;
    }
    const emphasis = closest(target, cardVectors).index;
    self.postMessage({ type: 'complete', selection: { lensIndex, emphasis } });
  } catch (error) {
    console.warn('Silver Grove AI:', error?.name || 'ModelError');
    self.postMessage({ type: 'error' });
  }
});
