import { useState } from 'react';
import { Play, Volume2, VolumeX } from 'lucide-react';
import type { AnswerDisplayMode, QuizCountOption, RegionFilter } from '../game/rules';
import { FlagPhotoFrame } from './FlagPhotoFrame';

interface TitleScreenProps {
  region: RegionFilter;
  displayMode: AnswerDisplayMode;
  quizCount: QuizCountOption;
  muted: boolean;
  onChangeRegion: (region: RegionFilter) => void;
  onChangeDisplayMode: (mode: AnswerDisplayMode) => void;
  onChangeQuizCount: (count: QuizCountOption) => void;
  onToggleMute: () => void;
  onStart: () => void;
}

const REGION_OPTIONS: readonly { id: RegionFilter; zh: string; en: string }[] = [
  { id: 'all', zh: '全球精选', en: 'All World' },
  { id: 'asia-pacific', zh: '亚太地区', en: 'Asia & Pacific' },
  { id: 'europe', zh: '欧洲列国', en: 'Europe' },
  { id: 'americas-africa', zh: '美非中东', en: 'Americas & Africa' },
];

const PREVIEW_SAMPLES = [
  { iso2: 'cn', zh: '中国', pinyin: 'Zhōngguó', en: 'China' },
  { iso2: 'jp', zh: '日本', pinyin: 'Rìběn', en: 'Japan' },
  { iso2: 'fr', zh: '法国', pinyin: 'Fǎguó', en: 'France' },
  { iso2: 'br', zh: '巴西', pinyin: 'Bāxī', en: 'Brazil' },
] as const;

export function TitleScreen({
  region,
  displayMode,
  quizCount,
  muted,
  onChangeRegion,
  onChangeDisplayMode,
  onChangeQuizCount,
  onToggleMute,
  onStart,
}: TitleScreenProps) {
  const [previewIdx, setPreviewIdx] = useState(0);
  const activePreview = PREVIEW_SAMPLES[previewIdx];
  const countZh = quizCount === 15 ? '十五' : '十';

  return (
    <main className="relative min-h-screen w-full flex flex-col justify-between px-4 sm:px-8 lg:px-12 py-6 sm:py-8 max-w-6xl mx-auto">
      {/* Compact Top Utility Row (Game Shell: no website nav links) */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <svg
            viewBox="0 0 36 36"
            className="h-9 w-9 shrink-0"
            aria-hidden="true"
          >
            <rect x="2" y="2" width="32" height="32" rx="8" fill="#0F172A" />
            <circle cx="18" cy="18" r="10.5" fill="none" stroke="#38BDF8" strokeWidth="1.5" opacity="0.65" />
            <ellipse cx="18" cy="18" rx="5.2" ry="10.5" fill="none" stroke="#E2E8F0" strokeWidth="1.25" opacity="0.7" />
            <line x1="7.5" y1="18" x2="28.5" y2="18" stroke="#E2E8F0" strokeWidth="1.25" opacity="0.7" />
            <path d="M18 7.5 L18 28.5" stroke="#E2E8F0" strokeWidth="1.25" opacity="0.7" />
            <circle cx="25" cy="11" r="3" fill="#2563EB" stroke="#FFFFFF" strokeWidth="1.25" />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap">
            10 Flag Atlas · 猜国旗
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          {muted ? <VolumeX className="h-4 w-4" aria-hidden="true" /> : <Volume2 className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>

      {/* Main Hero Showcase */}
      <section className="my-auto py-6 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column: Title Lockup, Setup & Primary CTA */}
        <div className="lg:col-span-6 flex flex-col items-start gap-6">
          <div className="space-y-3">
            <p className="text-sm font-medium text-blue-700">
              {quizCount}-Round Visual Quiz · {countZh}道国旗识别挑战
            </p>
            <h1
              className="font-display font-bold tracking-tight text-slate-900 leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.5rem)', textWrap: 'balance' }}
            >
              Guess {quizCount} Country Flags with Chinese Answers
            </h1>
            <p className="text-base text-slate-600 leading-relaxed max-w-xl">
              辨认{countZh}张各国国旗实拍图，用中文选择正确国家。
              <span className="hidden sm:inline"> Identify each country flag photo and learn its Chinese name, Pinyin, and capital.</span>
            </p>
          </div>

          {/* Region & Language Settings */}
          <div className="w-full space-y-4 pt-2 border-t border-slate-200/80">
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-500">
                Region · 题目范围
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2" role="group" aria-label="Select region">
                {REGION_OPTIONS.map((opt) => {
                  const active = region === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChangeRegion(opt.id)}
                      aria-pressed={active}
                      className={`px-3 py-2.5 rounded-lg border text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        active
                          ? 'border-blue-700 bg-blue-50 text-blue-900 font-semibold'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      <span className="block text-sm leading-tight whitespace-nowrap truncate">{opt.zh}</span>
                      <span className="block text-[11px] text-slate-500 leading-tight whitespace-nowrap truncate mt-0.5">
                        {opt.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-500">
                  Answer Labels · 选项显示
                </span>
                <div className="inline-flex rounded-lg bg-slate-200/75 p-1" role="group" aria-label="Answer display mode">
                  <button
                    type="button"
                    onClick={() => onChangeDisplayMode('bilingual')}
                    aria-pressed={displayMode === 'bilingual'}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      displayMode === 'bilingual'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    中文 + Pinyin · English
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeDisplayMode('chinese-only')}
                    aria-pressed={displayMode === 'chinese-only'}
                    className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      displayMode === 'chinese-only'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    仅中文 · Chinese Only
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-500">
                  Flags · 题数
                </span>
                <div className="inline-flex rounded-lg bg-slate-200/75 p-1" role="group" aria-label="Question count">
                  <button
                    type="button"
                    onClick={() => onChangeQuizCount(10)}
                    aria-pressed={quizCount === 10}
                    className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      quizCount === 10
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    10 Flags · 十题
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeQuizCount(15)}
                    aria-pressed={quizCount === 15}
                    className={`px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                      quizCount === 15
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    15 Flags · 十五题
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-700 px-7 py-3.5 text-base font-semibold text-white shadow-sm hover:bg-blue-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Play className="h-4 w-4 fill-current" aria-hidden="true" />
              <span>Start {quizCount}-Flag Quiz · 开始猜国旗</span>
            </button>
          </div>
        </div>

        {/* Right Column: Interactive Flag Photo Centerpiece */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <FlagPhotoFrame
            iso2={activePreview.iso2}
            alt={`${activePreview.zh} (${activePreview.en}) flag photograph`}
            size="hero"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 px-1">
            <div>
              <p className="text-base font-bold text-slate-900">
                {activePreview.zh}
                <span className="ml-2 text-sm font-medium text-slate-500">
                  {activePreview.pinyin} · {activePreview.en}
                </span>
              </p>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Preview sample flags">
              {PREVIEW_SAMPLES.map((sample, idx) => (
                <button
                  key={sample.iso2}
                  type="button"
                  onClick={() => setPreviewIdx(idx)}
                  aria-label={`Preview ${sample.zh} (${sample.en}) flag`}
                  aria-pressed={idx === previewIdx}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    idx === previewIdx
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {sample.zh}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Safe-Margin Control Hint */}
      <footer className="text-center text-xs text-slate-500 pt-2">
        <span>Enter / Space Start</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Keys 1–4 Choose Answer</span>
        <span aria-hidden="true" className="mx-2">·</span>
        <span>Esc Pause</span>
      </footer>
    </main>
  );
}
