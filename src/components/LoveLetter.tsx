import { useState } from 'react';
import { Heart, MailOpen, RotateCcw } from 'lucide-react';
import type { GiftProfile } from '../data/giftData';

interface LoveLetterProps {
  profile: GiftProfile;
  onUnseal: () => void;
}

export function LoveLetter({ profile, onUnseal }: LoveLetterProps) {
  const [isOpened, setIsOpened] = useState(false);

  const handleOpen = () => {
    setIsOpened(true);
    onUnseal();
  };

  return (
    <section
      id="carta"
      className="py-20 md:py-28 border-t gold-hairline"
      aria-labelledby="letter-heading"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
            Mensagem especial · Escrita para {profile.wifeName}
          </p>
          <h2
            id="letter-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[#2D1E22] sm:text-4xl lg:text-5xl"
          >
            Uma carta guardada no meu coração
          </h2>
        </div>

        <div className="mt-12">
          {!isOpened ? (
            /* Sealed Heirloom Envelope */
            <div className="relative overflow-hidden rounded-2xl border border-[#DFC7A0] bg-gradient-to-b from-[#FFFDFB] to-[#F9EFEA] p-8 sm:p-14 text-center shadow-sm">
              {/* Delicate gold inner border frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#DFC7A0]/50"
              />

              <div className="relative z-10 mx-auto flex max-w-lg flex-col items-center">
                <p className="text-xs font-medium text-[#8C6A2E]">
                  Destinatária · {profile.wifeName}
                </p>
                <p className="mt-4 font-display text-3xl italic text-[#2D1E22] sm:text-4xl">
                  “Tudo o que o meu coração quer te dizer hoje e sempre.”
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#6B545A]">
                  Toque no selo dourado abaixo para abrir a sua carta especial e liberar uma chuva de pétalas.
                </p>

                {/* Champagne-Gold Wax Seal Button */}
                <button
                  type="button"
                  onClick={handleOpen}
                  className="group mt-8 flex flex-col items-center gap-3 focus-visible:outline-none cursor-pointer"
                  aria-label="Abrir carta de amor"
                >
                  <span className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#E9D19F] bg-gradient-to-br from-[#C9A25B] via-[#B68D40] to-[#8F6A26] text-white shadow-md transition-transform duration-200 group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-[#DFC38C]/60">
                    <Heart className="h-7 w-7 fill-white/90 text-white" />
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A4B] px-5 py-2.5 text-sm font-medium text-white transition-colors group-hover:bg-[#84213E] whitespace-nowrap">
                    <MailOpen className="h-4 w-4" />
                    Abrir minha carta
                  </span>
                </button>
              </div>
            </div>
          ) : (
            /* Unsealed Editorial Love Letter */
            <article className="relative rounded-2xl border border-[#DFC7A0] bg-[#FFFDFB] p-8 sm:p-14 shadow-sm">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-xl border border-[#DFC7A0]/45"
              />
              <div className="relative z-10 mx-auto max-w-2xl">
                <div className="flex items-center justify-between gap-4 border-b border-[#EFE3DD] pb-5">
                  <p className="font-display text-2xl italic font-semibold text-[#9E2A4B] sm:text-3xl">
                    {profile.letterSalutation}
                  </p>
                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B545A] transition-colors hover:text-[#2D1E22] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Fechar envelope
                  </button>
                </div>

                <div className="mt-8 space-y-6 font-display text-xl leading-relaxed text-[#2D1E22] sm:text-2xl sm:leading-[1.65]">
                  {profile.letterParagraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 border-t border-[#EFE3DD] pt-6">
                  <p className="font-display text-xl italic text-[#6B545A]">
                    {profile.letterClosing}
                  </p>
                  <p className="mt-1 font-display text-2xl font-semibold text-[#9E2A4B] sm:text-3xl">
                    {profile.husbandName}
                  </p>
                </div>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
