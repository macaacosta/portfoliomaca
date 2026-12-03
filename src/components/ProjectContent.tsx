import { useState } from 'react';
import { Download, ExternalLink, Maximize2 } from 'lucide-react';
import type { PortfolioFolder, ProjectPiece } from '../data/projects';

interface ProjectContentProps {
  folder: PortfolioFolder;
  onOpenLightbox: (pieces: ProjectPiece[], index: number, title: string, pdfUrl?: string) => void;
}

export function ProjectContent({ folder, onOpenLightbox }: ProjectContentProps) {
  const pieces = folder.pieces ?? [];
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activePiece = pieces[selectedIdx] ?? pieces[0];

  return (
    <div className="flex h-full flex-col bg-[#f5f3ee] text-[#141414]">
      {/* Top archival header bar */}
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-black/12 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span
            className="inline-flex h-7 items-center rounded px-2 font-mono-archival text-[11px] font-semibold tracking-[0.16em]"
            style={{ backgroundColor: folder.stripBg, color: folder.stripText }}
          >
            ARCHIVO // {folder.number}
          </span>
          <span className="font-mono-archival text-[11px] tracking-[0.14em] text-black/55 uppercase">
            {folder.category} · {folder.year}
          </span>
        </div>

        {folder.pdfUrl && (
          <a
            href={folder.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-black/15 bg-white px-3 py-1.5 font-mono-archival text-[11px] font-medium text-black/85 shadow-xs transition hover:border-black/40 hover:bg-black hover:text-white"
          >
            <Download className="h-3.5 w-3.5" />
            <span>PDF ({folder.pdfLabel ?? 'Original'})</span>
            <ExternalLink className="h-3 w-3 opacity-60" />
          </a>
        )}
      </header>

      {/* Scrollable interior body */}
      <div className="archival-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
        <div className="grid gap-8 xl:grid-cols-[minmax(280px,360px)_1fr]">
          {/* Left column: Editorial rationale & specs */}
          <div className="flex flex-col gap-6">
            <div>
              <p className="font-mono-archival text-[11px] tracking-[0.16em] text-black/50 uppercase">
                {folder.subtitle}
              </p>
              <h2 className="mt-1.5 text-3xl font-bold tracking-tight text-[#111] sm:text-4xl">
                {folder.title}
              </h2>
              <p className="mt-2 font-display text-xl italic text-black/75">
                {folder.tagline}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-black/80">{folder.description}</p>

            {/* Deliverables */}
            <div className="border-t border-black/12 pt-4">
              <h3 className="font-mono-archival text-[10px] font-semibold tracking-[0.18em] text-black/50 uppercase">
                Piezas del sistema
              </h3>
              <ul className="mt-2.5 space-y-1.5 text-[13px] leading-snug text-black/80">
                {folder.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: folder.stripBg }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Typography & Palette */}
            <div className="grid gap-4 border-t border-black/12 pt-4 sm:grid-cols-2 xl:grid-cols-1">
              <div>
                <h3 className="font-mono-archival text-[10px] font-semibold tracking-[0.18em] text-black/50 uppercase">
                  Puesta Tipográfica
                </h3>
                <ul className="mt-2 space-y-1 font-mono-archival text-[11px] text-black/75">
                  {folder.typography.map((font) => (
                    <li key={font}>{font}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono-archival text-[10px] font-semibold tracking-[0.18em] text-black/50 uppercase">
                  Paleta Cromática
                </h3>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {folder.swatches.map((swatch) => (
                    <div
                      key={swatch.hex}
                      className="flex items-center gap-2 rounded-md border border-black/12 bg-white px-2 py-1"
                      title={`${swatch.name} (${swatch.hex})`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-xs border border-black/15"
                        style={{ backgroundColor: swatch.hex }}
                      />
                      <span className="font-mono-archival text-[10px] text-black/80">
                        {swatch.hex}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Artwork exhibition stage */}
          <div className="flex flex-col gap-4">
            {activePiece && (
              <div className="group relative overflow-hidden rounded-lg border border-black/12 bg-[#ebe8e1] p-3 shadow-inner sm:p-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono-archival text-[11px] font-medium text-black/70">
                    {activePiece.label}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox(pieces, selectedIdx, folder.title, folder.pdfUrl)
                    }
                    className="inline-flex items-center gap-1.5 rounded border border-black/15 bg-white/90 px-2.5 py-1 font-mono-archival text-[10px] font-medium text-black/85 transition hover:bg-black hover:text-white"
                  >
                    <Maximize2 className="h-3 w-3" />
                    <span>Ampliar pieza</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(pieces, selectedIdx, folder.title, folder.pdfUrl)
                  }
                  className="block w-full cursor-zoom-in overflow-hidden rounded border border-black/10 bg-white shadow-md transition-transform duration-300 group-hover:shadow-xl"
                >
                  <img
                    src={activePiece.src}
                    alt={activePiece.label}
                    className="mx-auto max-h-[62vh] w-auto object-contain"
                  />
                </button>

                <p className="mt-3 text-xs leading-relaxed text-black/65">
                  {activePiece.caption}
                </p>
              </div>
            )}

            {/* Multi-page / multi-poster thumbnail selector */}
            {pieces.length > 1 && (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {pieces.map((piece, idx) => {
                  const isActive = idx === selectedIdx;
                  return (
                    <button
                      key={piece.src}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`group flex flex-col overflow-hidden rounded-md border text-left transition ${
                        isActive
                          ? 'border-black bg-white ring-2 ring-black/80'
                          : 'border-black/15 bg-white/60 hover:border-black/40 hover:bg-white'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-[#e8e5dd]">
                        <img
                          src={piece.src}
                          alt={piece.label}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="truncate px-2.5 py-2 font-mono-archival text-[10px] font-medium text-black/85">
                        {piece.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
