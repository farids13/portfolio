"use client";

import { useEffect, useId, useRef, useState } from 'react';

import { profile } from '@/data/portfolio';
import { useI18n } from '@/hooks/useI18n';

interface DownloadCVButtonProps {
  className?: string;
}

const DownloadCVButton = ({ className = '' }: DownloadCVButtonProps) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) { return; }
    const closeOutside = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) { setOpen(false); }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative ${open ? 'z-50' : ''} ${className}`} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) { setOpen(false); }
    }}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(value => !value)}
        className="button flex w-full items-center justify-center gap-3 bg-lime-200 hover:bg-lime-300 active:bg-lime-400 text-black font-semibold py-2 px-4 rounded-full transition-colors text-center"
      >
        {t('downloadCV')}
        <svg aria-hidden="true" viewBox="0 0 16 16" className={`h-4 w-4 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m4 6 4 4 4-4" /></svg>
      </button>
      {open && (
        <div id={panelId} className="absolute bottom-full left-1/2 mb-3 w-72 max-w-[85vw] -translate-x-1/2 rounded-2xl bg-[#151d33] p-2 text-left text-white shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <a href={profile.cvUrl} download="CV_Farid_Satria_2026.docx" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-2 focus-visible:outline-lime-200">
            <span className="block text-sm font-semibold text-lime-200">{t('cvAtsTitle')}</span>
            <span className="mt-1 block text-xs leading-relaxed text-gray-300">{t('cvAtsDescription')}</span>
          </a>
          <a href="/cv/styled" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 hover:bg-white/10 focus-visible:bg-white/10 focus-visible:outline-2 focus-visible:outline-lime-200">
            <span className="block text-sm font-semibold text-lime-200">{t('cvStyledTitle')}</span>
            <span className="mt-1 block text-xs leading-relaxed text-gray-300">{t('cvStyledDescription')}</span>
          </a>
        </div>
      )}
    </div>
  );
};

export default DownloadCVButton;
