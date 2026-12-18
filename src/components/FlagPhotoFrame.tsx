import { useState } from 'react';
import { Flag } from 'lucide-react';
import { getFlagAssetUrl } from '../utils/flagAssets';

interface FlagPhotoFrameProps {
  iso2: string;
  alt: string;
  size?: 'hero' | 'preview' | 'thumb';
}

export function FlagPhotoFrame({ iso2, alt, size = 'hero' }: FlagPhotoFrameProps) {
  const [hasError, setHasError] = useState(false);
  const src = getFlagAssetUrl(iso2);

  const isThumb = size === 'thumb';
  const framePadding =
    size === 'hero'
      ? 'p-3 sm:p-4 rounded-xl bg-white border border-slate-200/90 shadow-[0_18px_38px_-16px_rgba(15,23,42,0.22)]'
      : size === 'preview'
        ? 'p-2 rounded-lg bg-white border border-slate-200/90 shadow-[0_14px_28px_-14px_rgba(15,23,42,0.2)]'
        : 'rounded-lg';

  const innerRadius =
    size === 'hero'
      ? 'rounded-lg'
      : size === 'preview'
        ? 'rounded-md'
        : 'rounded-lg';

  return (
    <div className={`relative select-none ${framePadding}`}>
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden bg-slate-100 ${
          isThumb ? 'border border-slate-200/70' : 'border border-slate-200/80'
        } ${innerRadius}`}
      >
        {src && !hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover block"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500">
            <Flag className="h-7 w-7 stroke-[1.75]" aria-hidden="true" />
            <span className="text-xs font-medium uppercase tracking-wider">{iso2}</span>
          </div>
        )}

        {/* Realistic woven flag fabric texture & soft wave lighting */}
        <div
          aria-hidden="true"
          className="flag-fabric-overlay pointer-events-none absolute inset-0 opacity-75"
        />

        {/* Subtle hoist canvas edge with brass grommets for larger frames */}
        {size === 'hero' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-3.5 bg-gradient-to-r from-white/55 via-white/20 to-transparent border-r border-black/10 flex flex-col justify-between py-4 items-center"
          >
            <span className="h-2 w-2 rounded-full border border-amber-700/60 bg-amber-200/80 shadow-inner" />
            <span className="h-2 w-2 rounded-full border border-amber-700/60 bg-amber-200/80 shadow-inner" />
          </div>
        )}

        {/* Crisp inner studio edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/10"
        />
      </div>
    </div>
  );
}
