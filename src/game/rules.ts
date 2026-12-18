import { CountryEntry, CountryRegion } from './countries';

export const DEFAULT_QUIZ_LENGTH = 15;
export const QUIZ_LENGTH = DEFAULT_QUIZ_LENGTH;
export type QuizCountOption = 10 | 15;
export const OPTIONS_PER_QUESTION = 4;

export type RegionFilter = 'all' | CountryRegion;
export type AnswerDisplayMode = 'bilingual' | 'chinese-only';
export type GameStatus = 'title' | 'playing' | 'paused' | 'gameover';

export interface QuizQuestion {
  index: number;
  target: CountryEntry;
  options: readonly CountryEntry[];
}

export interface AnswerRecord {
  questionIndex: number;
  target: CountryEntry;
  selectedIso2: string;
  isCorrect: boolean;
}

export interface QuizSummary {
  total: number;
  correctCount: number;
  accuracyPercent: number;
  bestStreak: number;
  gradeZh: string;
  gradeEn: string;
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterCountriesByRegion(
  countries: readonly CountryEntry[],
  region: RegionFilter,
): CountryEntry[] {
  if (region === 'all') {
    return [...countries];
  }
  return countries.filter((country) => country.region === region);
}

export function buildQuizQuestions(
  countries: readonly CountryEntry[],
  region: RegionFilter,
  count: number = QUIZ_LENGTH,
  rng: () => number = Math.random,
): QuizQuestion[] {
  const regionalPool = filterCountriesByRegion(countries, region);
  const targetPool = regionalPool.length >= count ? regionalPool : [...countries];
  const selectedTargets = shuffleArray(targetPool, rng).slice(0, Math.min(count, targetPool.length));

  return selectedTargets.map((target, index) => {
    const sameRegionDistractors = regionalPool.filter((c) => c.iso2 !== target.iso2);
    const fallbackDistractors = countries.filter(
      (c) => c.iso2 !== target.iso2 && !sameRegionDistractors.some((sr) => sr.iso2 === c.iso2),
    );

    const distractorCandidates = [
      ...shuffleArray(sameRegionDistractors, rng),
      ...shuffleArray(fallbackDistractors, rng),
    ];

    const distractors = distractorCandidates.slice(0, OPTIONS_PER_QUESTION - 1);
    const options = shuffleArray([target, ...distractors], rng);

    return {
      index,
      target,
      options,
    };
  });
}

export interface EvaluateAnswerResult {
  isCorrect: boolean;
  nextScore: number;
  nextStreak: number;
  nextBestStreak: number;
  record: AnswerRecord;
}

export function evaluateAnswer(
  question: QuizQuestion,
  selectedIso2: string,
  currentScore: number,
  currentStreak: number,
  bestStreak: number,
): EvaluateAnswerResult {
  const isCorrect = question.target.iso2 === selectedIso2;
  const nextScore = isCorrect ? currentScore + 1 : currentScore;
  const nextStreak = isCorrect ? currentStreak + 1 : 0;
  const nextBestStreak = Math.max(bestStreak, nextStreak);

  return {
    isCorrect,
    nextScore,
    nextStreak,
    nextBestStreak,
    record: {
      questionIndex: question.index,
      target: question.target,
      selectedIso2,
      isCorrect,
    },
  };
}

export function computeQuizSummary(
  records: readonly AnswerRecord[],
  bestStreak: number,
): QuizSummary {
  const total = records.length;
  const correctCount = records.filter((r) => r.isCorrect).length;
  const accuracyPercent = total === 0 ? 0 : Math.round((correctCount / total) * 100);

  let gradeZh = '继续加油';
  let gradeEn = 'Keep Exploring';

  if (accuracyPercent === 100) {
    gradeZh = '环球旗帜大师';
    gradeEn = 'Perfect Atlas Master';
  } else if (accuracyPercent >= 80) {
    gradeZh = '地理达人';
    gradeEn = 'Sharp Cartographer';
  } else if (accuracyPercent >= 60) {
    gradeZh = '世界旅者';
    gradeEn = 'World Traveler';
  } else if (accuracyPercent >= 40) {
    gradeZh = '初识国旗';
    gradeEn = 'Atlas Apprentice';
  }

  return {
    total,
    correctCount,
    accuracyPercent,
    bestStreak,
    gradeZh,
    gradeEn,
  };
}
