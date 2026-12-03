import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import type { ProjectPiece } from '../data/projects';

interface LightboxProps {
  pieces: ProjectPiece[];
  initialIndex: number;
  projectTitle: string;
  pdfUrl?: string;
  onClose: () => void;
}

export function Lightbox({
  pieces,
  initialIndex,
  projectTitle,
  pdfUrl,
  onClose,
}: LightboxProps) {
  const [index, setIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  const current = pieces[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && pieces.length > 1) {
        setIndex((prev) => (prev + 1) % pieces.length);
        setZoomed(false);
      }
      if (e.key === 'ArrowLeft' && pieces.length > 1) {
        setIndex((prev) => (prev - 1 + pieces.length) % pieces.length);
        setZoomed(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, pieces.length]);

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-black/92 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`Vista ampliada de ${projectTitle}`}
    >
      {/* Top toolbar */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span className="font-mono-archival text-[11px] tracking-[0.16em] text-white/50 uppercase">
            {projectTitle}
          </span>
          <span className="text-white/25">/</span>
          <span className="truncate text-sm font-medium text-white">
            {current.label}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoomed((z) => !z)}
            className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-archival text-[11px] text-white/85 transition hover:border-white/35 hover:bg-white/10"
          >
            {zoomed ? <ZoomOut className="h-3.5 w-3.5" /> : <ZoomIn className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{zoomed ? 'Ajustar' : 'Zoom 1:1'}</span>
          </button>

          {pdfUrl && (
            <a
              href={pdfUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono-archival text-[11px] text-white/85 transition hover:border-white/35 hover:bg-white/10"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">PDF Original</span>
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/80 transition hover:border-white/40 hover:bg-white/15 hover:text-white"
            aria-label="Cerrar vista ampliada"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main image stage */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-auto p-4 sm:p-8"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {pieces.length > 1 && (
          <button
            type="button"
            onClick={() => {
              setIndex((prev) => (prev - 1 + pieces.length) % pieces.length);
              setZoomed(false);
            }}
            className="fixed left-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-white transition hover:border-white/50 hover:bg-black sm:left-6"
            aria-label="Pieza anterior"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.label}
          onClick={() => setZoomed((z) => !z)}
          className={`rounded-sm shadow-2xl transition-all duration-300 ${
            zoomed
              ? 'max-h-none max-w-none cursor-zoom-out scale-100'
              : 'max-h-[80vh] max-w-full cursor-zoom-in object-contain'
          }`}
        />

        {pieces.length > 1 && (
          <button
            type="button"
            onClick={() => {
              setIndex((prev) => (prev + 1) % pieces.length);
              setZoomed(false);
            }}
            className="fixed right-3 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/70 p-2.5 text-white transition hover:border-white/50 hover:bg-black sm:right-6"
            aria-label="Siguiente pieza"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Bottom caption bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-xs text-white/70 sm:px-6">
        <p>{current.caption}</p>
        {pieces.length > 1 && (
          <span className="font-mono-archival text-[11px] text-white/50">
            {index + 1} / {pieces.length}
          </span>
        )}
      </div>
    </div>
  );
}
