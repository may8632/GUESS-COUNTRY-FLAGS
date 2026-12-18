import test from 'node:test';
import assert from 'node:assert/strict';
import { COUNTRIES } from './countries';
import {
  DEFAULT_QUIZ_LENGTH,
  OPTIONS_PER_QUESTION,
  buildQuizQuestions,
  evaluateAnswer,
  computeQuizSummary,
  type RegionFilter,
} from './rules';

test('country dataset has 51 unique countries with complete Chinese and English fields', () => {
  assert.equal(COUNTRIES.length, 51);
  const isoCodes = new Set(COUNTRIES.map((c) => c.iso2));
  assert.equal(isoCodes.size, 51);

  for (const country of COUNTRIES) {
    assert.ok(country.zh.trim().length > 0, `Missing zh for ${country.en}`);
    assert.ok(country.pinyin.trim().length > 0, `Missing pinyin for ${country.en}`);
    assert.ok(country.en.trim().length > 0, `Missing en for ${country.iso2}`);
    assert.ok(country.capitalZh.trim().length > 0, `Missing capitalZh for ${country.en}`);
    assert.ok(country.capitalEn.trim().length > 0, `Missing capitalEn for ${country.en}`);
  }
});

test('buildQuizQuestions returns 15 unique questions (and 10 when configured) with 4 unique options per region filter', () => {
  const regions: RegionFilter[] = ['all', 'asia-pacific', 'europe', 'americas-africa'];

  for (const count of [DEFAULT_QUIZ_LENGTH, 10]) {
    for (const region of regions) {
      const questions = buildQuizQuestions(COUNTRIES, region, count);
      assert.equal(questions.length, count);

      const targetIsos = new Set(questions.map((q) => q.target.iso2));
      assert.equal(targetIsos.size, count);

      for (const q of questions) {
        assert.equal(q.options.length, OPTIONS_PER_QUESTION);
        const optionIsos = new Set(q.options.map((o) => o.iso2));
        assert.equal(optionIsos.size, OPTIONS_PER_QUESTION);
        assert.ok(optionIsos.has(q.target.iso2));
        if (region !== 'all') {
          assert.equal(q.target.region, region);
        }
      }
    }
  }
});

test('evaluateAnswer increments score and streak on correct guesses and resets streak on wrong guesses', () => {
  const questions = buildQuizQuestions(COUNTRIES, 'all', DEFAULT_QUIZ_LENGTH);
  const q1 = questions[0];

  const r1 = evaluateAnswer(q1, q1.target.iso2, 0, 0, 0);
  assert.equal(r1.isCorrect, true);
  assert.equal(r1.nextScore, 1);
  assert.equal(r1.nextStreak, 1);
  assert.equal(r1.nextBestStreak, 1);

  const r2 = evaluateAnswer(questions[1], questions[1].target.iso2, r1.nextScore, r1.nextStreak, r1.nextBestStreak);
  assert.equal(r2.isCorrect, true);
  assert.equal(r2.nextScore, 2);
  assert.equal(r2.nextStreak, 2);
  assert.equal(r2.nextBestStreak, 2);

  const wrongOptionForQ3 = questions[2].options.find((o) => o.iso2 !== questions[2].target.iso2)!;
  const r3 = evaluateAnswer(questions[2], wrongOptionForQ3.iso2, r2.nextScore, r2.nextStreak, r2.nextBestStreak);
  assert.equal(r3.isCorrect, false);
  assert.equal(r3.nextScore, 2);
  assert.equal(r3.nextStreak, 0);
  assert.equal(r3.nextBestStreak, 2);
});

test('computeQuizSummary computes accuracy and grade labels cleanly for 15 flags', () => {
  const questions = buildQuizQuestions(COUNTRIES, 'all', DEFAULT_QUIZ_LENGTH);
  const allCorrect = questions.map((q) => ({
    questionIndex: q.index,
    target: q.target,
    selectedIso2: q.target.iso2,
    isCorrect: true,
  }));

  const perfect = computeQuizSummary(allCorrect, 15);
  assert.equal(perfect.total, 15);
  assert.equal(perfect.correctCount, 15);
  assert.equal(perfect.accuracyPercent, 100);
  assert.equal(perfect.gradeZh, '环球旗帜大师');

  const mixed = allCorrect.map((rec, idx) => (idx < 9 ? rec : { ...rec, isCorrect: false }));
  const pass = computeQuizSummary(mixed, 9);
  assert.equal(pass.correctCount, 9);
  assert.equal(pass.accuracyPercent, 60);
  assert.equal(pass.gradeZh, '世界旅者');
});
