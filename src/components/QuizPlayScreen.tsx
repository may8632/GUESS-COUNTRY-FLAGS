import { ArrowRight, CheckCircle2, Pause, RotateCcw, Volume2, VolumeX, XCircle } from 'lucide-react';
import type { AnswerDisplayMode, AnswerRecord, QuizQuestion } from '../game/rules';
import { FlagPhotoFrame } from './FlagPhotoFrame';

interface QuizPlayScreenProps {
  question: QuizQuestion;
  totalQuestions: number;
  score: number;
  streak: number;
  displayMode: AnswerDisplayMode;
  selectedIso2: string | null;
  history: readonly AnswerRecord[];
  muted: boolean;
  onSelectOption: (iso2: string) => void;
  onNext: () => void;
  onToggleMute: () => void;
  onPause: () => void;
  onRestart: () => void;
}

export function QuizPlayScreen({
  question,
  totalQuestions,
  score,
  streak,
  displayMode,
  selectedIso2,
  history,
  muted,
  onSelectOption,
  onNext,
  onToggleMute,
  onPause,
  onRestart,
}: QuizPlayScreenProps) {
  const isRevealed = selectedIso2 !== null;
  const isCorrect = isRevealed && selectedIso2 === question.target.iso2;
  const isLastQuestion = question.index + 1 >= totalQuestions;

  return (
    <main className="min-h-screen w-full flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-4 sm:py-6 max-w-6xl mx-auto">
      {/* Compact Game HUD Header */}
      <header className="w-full space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          {/* Live Telemetry Readout (Zero-pill unboxed tabular typography) */}
          <div className="flex items-center gap-3 sm:gap-5 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap">
                题号 Flag
              </span>
              <span
                data-testid="hud-round"
                className="font-mono-tabular text-base sm:text-2xl font-semibold text-slate-900 whitespace-nowrap"
              >
                {String(question.index + 1).padStart(2, '0')}/{totalQuestions}
              </span>
            </div>

            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
              ·
            </span>

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap">
                得分 Score
              </span>
              <span
                data-testid="hud-score"
                className="font-mono-tabular text-base sm:text-2xl font-semibold text-blue-700 whitespace-nowrap"
              >
                {score}
              </span>
            </div>

            <span aria-hidden="true" className="text-slate-300 hidden sm:inline">
              ·
            </span>

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-slate-500 whitespace-nowrap">
                连对 Streak
              </span>
              <span
                data-testid="hud-streak"
                className="font-mono-tabular text-base sm:text-2xl font-semibold text-slate-900 whitespace-nowrap"
              >
                {streak}
              </span>
            </div>
          </div>

          {/* Utility Icon Buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onToggleMute();
              }}
              aria-label={muted ? 'Unmute audio (M)' : 'Mute audio (M)'}
              title={muted ? 'Unmute (M)' : 'Mute (M)'}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onRestart();
              }}
              aria-label="Restart quiz (R)"
              title="Restart (R)"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              tabIndex={-1}
              onClick={(e) => {
                e.currentTarget.blur();
                onPause();
              }}
              aria-label="Pause quiz (Esc)"
              title="Pause (Esc)"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Pause className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Dynamic-Segment Round Progress Track */}
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${totalQuestions}, minmax(0, 1fr))` }}
          aria-hidden="true"
        >
          {Array.from({ length: totalQuestions }, (_, idx) => {
            const rec = history.find((h) => h.questionIndex === idx);
            const isCurrent = idx === question.index;
            let barClass = 'bg-slate-200';
            if (rec) {
              barClass = rec.isCorrect ? 'bg-emerald-600' : 'bg-rose-600';
            } else if (isCurrent) {
              barClass = 'bg-blue-700';
            }
            return <span key={idx} className={`h-1.5 rounded-full transition-colors ${barClass}`} />;
          })}
        </div>
      </header>

      {/* Main Centered Playfield */}
      <section className="my-auto py-5 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
        {/* Left: Flag Photograph */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div data-testid="flag-photo-stage">
            <FlagPhotoFrame
              iso2={question.target.iso2}
              alt={
                isRevealed
                  ? `${question.target.zh} (${question.target.en}) flag photograph`
                  : `Flag photograph ${question.index + 1} of ${totalQuestions}`
              }
              size="hero"
            />
          </div>

          <div className="flex items-center justify-between px-1 text-xs text-slate-500">
            <span>这是哪个国家的国旗？ · Which country&apos;s flag is this?</span>
            <span className="font-mono-tabular whitespace-nowrap shrink-0">
              {question.target.regionZh} · {question.target.regionEn}
            </span>
          </div>
        </div>

        {/* Right: 4 Chinese Answer Choices & Reveal Card */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 gap-3"
            role="group"
            aria-label="Country answer choices"
          >
            {question.options.map((option, idx) => {
              const isTarget = option.iso2 === question.target.iso2;
              const isSelected = option.iso2 === selectedIso2;

              let buttonClasses =
                'border-slate-200 bg-white text-slate-900 hover:border-blue-500 hover:bg-blue-50/40';
              let statusText: string | null = null;

              if (isRevealed) {
                if (isTarget) {
                  buttonClasses = 'border-emerald-600 bg-emerald-50 text-emerald-950';
                  statusText = isSelected ? '正确' : '答案';
                } else if (isSelected) {
                  buttonClasses = 'border-rose-600 bg-rose-50 text-rose-950';
                  statusText = '错误';
                } else {
                  buttonClasses = 'border-slate-200 bg-slate-50/80 text-slate-400';
                }
              }

              return (
                <button
                  key={option.iso2}
                  type="button"
                  disabled={isRevealed}
                  onClick={() => onSelectOption(option.iso2)}
                  data-option-iso={option.iso2}
                  aria-label={`${idx + 1}. ${option.zh} ${option.en}`}
                  className={`group relative flex min-h-[76px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:cursor-default ${buttonClasses}`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="font-mono-tabular inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                          {idx + 1}
                        </span>
                        <span className="text-xl sm:text-2xl font-bold tracking-tight truncate">
                          {option.zh}
                        </span>
                      </div>

                      {isRevealed && isTarget && (
                        <span className="inline-flex items-center gap-1 shrink-0 text-xs font-semibold text-emerald-700">
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>{statusText}</span>
                        </span>
                      )}

                      {isRevealed && isSelected && !isTarget && (
                        <span className="inline-flex items-center gap-1 shrink-0 text-xs font-semibold text-rose-700">
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>{statusText}</span>
                        </span>
                      )}
                    </div>

                    {(displayMode === 'bilingual' || isRevealed) && (
                      <p className="mt-1 pl-8 text-xs text-slate-500 truncate">
                        {option.pinyin} · {option.en}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Immediate Answer Reveal Card */}
          {isRevealed ? (
            <div
              data-testid="answer-reveal-card"
              className={`rounded-xl border p-4 sm:p-5 bg-white transition-opacity ${
                isCorrect ? 'border-emerald-300' : 'border-rose-300'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-5 w-5 text-rose-700 shrink-0" aria-hidden="true" />
                    )}
                    <span
                      className={`text-sm font-bold ${
                        isCorrect ? 'text-emerald-800' : 'text-rose-800'
                      }`}
                    >
                      {isCorrect ? '回答正确！ · Correct!' : '回答有误 · Incorrect'}
                    </span>
                  </div>

                  <p className="text-lg font-bold text-slate-900">
                    {question.target.zh}
                    <span className="ml-2 text-sm font-medium text-slate-600">
                      {question.target.pinyin} · {question.target.en}
                    </span>
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-500 whitespace-nowrap">
                  首都：{question.target.capitalZh} · {question.target.capitalEn}
                </span>
              </div>

              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                {question.target.noteZh}
                <span className="block text-xs text-slate-500 mt-0.5">{question.target.noteEn}</span>
              </p>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  data-testid="next-flag-btn"
                  onClick={onNext}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  <span>{isLastQuestion ? '查看最终成绩 · View Results' : '下一题 · Next Flag'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-slate-200/90 bg-white/80 px-4 py-3.5 text-xs text-slate-500">
              点击上方中文国名或按键盘数字键 1–4 作答 · Select a Chinese country name or press keys 1–4.
            </div>
          )}
        </div>
      </section>

      {/* Quiet Bottom Keyboard Hint */}
      <footer className="text-center text-xs text-slate-500 pt-2">
        <span>1–4 Select</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Enter Next</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>M Mute</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Esc Pause</span>
      </footer>
    </main>
  );
}
