import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import type { PortfolioFolder } from '../data/projects';

interface AboutContentProps {
  folder: PortfolioFolder;
  onSelectProject: (id: string) => void;
}

export function AboutContent({ folder, onSelectProject }: AboutContentProps) {
  return (
    <div className="flex h-full flex-col bg-[#121212] text-[#f2f0eb] scanline-texture">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/12 px-5 py-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-7 items-center rounded border border-white/20 bg-white/10 px-2 font-mono-archival text-[11px] font-semibold tracking-[0.16em] text-white">
            ARCHIVO // {folder.number}
          </span>
          <span className="font-mono-archival text-[11px] tracking-[0.14em] text-white/55 uppercase">
            {folder.category} · {folder.year}
          </span>
        </div>

        <a
          href="https://github.com/macaacosta"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-1.5 font-mono-archival text-[11px] text-white/90 transition hover:border-white/50 hover:bg-white hover:text-black"
        >
          <span>github.com/macaacosta</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </header>

      <div className="archival-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
        <div className="mx-auto max-w-4xl space-y-8">
          {/* Hero statement */}
          <div className="border-b border-white/12 pb-7">
            <p className="font-mono-archival text-[11px] tracking-[0.2em] text-white/50 uppercase">
              {folder.subtitle}
            </p>
            <h2 className="mt-2 font-display text-4xl font-normal tracking-tight text-white sm:text-6xl">
              Maca Acosta
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75">
              {folder.description}
            </p>
          </div>

          {/* 2-column grid */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-white/12 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2 font-mono-archival text-[11px] tracking-[0.16em] text-white/60 uppercase">
                <Layers className="h-3.5 w-3.5" />
                <span>Disciplinas & Enfoque</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                {folder.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#e32920]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-lg border border-white/12 bg-white/[0.03] p-5">
              <div className="flex items-center gap-2 font-mono-archival text-[11px] tracking-[0.16em] text-white/60 uppercase">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Índice Rápido del Archivo</span>
              </div>
              <div className="mt-4 space-y-2.5">
                {[
                  { id: 'falta-sangre', num: '01', name: 'Falta Sangre', tag: 'Campaña Integral' },
                  { id: 'zuzana-licko', num: '02', name: 'Zuzana Licko · Emigre', tag: 'Tríptico Editorial' },
                  { id: 'triada-proceres', num: '03', name: 'Tríada de Próceres', tag: 'Serie de Afiches' },
                ].map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => onSelectProject(proj.id)}
                    className="flex w-full items-center justify-between rounded-md border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-left transition hover:border-white/35 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono-archival text-xs text-white/45">{proj.num}</span>
                      <span className="text-sm font-medium text-white">{proj.name}</span>
                    </div>
                    <span className="font-mono-archival text-[10px] text-white/50 uppercase">
                      {proj.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-6 font-mono-archival text-[11px] text-white/50">
            <span>SANTA FE · ARGENTINA — PORTFOLIO ARCHIVO ©2026</span>
            <span>DESPLEGADO EN CLOUDFLARE WORKERS</span>
          </div>
        </div>
      </div>
    </div>
  );
}
