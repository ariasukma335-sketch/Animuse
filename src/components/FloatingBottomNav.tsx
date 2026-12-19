import {useEffect, useRef, useState} from 'react';
import {Bookmark, Home, LayoutGrid, Search, User} from 'lucide-react';
import type {ActiveRoute, PrimaryTab} from '../types/anime';

interface FloatingBottomNavProps {
  activeTab?: PrimaryTab;
  onNavigate: (route: ActiveRoute) => void;
}

const NAV_ITEMS: Array<{id: PrimaryTab; label: string; Icon: typeof Home}> = [
  {id: 'beranda', label: 'Beranda', Icon: Home},
  {id: 'katalog', label: 'Katalog', Icon: LayoutGrid},
  {id: 'koleksi', label: 'Koleksi', Icon: Bookmark},
  {id: 'profil', label: 'Profil', Icon: User},
];

export function FloatingBottomNav({activeTab = 'beranda', onNavigate}: FloatingBottomNavProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeIdx = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === activeTab),
  );

  const [isDragging, setIsDragging] = useState(false);
  const [dragIndexFloat, setDragIndexFloat] = useState<number>(activeIdx);
  const pointerStartX = useRef(0);
  const didDrag = useRef(false);

  useEffect(() => {
    if (!isDragging) {
      setDragIndexFloat(activeIdx);
    }
  }, [activeIdx, isDragging]);

  const computeFloatIndex = (clientX: number): number => {
    const el = containerRef.current;
    if (!el) return activeIdx;
    const rect = el.getBoundingClientRect();
    const innerWidth = Math.max(1, rect.width - 8);
    const relX = Math.max(0, Math.min(innerWidth, clientX - rect.left - 4));
    const slotWidth = innerWidth / NAV_ITEMS.length;
    const raw = relX / slotWidth - 0.5;
    return Math.max(0, Math.min(NAV_ITEMS.length - 1, raw));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pointerStartX.current = e.clientX;
    didDrag.current = false;
    setIsDragging(true);
    setDragIndexFloat(computeFloatIndex(e.clientX));
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (Math.abs(e.clientX - pointerStartX.current) > 6) {
      didDrag.current = true;
    }
    setDragIndexFloat(computeFloatIndex(e.clientX));
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const finalFloat = computeFloatIndex(e.clientX);
    const targetIdx = Math.max(0, Math.min(NAV_ITEMS.length - 1, Math.round(finalFloat)));
    setIsDragging(false);
    setDragIndexFloat(targetIdx);
    const targetTab = NAV_ITEMS[targetIdx];
    if (targetTab && targetTab.id !== activeTab) {
      onNavigate({name: 'tabs', tab: targetTab.id});
    }
  };

  const previewIdx = Math.round(dragIndexFloat);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex items-center justify-center px-4 pb-3 pt-2">
      <div className="pointer-events-auto flex w-full max-w-md items-center gap-2.5">
        {/* Draggable Liquid Glass Capsule */}
        <nav
          ref={containerRef}
          aria-label="Navigasi Utama"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          className="liquid-glass-pill relative grid flex-1 cursor-grab touch-none select-none grid-cols-4 items-center rounded-full p-1 active:cursor-grabbing"
        >
          {/* Sliding Liquid Glass Lens / Droplet */}
          <div
            aria-hidden="true"
            style={{
              width: 'calc((100% - 8px) / 4)',
              transform: `translate3d(${dragIndexFloat * 100}%, 0, 0) scale(${isDragging ? 1.08 : 1})`,
              transition: isDragging
                ? 'transform 40ms linear'
                : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="pointer-events-none absolute left-1 top-1 bottom-1 rounded-full border border-white/45 bg-gradient-to-b from-white/30 via-white/14 to-white/20 shadow-[0_6px_20px_rgba(249,115,22,0.22),inset_0_1.5px_1.5px_rgba(255,255,255,0.7)] backdrop-blur-2xl"
          />

          {NAV_ITEMS.map(({id, label, Icon}, idx) => {
            const isHighlighted = isDragging ? previewIdx === idx : activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  if (!didDrag.current) {
                    onNavigate({name: 'tabs', tab: id});
                  }
                }}
                className={`relative z-10 flex min-h-[44px] flex-col items-center justify-center rounded-full px-1 py-1 transition-colors duration-150 ${
                  isHighlighted ? 'text-orange-400' : 'text-zinc-300 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-[19px] w-[19px] transition-transform duration-150 ${
                    isHighlighted ? 'scale-110 stroke-[2.3]' : 'stroke-[1.8]'
                  }`}
                />
                <span className="mt-0.5 text-[10px] font-semibold tracking-tight whitespace-nowrap">
                  {label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Floating Liquid Glass Search Orb */}
        <button
          type="button"
          onClick={() => onNavigate({name: 'search'})}
          aria-label="Cari Anime"
          className="liquid-glass-pill flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full text-zinc-100 transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          <Search className="h-5 w-5 text-orange-400" />
        </button>
      </div>
    </div>
  );
}
