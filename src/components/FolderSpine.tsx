import { LayoutGrid, FolderOpen } from 'lucide-react';

interface FolderSpineProps {
  viewMode: 'active' | 'overview';
  onToggleViewMode: () => void;
  onSelectFolder: (id: string) => void;
  activeId: string;
}

export function FolderSpine({
  viewMode,
  onToggleViewMode,
  onSelectFolder,
  activeId,
}: FolderSpineProps) {
  return (
    <aside className="relative z-30 flex w-full shrink-0 flex-row items-center justify-between border-b border-white/10 bg-[#0d0d0d] px-4 py-3 text-[#eceae4] spine-grain lg:h-full lg:w-[116px] lg:flex-col lg:border-b-0 lg:border-r lg:border-white/10 lg:px-0 lg:py-6">
      {/* Top subtle archival motto (mirrors "From Sea To Sky") */}
      <div className="hidden lg:flex lg:flex-col lg:items-center lg:gap-4">
        <span className="writing-vertical-rl rotate-180 font-display text-[13px] tracking-[0.18em] text-white/55 italic">
          Del Tinta Al Píxel
        </span>
      </div>

      {/* Protruding Black Brand Tab (mirrors "Délavé" pill tab) */}
      <div className="relative flex items-center gap-3 lg:my-2 lg:w-full lg:justify-center">
        <button
          type="button"
          onClick={() => onSelectFolder('falta-sangre')}
          className="group relative flex items-center gap-2 rounded-lg border border-white/15 bg-[#151515] px-3 py-1.5 text-left shadow-[0_8px_20px_rgba(0,0,0,0.6)] transition-colors hover:border-white/35 lg:w-[68px] lg:justify-center lg:rounded-r-xl lg:rounded-l-md lg:px-2 lg:py-5 lg:translate-x-2"
          title="Ir al inicio del archivo"
        >
          <span className="font-display text-lg font-medium tracking-wide text-white lg:writing-vertical-rl lg:rotate-180 lg:text-[23px]">
            Maca Acosta
          </span>
        </button>

        {/* Mobile view switcher */}
        <span className="font-mono-archival text-[10px] tracking-[0.2em] text-white/50 uppercase lg:hidden">
          Archivo ©2026
        </span>
      </div>

      {/* Middle quick index controls */}
      <div className="flex items-center gap-2 lg:flex-col lg:gap-3">
        <button
          type="button"
          onClick={onToggleViewMode}
          className="hidden lg:flex lg:flex-col lg:items-center lg:gap-1.5 lg:rounded-md lg:border lg:border-white/12 lg:bg-white/[0.03] lg:px-2.5 lg:py-2.5 lg:text-[10px] lg:font-mono-archival lg:uppercase lg:tracking-[0.12em] lg:text-white/75 lg:transition-all hover:border-white/30 hover:bg-white/[0.08] hover:text-white"
          title={
            viewMode === 'overview'
              ? 'Expandir carpeta seleccionada'
              : 'Ver las 4 solapas en paralelo'
          }
        >
          {viewMode === 'overview' ? (
            <>
              <FolderOpen className="h-4 w-4" />
              <span>Abrir</span>
            </>
          ) : (
            <>
              <LayoutGrid className="h-4 w-4" />
              <span>Archivo</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onSelectFolder(activeId === 'sobre-mi' ? 'falta-sangre' : 'sobre-mi')}
          className="rounded-md border border-white/15 bg-white/[0.04] px-3 py-1.5 font-mono-archival text-[10px] tracking-[0.14em] text-white/80 uppercase transition hover:border-white/35 hover:text-white lg:px-2 lg:py-1.5"
        >
          {activeId === 'sobre-mi' ? '01–03' : 'Bio / 04'}
        </button>
      </div>

      {/* Bottom geometric mark & vertical archival colophon */}
      <div className="hidden lg:flex lg:flex-col lg:items-center lg:gap-5">
        {/* Slanted geometric monogram inspired by reference spine */}
        <svg
          viewBox="0 0 36 48"
          className="h-9 w-7 text-[#e6e4de]"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M4 6 L22 20 L22 42 L4 28 Z" />
          <path d="M16 14 L32 26 L32 34 L16 22 Z" opacity="0.45" />
        </svg>

        <div className="writing-vertical-rl rotate-180 font-mono-archival text-[9px] leading-[1.45] tracking-[0.18em] text-white/50 uppercase">
          <div>MACAACOSTASTUDIO</div>
          <div>©2026 ARCHIVO</div>
          <div>DE LÍNEAS FRÁGILES</div>
          <div>A SISTEMAS VISUALES.</div>
        </div>
      </div>
    </aside>
  );
}
