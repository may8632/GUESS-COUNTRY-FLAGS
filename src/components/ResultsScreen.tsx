import { CheckCircle2, Home, RotateCcw, XCircle } from 'lucide-react';
import type { AnswerRecord, QuizSummary } from '../game/rules';
import { FlagPhotoFrame } from './FlagPhotoFrame';

interface ResultsScreenProps {
  summary: QuizSummary;
  records: readonly AnswerRecord[];
  bestEverScore: number;
  onPlayAgain: () => void;
  onBackToTitle: () => void;
}

export function ResultsScreen({
  summary,
  records,
  bestEverScore,
  onPlayAgain,
  onBackToTitle,
}: ResultsScreenProps) {
  return (
    <main className="min-h-screen w-full px-4 sm:px-8 lg:px-12 py-6 sm:py-10 max-w-6xl mx-auto flex flex-col justify-between gap-8">
      <div className="space-y-6">
        {/* Top Summary Header */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-blue-700">
                {summary.total}-Flag Challenge Complete · {summary.total === 15 ? '十五' : '十'}题挑战完成
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
                style={{ textWrap: 'balance' }}
              >
                {summary.gradeZh} · {summary.gradeEn}
              </h1>
              <p className="text-sm text-slate-600">
                历史最佳成绩 Best Score: <span className="font-mono-tabular font-semibold text-slate-900">{bestEverScore} / {summary.total}</span>
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                <span className="block text-[11px] font-semibold text-slate-500">
                  Score · 得分
                </span>
                <span
                  data-testid="final-score"
                  className="font-mono-tabular mt-1 block text-2xl sm:text-3xl font-bold text-blue-700"
                >
                  {summary.correctCount}/{summary.total}
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                <span className="block text-[11px] font-semibold text-slate-500">
                  Accuracy · 正确率
                </span>
                <span className="font-mono-tabular mt-1 block text-2xl sm:text-3xl font-bold text-slate-900">
                  {summary.accuracyPercent}%
                </span>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-center">
                <span className="block text-[11px] font-semibold text-slate-500">
                  Best Streak · 连对
                </span>
                <span className="font-mono-tabular mt-1 block text-2xl sm:text-3xl font-bold text-slate-900">
                  {summary.bestStreak}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-start="true"
              onClick={onPlayAgain}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Play Again · 再来一局</span>
            </button>

            <button
              type="button"
              onClick={onBackToTitle}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              <Home className="h-4 w-4" aria-hidden="true" />
              <span>Title Screen · 更换题库</span>
            </button>
          </div>
        </section>

        {/* Flag Review Grid */}
        <section className="space-y-3" aria-label={`Review of all ${summary.total} flags`}>
          <h2 className="font-display text-lg font-bold text-slate-900">
            {summary.total} Flag Review · {summary.total === 15 ? '十五' : '十'}题复盘
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {records.map((rec) => (
              <div
                key={rec.target.iso2}
                data-testid={`review-card-${rec.questionIndex}`}
                className={`rounded-xl border bg-white p-3 flex flex-col gap-2.5 ${
                  rec.isCorrect ? 'border-slate-200' : 'border-rose-300 bg-rose-50/30'
                }`}
              >
                <FlagPhotoFrame
                  iso2={rec.target.iso2}
                  alt={`${rec.target.zh} (${rec.target.en}) flag`}
                  size="thumb"
                />

                <div className="space-y-0.5">
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-base font-bold text-slate-900 truncate">
                      {rec.target.zh}
                    </span>
                    {rec.isCorrect ? (
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-700 shrink-0"
                        aria-label="Correct"
                      />
                    ) : (
                      <XCircle
                        className="h-4 w-4 text-rose-700 shrink-0"
                        aria-label="Incorrect"
                      />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {rec.target.pinyin} · {rec.target.en}
                  </p>
                  <p className="text-[11px] font-medium text-slate-500 truncate">
                    首都：{rec.target.capitalZh}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="text-center text-xs text-slate-500 pt-2">
        <span>Enter / Space Play Again</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>{summary.total} Country Flags · 中文国名学习</span>
      </footer>
    </main>
  );
}
