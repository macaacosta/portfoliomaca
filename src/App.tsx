import { useState } from 'react';
import { FOLDERS, type ProjectPiece } from './data/projects';
import { FolderSpine } from './components/FolderSpine';
import { FolderPanel } from './components/FolderPanel';
import { Lightbox } from './components/Lightbox';

interface LightboxState {
  pieces: ProjectPiece[];
  index: number;
  title: string;
  pdfUrl?: string;
}

export function App() {
  const [activeId, setActiveId] = useState<string>('falta-sangre');
  const [viewMode, setViewMode] = useState<'active' | 'overview'>('active');
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleSelectFolder = (id: string) => {
    setActiveId(id);
    setViewMode('active');
  };

  const handleToggleViewMode = () => {
    setViewMode((prev) => (prev === 'active' ? 'overview' : 'active'));
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#0d0d0d] lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Leftmost black spine (mirrors reference image spine) */}
      <FolderSpine
        viewMode={viewMode}
        onToggleViewMode={handleToggleViewMode}
        onSelectFolder={handleSelectFolder}
        activeId={activeId}
      />

      {/* Stacked interactive folder deck */}
      <main className="flex flex-1 flex-col lg:h-full lg:flex-row lg:overflow-hidden">
        {FOLDERS.map((folder) => (
          <FolderPanel
            key={folder.id}
            folder={folder}
            isExpanded={folder.id === activeId}
            isOverview={viewMode === 'overview'}
            onSelect={() => handleSelectFolder(folder.id)}
            onSelectById={handleSelectFolder}
            onOpenLightbox={(pieces, index, title, pdfUrl) =>
              setLightbox({ pieces, index, title, pdfUrl })
            }
          />
        ))}
      </main>

      {/* High-resolution gallery lightbox */}
      {lightbox && (
        <Lightbox
          pieces={lightbox.pieces}
          initialIndex={lightbox.index}
          projectTitle={lightbox.title}
          pdfUrl={lightbox.pdfUrl}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

export default App;
