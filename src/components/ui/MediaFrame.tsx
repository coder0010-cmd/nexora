import { useState } from 'react';
import { INTERACTIVE_PREVIEWS } from '../../data/interactivePreviews';
import type { MediaAsset } from '../../types/content';
import { InteractiveProjectPreview } from '../lab/InteractiveProjectPreview';

interface MediaFrameProps {
  asset: MediaAsset;
  className?: string;
  aspectClass?: string;
  hoverZoom?: boolean;
  vignette?: boolean;
  priority?: boolean;
  topRightTag?: string;
}

export function MediaFrame({
  asset,
  className = '',
  aspectClass = 'aspect-[16/9]',
  hoverZoom = true,
  vignette = true,
  priority = false,
  topRightTag,
}: MediaFrameProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === asset.src;
  const interactiveConfig = INTERACTIVE_PREVIEWS[asset.id];

  if (interactiveConfig && !hasError) {
    return (
      <InteractiveProjectPreview
        asset={asset}
        config={interactiveConfig}
        topRightTag={topRightTag}
        aspectClass={aspectClass}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0c0d10] ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={asset.src}
          alt={asset.alt}
          loading="eager"
          decoding={priority ? 'sync' : 'async'}
          onError={() => setFailedSrc(asset.src)}
          style={{ objectPosition: asset.focalPoint ?? 'center center' }}
          className={`nx-platinum-img h-full w-full object-cover transition-all duration-700 ease-out ${
            hoverZoom ? 'group-hover:scale-[1.035]' : ''
          }`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(216,220,227,0.22),#060608_75%)] p-6 pt-14 text-center">
          <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#d8dce3] uppercase">
            Visual Frame Unavailable
          </span>
          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#9399a6]">
            {asset.alt}
          </p>
        </div>
      )}

      {vignette && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608]/85 via-[#060608]/15 to-transparent"
        />
      )}
      {topRightTag && (
        <span className="pointer-events-none absolute top-3.5 right-3.5 z-10 rounded-full border border-[#c8ced8]/20 bg-[#060608]/75 px-3 py-1 font-mono-tech text-[10px] tracking-[0.14em] text-[#c8ced8] uppercase backdrop-blur-md">
          {topRightTag}
        </span>
      )}
    </div>
  );
}
