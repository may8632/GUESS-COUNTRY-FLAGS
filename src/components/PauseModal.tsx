import { Home, Play, RotateCcw } from 'lucide-react';

interface PauseModalProps {
  currentRound: number;
  totalQuestions: number;
  score: number;
  onResume: () => void;
  onRestart: () => void;
  onQuitToTitle: () => void;
}

export function PauseModal({
  currentRound,
  totalQuestions,
  score,
  onResume,
  onRestart,
  onQuitToTitle,
}: PauseModalProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4"
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl space-y-5">
        <div className="space-y-1">
          <h2 id="pause-modal-title" className="font-display text-2xl font-bold text-slate-900">
            Quiz Paused · 答题暂停
          </h2>
          <p className="text-sm text-slate-600">
            进度 Progress {currentRound} / {totalQuestions} · 当前得分 Score {score}
          </p>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            onClick={onResume}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Resume · 继续答题</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Restart {totalQuestions} Flags · 重新开始</span>
          </button>

          <button
            type="button"
            onClick={onQuitToTitle}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Title Screen · 返回首页</span>
          </button>
        </div>
      </div>
    </div>
  );
}
