import { useMemo, useState } from 'react';
import { Heart, Shuffle } from 'lucide-react';
import {
  DAILY_CARDS,
  MOODS,
  type CardCategory,
  type MoodId,
} from '../data/giftData';

interface MoodDailyCardsProps {
  selectedMood: MoodId;
  onSelectMood: (mood: MoodId, petalColors: string[]) => void;
  flippedIds: string[];
  onToggleFlip: (id: string) => void;
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  wifeName: string;
}

type CardFilter = 'humor' | 'todas' | CardCategory | 'favoritas';

export function MoodDailyCards({
  selectedMood,
  onSelectMood,
  flippedIds,
  onToggleFlip,
  favoriteIds,
  onToggleFavorite,
  wifeName,
}: MoodDailyCardsProps) {
  const [filter, setFilter] = useState<CardFilter>('humor');
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  const activeMoodObj = useMemo(
    () => MOODS.find((m) => m.id === selectedMood) ?? MOODS[0],
    [selectedMood]
  );

  const visibleCards = useMemo(() => {
    if (filter === 'humor') {
      return DAILY_CARDS.filter((c) => c.moods.includes(selectedMood));
    }
    if (filter === 'favoritas') {
      return DAILY_CARDS.filter((c) => favoriteIds.includes(c.id));
    }
    if (filter === 'todas') {
      // Put mood-matching cards first so the grid stays personalized
      return [...DAILY_CARDS].sort((a, b) => {
        const aMatch = a.moods.includes(selectedMood) ? 0 : 1;
        const bMatch = b.moods.includes(selectedMood) ? 0 : 1;
        return aMatch - bMatch;
      });
    }
    return DAILY_CARDS.filter((c) => c.category === filter);
  }, [filter, selectedMood, favoriteIds]);

  const handleDrawDailyCard = () => {
    const pool =
      visibleCards.length > 0
        ? visibleCards
        : DAILY_CARDS.filter((c) => c.moods.includes(selectedMood));

    const unflipped = pool.filter((c) => !flippedIds.includes(c.id));
    const candidates = unflipped.length > 0 ? unflipped : pool;
    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    if (!picked) return;

    if (!flippedIds.includes(picked.id)) {
      onToggleFlip(picked.id);
    }
    setHighlightedId(picked.id);
    window.setTimeout(() => setHighlightedId(null), 2200);
  };

  return (
    <section
      id="cartoes"
      className="py-20 md:py-28 border-t gold-hairline"
      aria-labelledby="cards-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
            Cartões para ler todos os dias · Amor e encorajamento
          </p>
          <h2
            id="cards-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[#2D1E22] sm:text-4xl lg:text-5xl"
          >
            Como o seu coração está se sentindo hoje?
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B545A]">
            Escolha o seu humor ao abrir este presente. As palavras e os cartões abaixo se adaptam ao que você precisa sentir agora.
          </p>
        </div>

        {/* Interactive Mood Selector */}
        <div
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
          role="radiogroup"
          aria-label="Selecione o seu humor de hoje"
        >
          {MOODS.map((mood) => {
            const active = mood.id === selectedMood;
            return (
              <button
                key={mood.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  onSelectMood(mood.id, mood.petalColors);
                  setFilter('humor');
                }}
                className={`rounded-xl border p-4 text-left transition-all duration-200 cursor-pointer ${
                  active
                    ? 'border-[#9E2A4B] bg-[#9E2A4B] text-white shadow-sm'
                    : 'border-[#EDE0DC] bg-white text-[#2D1E22] hover:border-[#D4B07A]'
                }`}
              >
                <span className="block text-sm font-semibold leading-snug">
                  {mood.label}
                </span>
                <span
                  className={`mt-1 block text-xs leading-relaxed ${
                    active ? 'text-[#FBE6EC]' : 'text-[#6B545A]'
                  }`}
                >
                  {mood.shortDesc}
                </span>
              </button>
            );
          })}
        </div>

        {/* Personalized Mood Response Banner */}
        <div className="mt-6 rounded-2xl border border-[#DFC7A0] bg-[#FFFDFB] p-7 sm:p-9">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-medium text-[#B68D40]">
                Para {wifeName} · Quando você está {activeMoodObj.label.toLowerCase()}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#2D1E22] sm:text-3xl">
                {activeMoodObj.responseTitle}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#574248]">
                {activeMoodObj.responseMessage}
              </p>
            </div>
            <button
              type="button"
              onClick={handleDrawDailyCard}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#9E2A4B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#84213E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Shuffle className="h-4 w-4" />
              Sortear cartão de hoje
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F5EAEB] p-1"
            role="tablist"
            aria-label="Filtrar cartões interativos"
          >
            {(
              [
                { id: 'humor', label: 'Para seu humor' },
                { id: 'biblia', label: 'Versículos' },
                { id: 'todas', label: 'Todos os cartões' },
                { id: 'amor', label: 'Frases de amor' },
                { id: 'encorajamento', label: 'Encorajamento' },
                { id: 'promessa', label: 'Promessas' },
                {
                  id: 'favoritas',
                  label: `Favoritos (${favoriteIds.length})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={filter === tab.id}
                onClick={() => setFilter(tab.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab.id
                    ? 'bg-white text-[#2D1E22] shadow-xs'
                    : 'text-[#6B545A] hover:text-[#2D1E22]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-[#6B545A]">
            {flippedIds.length} de {DAILY_CARDS.length} cartões revelados · Toque em qualquer cartão para virar
          </p>
        </div>

        {/* Interactive 3D Flip Cards Grid */}
        {visibleCards.length === 0 ? (
          <div className="mt-8 rounded-2xl border gold-hairline bg-white p-10 text-center">
            <p className="font-display text-2xl text-[#2D1E22]">
              Você ainda não guardou nenhum cartão nos favoritos.
            </p>
            <p className="mt-2 text-sm text-[#6B545A]">
              Vire qualquer cartão e toque no coração para guardar suas frases preferidas aqui.
            </p>
            <button
              type="button"
              onClick={() => setFilter('humor')}
              className="mt-5 rounded-lg border border-[#D8BE8F] bg-[#FDF9F4] px-4 py-2 text-xs font-medium text-[#7A591F] hover:bg-[#F7EEDB] cursor-pointer"
            >
              Ver cartões para hoje
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleCards.map((card) => {
              const isFlipped = flippedIds.includes(card.id);
              const isFavorite = favoriteIds.includes(card.id);
              const isHighlighted = highlightedId === card.id;

              return (
                <div
                  key={card.id}
                  className={`card-perspective h-80 transition-transform duration-300 ${
                    isHighlighted ? 'scale-[1.02]' : ''
                  }`}
                >
                  <div
                    className={`card-inner ${isFlipped ? 'is-flipped' : ''}`}
                  >
                    {/* FRONT OF CARD (Sealed Rose & Gold Keepsake) */}
                    <button
                      type="button"
                      onClick={() => onToggleFlip(card.id)}
                      aria-label={`Revelar cartão ${card.number}: ${card.title}`}
                      className="card-face group flex flex-col justify-between rounded-2xl border border-[#DFC7A0] bg-gradient-to-br from-[#FFFDFB] via-[#FAF0EE] to-[#F5E4E8] p-7 text-left shadow-xs transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9E2A4B] cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs text-[#8C6A2E]">
                        <span className="font-medium tabular-nums">
                          Cartão {card.number}
                        </span>
                        <span>{card.categoryLabel}</span>
                      </div>

                      <div className="my-auto py-4 text-center">
                        {/* Minimalist botanical rose line ornament */}
                        <svg
                          viewBox="0 0 64 24"
                          className="mx-auto mb-3 h-5 w-14 text-[#B68D40]"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M4 12 H24 M40 12 H60"
                            stroke="currentColor"
                            strokeWidth="1"
                            opacity="0.65"
                          />
                          <circle
                            cx="32"
                            cy="12"
                            r="5"
                            stroke="currentColor"
                            strokeWidth="1.2"
                          />
                          <circle cx="32" cy="12" r="2" fill="currentColor" />
                        </svg>
                        <h3 className="font-display text-2xl font-semibold text-[#2D1E22] transition-colors group-hover:text-[#9E2A4B]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#6B545A]">
                          {card.reference
                            ? `${card.reference} · Toque para ler`
                            : 'Toque para revelar a mensagem'}
                        </p>
                      </div>

                      <div className="flex items-center justify-center border-t border-[#E6D5C3]/70 pt-3 text-xs font-medium text-[#9E2A4B]">
                        Abrir cartão
                      </div>
                    </button>

                    {/* BACK OF CARD (Revealed Message) */}
                    <div
                      className={`card-face card-back flex flex-col justify-between rounded-2xl border bg-white p-7 shadow-sm ${
                        isHighlighted
                          ? 'border-[#9E2A4B] ring-2 ring-[#E8B4C2]'
                          : 'border-[#DFC7A0]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-[#6B545A]">
                        <span>
                          Cartão {card.number} · {card.categoryLabel}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(card.id);
                          }}
                          aria-label={
                            isFavorite
                              ? 'Remover dos favoritos'
                              : 'Guardar nos favoritos'
                          }
                          aria-pressed={isFavorite}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-[#9E2A4B] transition-colors hover:bg-[#F9ECF0] cursor-pointer"
                        >
                          <Heart
                            className={`h-4 w-4 ${
                              isFavorite ? 'fill-[#9E2A4B]' : ''
                            }`}
                          />
                        </button>
                      </div>

                      <div className="my-auto py-2">
                        <p className="font-display text-lg italic leading-snug text-[#2D1E22] sm:text-xl">
                          “{card.quote}”
                        </p>
                        {card.reference && (
                          <p className="mt-2 text-xs font-semibold text-[#8C6A2E]">
                            {card.reference}
                          </p>
                        )}
                        <p className="mt-2.5 text-xs leading-relaxed text-[#6B545A]">
                          P.S.: {card.ps}
                        </p>
                      </div>

                      <div className="flex items-center justify-between border-t border-[#F3E7E3] pt-3">
                        <span className="truncate text-xs font-medium text-[#6B545A]">
                          {card.title}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFlip(card.id)}
                          className="ml-2 text-xs font-medium text-[#9E2A4B] hover:underline cursor-pointer whitespace-nowrap shrink-0"
                        >
                          Virar novamente
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
