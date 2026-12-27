import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ImagePlus, X } from 'lucide-react';
import type { PhotoMemory } from '../data/giftData';

interface MemoryGalleryProps {
  memories: PhotoMemory[];
  onOpenCustomizePhotos: () => void;
}

export function MemoryGallery({
  memories,
  onOpenCustomizePhotos,
}: MemoryGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % memories.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + memories.length) % memories.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, memories.length]);

  const activePhoto =
    lightboxIndex !== null ? memories[lightboxIndex] ?? null : null;

  return (
    <section
      id="memorias"
      className="py-20 md:py-28 border-t gold-hairline"
      aria-labelledby="memories-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
              Nossas memórias · Álbum particular
            </p>
            <h2
              id="memories-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#2D1E22] sm:text-4xl lg:text-5xl"
            >
              Instantes que o tempo nunca apaga
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#6B545A]">
              Clique em qualquer fotografia para abrir em tela cheia e reler a história daquele momento.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCustomizePhotos}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#D8BE8F] bg-white px-4 py-2 text-xs font-medium text-[#7A591F] transition-colors hover:bg-[#FDF9F4] sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ImagePlus className="h-4 w-4" />
            Trocar ou adicionar fotos
          </button>
        </div>

        {/* Editorial Bento Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {memories.map((memory, index) => {
            // Balanced editorial alternating span rhythm: 7+5, then 5+7
            const rowIndex = Math.floor(index / 2);
            const isFirstInRow = index % 2 === 0;
            const isWideSlot =
              rowIndex % 2 === 0 ? isFirstInRow : !isFirstInRow;
            const colSpanClass = isWideSlot
              ? 'md:col-span-7'
              : 'md:col-span-5';
            const hasFailed = failedImages[memory.id];

            return (
              <button
                key={memory.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className={`${colSpanClass} group relative h-80 sm:h-96 overflow-hidden rounded-2xl border gold-hairline bg-[#F6EAE7] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A4B] cursor-pointer`}
              >
                {!hasFailed && memory.imageUrl ? (
                  <img
                    src={memory.imageUrl}
                    alt={`${memory.title} — ${memory.location}`}
                    referrerPolicy="no-referrer"
                    style={
                      memory.objectPosition
                        ? { objectPosition: memory.objectPosition }
                        : undefined
                    }
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [memory.id]: true,
                      }))
                    }
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7E5EA] via-[#FDF7F4] to-[#EFE1C6] p-8 text-center">
                    <span className="font-display text-3xl italic text-[#9E2A4B]">
                      {memory.title}
                    </span>
                    <span className="mt-2 text-xs text-[#6B545A]">
                      {memory.date} · {memory.location}
                    </span>
                  </div>
                )}

                {/* Measured high-contrast editorial scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C0E12]/85 via-[#1C0E12]/25 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs text-[#F3DEC0]">
                    {memory.date} · {memory.location}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-semibold text-white">
                    {memory.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-[#F4E7EA]">
                    {memory.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#180C10]/92 p-4 sm:p-8 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#231418] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top close bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <p className="text-xs text-[#E8CFA6]">
                Foto {lightboxIndex + 1} de {memories.length} · {activePhoto.date} ·{' '}
                {activePhoto.location}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Fechar visualização"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image viewport */}
            <div className="relative flex flex-1 items-center justify-center bg-[#140A0D] overflow-hidden">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="max-h-[60vh] w-full object-contain"
              />

              {memories.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + memories.length) % memories.length
                      )
                    }
                    aria-label="Foto anterior"
                    className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75 cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % memories.length)
                    }
                    aria-label="Próxima foto"
                    className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-black/75 cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="px-6 py-5 sm:px-8">
              <h3 className="font-display text-2xl font-semibold text-white">
                {activePhoto.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#E7D8DC]">
                {activePhoto.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
