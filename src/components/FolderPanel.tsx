import type { PortfolioFolder, ProjectPiece } from '../data/projects';
import { ProjectContent } from './ProjectContent';
import { AboutContent } from './AboutContent';

interface FolderPanelProps {
  folder: PortfolioFolder;
  isExpanded: boolean;
  isOverview: boolean;
  onSelect: () => void;
  onSelectById: (id: string) => void;
  onOpenLightbox: (pieces: ProjectPiece[], index: number, title: string, pdfUrl?: string) => void;
}

export function FolderPanel({
  folder,
  isExpanded,
  isOverview,
  onSelect,
  onSelectById,
  onOpenLightbox,
}: FolderPanelProps) {
  // Desktop flex behavior:
  // - In overview mode: all 4 folders sit equally side-by-side like the reference image
  // - In active mode: expanded folder fills space while others stay stacked as tactile tabbed strips
  const desktopFlexClass = isOverview
    ? 'lg:flex-1'
    : isExpanded
      ? 'lg:flex-[1_1_0%]'
      : 'lg:w-[104px] lg:flex-none xl:w-[116px]';

  return (
    <section
      className={`relative flex flex-col overflow-visible transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-full lg:flex-row ${desktopFlexClass}`}
      aria-label={`Carpeta ${folder.number}: ${folder.title}`}
    >
      {/* Mobile top horizontal die-cut folder edge & tab */}
      <button
        type="button"
        onClick={onSelect}
        className="relative flex w-full items-center justify-between border-t border-black/15 px-4 py-3.5 text-left shadow-[0_-6px_18px_rgba(0,0,0,0.35)] paper-grain lg:hidden"
        style={{ backgroundColor: folder.paperBg, color: folder.paperInk }}
      >
        <div className="flex items-center gap-3">
          <span className="font-mono-archival text-xs font-semibold tracking-[0.14em]">
            {folder.number}
          </span>
          <span className="text-sm font-semibold tracking-tight uppercase">
            {folder.shortTitle}
          </span>
        </div>
        <span className="font-mono-archival text-[10px] tracking-[0.14em] opacity-70 uppercase">
          {isExpanded && !isOverview ? 'Abierta' : folder.category}
        </span>
      </button>

      {/* Desktop left vertical cardstock spine + protruding die-cut tab */}
      <button
        type="button"
        onClick={onSelect}
        className="group relative z-20 hidden h-full w-[42px] shrink-0 cursor-pointer flex-col items-center justify-between py-6 shadow-[-12px_0_26px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-x-0.5 paper-grain lg:flex"
        style={{ backgroundColor: folder.paperBg, color: folder.paperInk }}
        aria-expanded={isExpanded && !isOverview}
        title={`Abrir carpeta ${folder.number} — ${folder.title}`}
      >
        {/* Top subtle index line */}
        <span className="writing-vertical-rl rotate-180 font-mono-archival text-[9px] tracking-[0.2em] opacity-45 uppercase">
          {folder.year}
        </span>

        {/* Staggered protruding die-cut folder tab (mirrors 01..05 tabs in reference image) */}
        <div
          className="absolute left-full z-30 flex h-[96px] w-[26px] -translate-x-[1px] items-center justify-center shadow-[4px_4px_12px_rgba(0,0,0,0.32)] transition-all duration-300 group-hover:w-[30px] folder-tab-cut paper-grain"
          style={{
            top: `${folder.tabTopPercent}%`,
            backgroundColor: folder.paperBg,
            color: folder.paperInk,
          }}
        >
          <span className="writing-vertical-rl rotate-180 font-mono-archival text-[12px] font-semibold tracking-[0.15em]">
            {folder.number}
          </span>
        </div>

        {/* Bottom project short label on cardstock edge */}
        <span className="writing-vertical-rl rotate-180 font-mono-archival text-[10px] font-medium tracking-[0.16em] opacity-65 uppercase transition-opacity group-hover:opacity-100">
          {folder.shortTitle}
        </span>
      </button>

      {/* Desktop collapsed/overview color-blocked artwork strip OR expanded content */}
      {isOverview || !isExpanded ? (
        <button
          type="button"
          onClick={onSelect}
          className={`group relative hidden h-full flex-1 cursor-pointer overflow-hidden text-left transition-all duration-300 lg:block ${
            folder.kind === 'about' ? 'scanline-texture' : ''
          }`}
          style={{ backgroundColor: folder.stripBg, color: folder.stripText }}
          title={`Abrir ${folder.title}`}
        >
          {/* Cropped project artwork preview inside the vertical strip */}
          {folder.stripImage && (
            <img
              src={folder.stripImage}
              alt={folder.title}
              className="absolute inset-0 h-full w-full object-cover opacity-80 mix-blend-normal transition-transform duration-700 group-hover:scale-105 group-hover:opacity-95"
              style={{ objectPosition: folder.stripImagePosition ?? 'center' }}
            />
          )}

          {/* Color & mood gradient overlay for editorial contrast */}
          <div
            className="absolute inset-0 transition-opacity duration-300 group-hover:opacity-75"
            style={{
              background:
                folder.kind === 'about'
                  ? 'linear-gradient(180deg, rgba(18,18,18,0.4) 0%, rgba(18,18,18,0.92) 100%)'
                  : `linear-gradient(180deg, ${folder.stripBg}44 0%, ${folder.stripBg}cc 100%)`,
            }}
          />

          {/* Vertical strip typography */}
          <div className="relative z-10 flex h-full flex-col justify-between p-4 pl-8">
            <div className="flex flex-col items-start gap-2">
              <span className="font-mono-archival text-[10px] tracking-[0.18em] opacity-80 uppercase">
                {folder.category}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <span className="font-display text-2xl leading-tight font-medium tracking-tight">
                {folder.shortTitle}
              </span>
              {isOverview && (
                <p className="line-clamp-3 text-xs leading-relaxed opacity-85">
                  {folder.tagline}
                </p>
              )}
              <span className="mt-1 inline-flex items-center font-mono-archival text-[10px] tracking-[0.16em] uppercase opacity-75 group-hover:opacity-100">
                Abrir carpeta →
              </span>
            </div>
          </div>
        </button>
      ) : null}

      {/* Expanded project / bio content (desktop active OR mobile expanded) */}
      <div
        className={`flex-1 overflow-hidden ${
          isExpanded && !isOverview ? 'block' : 'hidden'
        }`}
      >
        {folder.kind === 'about' ? (
          <AboutContent folder={folder} onSelectProject={onSelectById} />
        ) : (
          <ProjectContent folder={folder} onOpenLightbox={onOpenLightbox} />
        )}
      </div>
    </section>
  );
}
