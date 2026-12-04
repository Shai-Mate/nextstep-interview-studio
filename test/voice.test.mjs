// node --test test/voice.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const voice = require('../voice.js');
const provider = require('../provider.js');

test('an OpenAI key is recognised and never copied into an export', () => {
  assert.equal(voice.keyKind(''), '');
  assert.equal(voice.keyKind('sk-short'), '');
  assert.equal(voice.keyKind('sk-test-key-1234567890abcd'), 'openai');
  assert.equal(voice.keyKind('sk-or-' + 'a'.repeat(20)), 'openrouter');
  assert.equal(voice.keyKind('sk-ant-' + 'a'.repeat(20)), 'anthropic');
  assert.equal(voice.keyKind('AIza' + 'b'.repeat(20)), 'gemini');
  const pub = provider.publicPrefs({ provider: 'none', apiKey: 'sk-test-key-1234567890abcd', towerSecret: 'nope' });
  assert.equal(JSON.stringify(pub).includes('sk-test-key'), false);
  assert.equal(JSON.stringify(pub).includes('nope'), false);
});

test('the realtime session listens hands-free and reacts to what was said', () => {
  const prep = {
    role: 'Retail Sales Coordinator',
    company: 'Middlebox',
    job: 'Cold outreach, HubSpot, Faire, samples, and the first Vancouver hire.',
    questions: ['Why Middlebox?']
  };
  const config = voice.sessionConfig(prep);
  assert.equal(config.model, 'gpt-realtime-2.1');
  assert.equal(config.audio.output.voice, 'marin');
  assert.equal(config.audio.input.turn_detection.type, 'semantic_vad');
  assert.equal(config.tools[0].name, 'mark_topic_covered');
  assert.equal(config.tools[0].parameters.properties.topic_id.enum.indexOf('prospect-lists') >= 0, true);
  assert.match(config.instructions, /Middlebox/);
  assert.match(config.instructions, /HubSpot/);
  assert.match(config.instructions, /Fishwife/);
  assert.match(config.instructions, /mark_topic_covered/);
  assert.match(config.instructions, /That is the end of our practice/);
  assert.equal(config.instructions.includes('\u2014'), false);
  assert.equal(voice.silenceReady(1000, 1000 + voice.SILENCE_MS, voice.SILENCE_MS), true);
  assert.equal(voice.silenceReady(1000, 1000 + voice.SILENCE_MS - 1, voice.SILENCE_MS), false);

  const state = voice.createVoiceState();
  voice.applyVoiceEvent(state, { type: 'response.output_audio_transcript.done', transcript: 'What made you want the job at Middlebox?' });
  voice.applyVoiceEvent(state, { type: 'user.transcript', transcript: 'I want to learn sell-in for Fishwife.' });
  voice.applyVoiceEvent(state, { type: 'response.output_audio_transcript.done', transcript: 'You mentioned Fishwife. How would you build their prospect list?' });
  voice.applyVoiceEvent(state, { type: 'response.done' });
  assert.match(state.say, /Fishwife/);
  assert.match(state.answers[0].answer, /Fishwife/);
  assert.equal(state.phase, 'listen');
  voice.applyVoiceEvent(state, { type: 'response.output_audio_transcript.done', transcript: 'That is the end of our practice.' });
  const review = voice.applyVoiceEvent(state, { type: 'response.done' });
  assert.equal(review.effect, 'review');
  assert.match(state.debrief.overall, /end of our practice/i);
  assert.equal(state.debrief.items.length, 1);
});
