'use strict';

const PROVIDERS = {
  gemini: {
    name: 'Gemini (Google)',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
    model: 'gemini-3.5-flash'
  },
  groq: {
    name: 'Groq',
    endpoint: 'https://api.groq.com/openai/v1/chat/completions',
    model: 'llama-3.1-8b-instant'
  },
  openai: {
    name: 'OpenAI',
    endpoint: 'https://api.openai.com/v1/chat/completions',
    model: 'gpt-4o-mini'
  }
};

const DEFAULT_PROVIDER = 'gemini';

function getProvider(key) {
  const normalized = String(key || DEFAULT_PROVIDER).trim().toLowerCase();
  const provider = PROVIDERS[normalized];
  if (!provider) {
    throw new Error(`Unsupported LLM provider: "${key}". Expected one of: ${Object.keys(PROVIDERS).join(', ')}`);
  }
  return { key: normalized, ...provider };
}

module.exports = {
  PROVIDERS,
  DEFAULT_PROVIDER,
  getProvider
};
