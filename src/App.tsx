import { useCallback, useEffect, useMemo, useState } from 'react';
import { COUNTRIES } from './game/countries';
import {
  DEFAULT_QUIZ_LENGTH,
  buildQuizQuestions,
  computeQuizSummary,
  evaluateAnswer,
  type AnswerDisplayMode,
  type AnswerRecord,
  type GameStatus,
  type QuizCountOption,
  type QuizQuestion,
  type RegionFilter,
} from './game/rules';
import { PauseModal } from './components/PauseModal';
import { QuizPlayScreen } from './components/QuizPlayScreen';
import { ResultsScreen } from './components/ResultsScreen';
import { TitleScreen } from './components/TitleScreen';
import {
  playCorrectSound,
  playFinishFanfare,
  playStartChime,
  playWrongSound,
} from './utils/sound';

function bestScoreKey(count: QuizCountOption): string {
  return `flag_atlas_best_score_v2_${count}`;
}

function readBestScore(count: QuizCountOption): number {
  try {
    const raw = window.localStorage.getItem(bestScoreKey(count));
    const parsed = raw ? Number.parseInt(raw, 10) : 0;
    return Number.isFinite(parsed) && parsed > 0 ? Math.min(parsed, count) : 0;
  } catch {
    return 0;
  }
}

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [region, setRegion] = useState<RegionFilter>('all');
  const [displayMode, setDisplayMode] = useState<AnswerDisplayMode>('bilingual');
  const [quizCount, setQuizCount] = useState<QuizCountOption>(DEFAULT_QUIZ_LENGTH);
  const [muted, setMuted] = useState<boolean>(false);

  const [status, setStatus] = useState<GameStatus>(() =>
    shouldAutostart() ? 'playing' : 'title',
  );
  const [questions, setQuestions] = useState<QuizQuestion[]>(() =>
    buildQuizQuestions(COUNTRIES, 'all', DEFAULT_QUIZ_LENGTH),
  );
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedIso2, setSelectedIso2] = useState<string | null>(null);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [history, setHistory] = useState<AnswerRecord[]>([]);
  const [bestEverScore, setBestEverScore] = useState<number>(() =>
    readBestScore(DEFAULT_QUIZ_LENGTH),
  );

  // Sync game state to document.body.dataset.state for predictable state inspection
  useEffect(() => {
    document.body.dataset.state = status;
  }, [status]);

  const handleChangeQuizCount = useCallback((nextCount: QuizCountOption) => {
    setQuizCount(nextCount);
    setBestEverScore(readBestScore(nextCount));
  }, []);

  const startQuiz = useCallback(
    (targetRegion: RegionFilter = region, targetCount: QuizCountOption = quizCount) => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      const nextDeck = buildQuizQuestions(COUNTRIES, targetRegion, targetCount);
      setQuestions(nextDeck);
      setCurrentIndex(0);
      setSelectedIso2(null);
      setScore(0);
      setStreak(0);
      setBestStreak(0);
      setHistory([]);
      setBestEverScore(readBestScore(targetCount));
      setStatus('playing');
      playStartChime(muted);
    },
    [muted, quizCount, region],
  );

  const currentQuestion = questions[currentIndex] ?? questions[0];

  const handleSelectOption = useCallback(
    (iso2: string) => {
      if (status !== 'playing' || selectedIso2 !== null || !currentQuestion) {
        return;
      }

      const result = evaluateAnswer(currentQuestion, iso2, score, streak, bestStreak);
      setSelectedIso2(iso2);
      setScore(result.nextScore);
      setStreak(result.nextStreak);
      setBestStreak(result.nextBestStreak);
      setHistory((prev) => [...prev, result.record]);

      if (result.isCorrect) {
        playCorrectSound(muted);
      } else {
        playWrongSound(muted);
      }
    },
    [bestStreak, currentQuestion, muted, score, selectedIso2, status, streak],
  );

  const handleNext = useCallback(() => {
    if (status !== 'playing' || selectedIso2 === null) {
      return;
    }

    if (currentIndex + 1 >= questions.length) {
      setStatus('gameover');
      playFinishFanfare(muted);
      if (score > bestEverScore) {
        setBestEverScore(score);
        try {
          window.localStorage.setItem(bestScoreKey(quizCount), String(score));
        } catch {
          // Ignore storage quota errors
        }
      }
      return;
    }

    setCurrentIndex((prev) => prev + 1);
    setSelectedIso2(null);
  }, [bestEverScore, currentIndex, muted, questions.length, quizCount, score, selectedIso2, status]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => !prev);
  }, []);

  // Global keyboard shortcuts for crisp accessibility and rapid play
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === 'm') {
        event.preventDefault();
        setMuted((prev) => !prev);
        return;
      }

      if (status === 'title') {
        if (event.key === 'Enter' || event.key === ' ') {
          const activeTag = document.activeElement?.tagName.toLowerCase();
          if (activeTag !== 'button' || document.activeElement?.hasAttribute('data-start')) {
            event.preventDefault();
            startQuiz();
          }
        }
        return;
      }

      if (status === 'gameover') {
        if (event.key === 'Enter' || event.key === ' ') {
          const activeTag = document.activeElement?.tagName.toLowerCase();
          if (activeTag !== 'button' || document.activeElement?.hasAttribute('data-start')) {
            event.preventDefault();
            startQuiz();
          }
        }
        return;
      }

      if (status === 'paused') {
        if (event.key === 'Escape' || key === 'p') {
          event.preventDefault();
          setStatus('playing');
        }
        return;
      }

      if (status === 'playing') {
        if (event.key === 'Escape' || key === 'p') {
          event.preventDefault();
          setStatus('paused');
          return;
        }
        if (key === 'r') {
          event.preventDefault();
          startQuiz();
          return;
        }

        if (selectedIso2 === null && currentQuestion) {
          if (key === '1' || key === '2' || key === '3' || key === '4') {
            const optionIdx = Number.parseInt(key, 10) - 1;
            const option = currentQuestion.options[optionIdx];
            if (option) {
              event.preventDefault();
              handleSelectOption(option.iso2);
            }
          }
        } else if (selectedIso2 !== null) {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            handleNext();
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentQuestion, handleNext, handleSelectOption, selectedIso2, startQuiz, status]);

  const summary = useMemo(
    () => computeQuizSummary(history, bestStreak),
    [bestStreak, history],
  );

  return (
    <div className="atlas-grid-bg min-h-screen w-full text-slate-900">
      {status === 'title' && (
        <TitleScreen
          region={region}
          displayMode={displayMode}
          quizCount={quizCount}
          muted={muted}
          onChangeRegion={setRegion}
          onChangeDisplayMode={setDisplayMode}
          onChangeQuizCount={handleChangeQuizCount}
          onToggleMute={handleToggleMute}
          onStart={() => startQuiz(region, quizCount)}
        />
      )}

      {(status === 'playing' || status === 'paused') && currentQuestion && (
        <QuizPlayScreen
          question={currentQuestion}
          totalQuestions={questions.length}
          score={score}
          streak={streak}
          displayMode={displayMode}
          selectedIso2={selectedIso2}
          history={history}
          muted={muted}
          onSelectOption={handleSelectOption}
          onNext={handleNext}
          onToggleMute={handleToggleMute}
          onPause={() => setStatus('paused')}
          onRestart={() => startQuiz(region, quizCount)}
        />
      )}

      {status === 'paused' && (
        <PauseModal
          currentRound={currentIndex + 1}
          totalQuestions={questions.length}
          score={score}
          onResume={() => setStatus('playing')}
          onRestart={() => startQuiz(region, quizCount)}
          onQuitToTitle={() => setStatus('title')}
        />
      )}

      {status === 'gameover' && (
        <ResultsScreen
          summary={summary}
          records={history}
          bestEverScore={bestEverScore}
          onPlayAgain={() => startQuiz(region, quizCount)}
          onBackToTitle={() => setStatus('title')}
        />
      )}
    </div>
  );
}
