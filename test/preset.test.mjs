// node --test test/preset.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
require('../engine.js');
const preset = require('../preset.js');
const live = require('../live.js');

const CHECK = /\b(?:criminal record|vulnerable sector|police check|security clearance|background check|work permit|right to work|driver's abstract)\b/i;

test('a normal URL does not seed a preparation', () => {
  const records = [{ id: 'keep' }];
  assert.equal(preset.apply(records, ''), null);
  assert.equal(preset.apply(records, '?v=18'), null);
  assert.equal(preset.apply(records, '?preset=someone-else'), null);
  assert.deepEqual(records, [{ id: 'keep' }]);
});

test('zach-middlebox seeds one Middlebox course and does not duplicate it', () => {
  const records = [{ id: 'keep' }];
  const prep = preset.apply(records, '?preset=zach-middlebox');
  assert.equal(prep.preset, 'zach-middlebox');
  assert.equal(prep.company, 'Middlebox');
  assert.equal(prep.role, 'Retail Sales Coordinator');
  assert.equal(prep.interviewAt, '2026-12-04');
  assert.equal(prep.generatedBy, 'subscription');
  assert.equal(records[0], prep);
  assert.equal(records[1].id, 'keep');
  assert.ok(prep.course.length >= 6);
  const blob = JSON.stringify(prep.course);
  for (const word of ['Middlebox', 'Vacation', 'Saltyface', 'Fishwife', 'Nordstrom', 'Erewhon', 'Ulta', 'Sephora', 'HubSpot', 'Faire', 'Vancouver']) {
    assert.match(blob, new RegExp(word));
  }
  assert.equal(prep.questions.length, prep.questionInfo.length);
  assert.ok(prep.questions.length >= 8);
  prep.questionInfo.forEach((info, i) => {
    assert.ok(info.include.length >= 2, prep.questions[i]);
    assert.ok(info.example && info.example.length <= 500, info.example);
    assert.ok(info.follow && info.follow.length <= 300);
    assert.equal(CHECK.test(prep.questions[i] + info.follow + info.example), false);
  });
  assert.equal(prep.quizItems.length, 5);
  const again = preset.apply(records, '?v=18&preset=zach-middlebox');
  assert.equal(again, prep);
  assert.equal(records.length, 2);
  const parked = [{ id: 'other' }, prep];
  prep.interviewAt = '2026-12-05';
  assert.equal(preset.apply(parked, '?preset=zach-middlebox'), prep);
  assert.equal(parked[0], prep);
  assert.equal(parked[1].id, 'other');
  assert.equal(prep.interviewAt, '2026-12-04');
});

test('the spoken interview uses the preset questions, a specific follow-up, and the example offline', () => {
  const prep = preset.build();
  const session = live.createSession(prep, { provider: false });
  assert.equal(session.generic, true);
  assert.equal(session.questions.length >= 5 && session.questions.length <= 6, true);
  assert.match(session.questions[0], /Middlebox/);
  assert.match(session.note, /written for this job/i);
  assert.match(session.questions.join(' '), /prospect list|buyer|sample|Vancouver/);
  const thin = live.applyAnswer(session, 'I am not sure yet.');
  assert.equal(thin.effect, 'speak');
  assert.match(session.current, /selling brands into stores/);
  live.applyAnswer(session, 'I would swap in one real moment and say what I did next.');
  const solid = 'I would read the brand first, then I would list indie shops whose customers already fit, and I would write down why each one is there. I would check HubSpot before I emailed anyone, and I would date the next step so the team can see it.';
  while (session.phase !== 'review') {
    const result = live.applyAnswer(session, solid);
    assert.equal(result.ok, true, result.reason);
  }
  assert.equal(session.answers.length, session.questions.length);
  assert.match(session.debrief.items[0].stronger, /Middlebox/);
  assert.match(session.debrief.overall, /practice/i);
  assert.equal(CHECK.test(JSON.stringify(session.debrief)), false);
});

test('a preparation without preset lines keeps the generic follow-up', () => {
  const session = live.createSession({
    role: 'Store associate',
    questions: ['What made you want to apply for the store associate job?']
  }, { provider: false });
  live.applyAnswer(session, 'I helped.');
  assert.equal(session.current, 'Say a bit more about what you yourself did, in that real moment.');
  assert.match(session.note, /from the ad, not a live interviewer/);
});
