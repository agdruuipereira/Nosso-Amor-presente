import { useState } from 'react';
import { ROSES_GARDEN, type RoseItem } from '../data/giftData';

interface RoseGardenProps {
  onRoseBloom: (colors: string[]) => void;
}

function RoseBloomSvg({ rose, selected }: { rose: RoseItem; selected: boolean }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`h-20 w-20 transition-transform duration-300 ${
        selected ? 'scale-108' : 'group-hover:scale-105'
      }`}
      aria-hidden="true"
    >
      {/* Botanical leaves */}
      <path
        d="M36 86 C20 82, 16 66, 30 62 C36 68, 40 76, 42 84 Z"
        fill="#56735B"
        opacity="0.85"
      />
      <path
        d="M84 86 C100 82, 104 66, 90 62 C84 68, 80 76, 78 84 Z"
        fill="#48634D"
        opacity="0.85"
      />
      {/* Outer petals */}
      <circle cx="60" cy="56" r="32" fill={rose.outerHex} />
      <ellipse
        cx="42"
        cy="48"
        rx="20"
        ry="16"
        transform="rotate(-24 42 48)"
        fill={rose.outerHex}
      />
      <ellipse
        cx="78"
        cy="48"
        rx="20"
        ry="16"
        transform="rotate(24 78 48)"
        fill={rose.outerHex}
      />
      <ellipse cx="60" cy="72" rx="22" ry="15" fill={rose.outerHex} />

      {/* Mid petals */}
      <circle cx="60" cy="55" r="23" fill={rose.midHex} />
      <path
        d="M42 52 C44 36, 76 36, 78 52 C74 44, 46 44, 42 52 Z"
        fill={rose.innerHex}
        opacity="0.7"
      />
      <path
        d="M45 64 C52 75, 68 75, 75 64 C68 69, 52 69, 45 64 Z"
        fill={rose.outerHex}
        opacity="0.45"
      />

      {/* Inner rosebud spiral */}
      <circle cx="60" cy="54" r="14" fill={rose.innerHex} />
      <path
        d="M52 54 C52 46, 68 46, 68 54 C68 61, 56 62, 55 55 C55 51, 63 51, 63 55"
        fill="none"
        stroke={rose.outerHex}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.65"
      />
      <circle cx="60" cy="54" r="3.2" fill={rose.midHex} opacity="0.8" />
    </svg>
  );
}

export function RoseGarden({ onRoseBloom }: RoseGardenProps) {
  const [selectedRose, setSelectedRose] = useState<RoseItem>(ROSES_GARDEN[0]);

  const handleSelect = (rose: RoseItem) => {
    setSelectedRose(rose);
    onRoseBloom(rose.petalBurst);
  };

  return (
    <section
      id="rosas"
      className="py-20 md:py-28 border-t gold-hairline"
      aria-labelledby="roses-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
            Jardim de rosas · Todas as cores para você
          </p>
          <h2
            id="roses-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[#2D1E22] sm:text-4xl lg:text-5xl"
          >
            Escolha uma rosa e descubra o que ela simboliza em nós
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B545A]">
            Cada cor carrega um sentimento diferente que você desperta em mim. Toque em qualquer rosa para ler a dedicatória e ver suas pétalas caírem pela tela.
          </p>
        </div>

        {/* All 7 Colored Roses Selector */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {ROSES_GARDEN.map((rose) => {
            const isSelected = selectedRose.id === rose.id;
            return (
              <button
                key={rose.id}
                type="button"
                onClick={() => handleSelect(rose)}
                className={`group flex flex-col items-center rounded-xl border p-4 text-center transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#C9A25B] bg-white shadow-sm'
                    : 'border-[#EFE2DE] bg-white/60 hover:border-[#DFC38C] hover:bg-white'
                }`}
              >
                <RoseBloomSvg rose={rose} selected={isSelected} />
                <span className="mt-2 font-display text-lg font-semibold text-[#2D1E22]">
                  {rose.name.replace('Rosa ', '')}
                </span>
                <span className="mt-0.5 text-xs text-[#6B545A]">
                  {rose.colorName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Rose Dedication Display */}
        <div className="mt-8 rounded-2xl border gold-hairline bg-white p-7 sm:p-10">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <div className="shrink-0">
                <RoseBloomSvg rose={selectedRose} selected />
              </div>
              <div>
                <p className="text-xs font-medium text-[#B68D40]">
                  {selectedRose.name} · {selectedRose.meaning}
                </p>
                <p className="mt-2 max-w-2xl font-display text-2xl italic leading-snug text-[#2D1E22] sm:text-3xl">
                  “{selectedRose.dedication}”
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onRoseBloom(selectedRose.petalBurst)}
              className="rounded-lg border border-[#D8BE8F] bg-[#FDF9F4] px-4 py-2 text-xs font-medium text-[#7A591F] transition-colors hover:bg-[#F7EEDB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Soltar pétalas desta cor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
