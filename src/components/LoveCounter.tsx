import { useEffect, useMemo, useState } from 'react';
import { MILESTONES } from '../data/giftData';

interface LoveCounterProps {
  startDate: string; // YYYY-MM-DD (juntos)
  civilMarriageDate: string; // YYYY-MM-DD (casamento civil)
  religiousMarriageDate: string; // YYYY-MM-DD (casamento religioso)
  onCelebrate: (colors?: string[]) => void;
}

type CounterView = 'tempo' | 'poetico' | 'aniversario';
type DateAnchor = 'juntos' | 'civil' | 'religioso';

interface TimeBreakdown {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
  totalHours: number;
  heartbeats: number;
  fullMoons: number;
  seasons: number;
  nextAnniversaryDays: number;
  nextAnniversaryYearNumber: number;
  formattedStart: string;
}

function computeBreakdown(startDateStr: string, now: Date): TimeBreakdown {
  const parts = startDateStr.split('-').map(Number);
  const start =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0)
      : new Date(2021, 10, 9, 0, 0, 0);

  const safeStart = start > now ? new Date(now.getTime() - 86400000) : start;

  let years = now.getFullYear() - safeStart.getFullYear();
  let months = now.getMonth() - safeStart.getMonth();
  let days = now.getDate() - safeStart.getDate();

  if (days < 0) {
    months -= 1;
    const prevMonthLastDay = new Date(
      now.getFullYear(),
      now.getMonth(),
      0
    ).getDate();
    days += prevMonthLastDay;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const diffMs = Math.max(0, now.getTime() - safeStart.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));

  const hours = now.getHours();
  const minutes = now.getMinutes();
  const seconds = now.getSeconds();

  let nextAnni = new Date(
    now.getFullYear(),
    safeStart.getMonth(),
    safeStart.getDate(),
    0,
    0,
    0
  );
  if (nextAnni <= now) {
    nextAnni = new Date(
      now.getFullYear() + 1,
      safeStart.getMonth(),
      safeStart.getDate(),
      0,
      0,
      0
    );
  }
  const nextAnniversaryDays = Math.ceil(
    (nextAnni.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
  );
  const nextAnniversaryYearNumber =
    nextAnni.getFullYear() - safeStart.getFullYear();

  const formattedStart = safeStart.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });

  return {
    years: Math.max(0, years),
    months: Math.max(0, months),
    days: Math.max(0, days),
    hours,
    minutes,
    seconds,
    totalDays,
    totalHours,
    heartbeats: Math.floor(totalSeconds * 1.2),
    fullMoons: Math.max(1, Math.floor(totalDays / 29.53)),
    seasons: Math.max(1, Math.floor(totalDays / 91.25)),
    nextAnniversaryDays,
    nextAnniversaryYearNumber,
    formattedStart,
  };
}

export function LoveCounter({
  startDate,
  civilMarriageDate,
  religiousMarriageDate,
  onCelebrate,
}: LoveCounterProps) {
  const [now, setNow] = useState<Date>(() => new Date());
  const [view, setView] = useState<CounterView>('tempo');
  const [anchor, setAnchor] = useState<DateAnchor>('juntos');
  const [activeMilestone, setActiveMilestone] = useState<string>(
    MILESTONES[0].id
  );

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const juntosStats = useMemo(
    () => computeBreakdown(startDate, now),
    [startDate, now]
  );
  const civilStats = useMemo(
    () => computeBreakdown(civilMarriageDate, now),
    [civilMarriageDate, now]
  );
  const religiosoStats = useMemo(
    () => computeBreakdown(religiousMarriageDate, now),
    [religiousMarriageDate, now]
  );

  const stats =
    anchor === 'juntos'
      ? juntosStats
      : anchor === 'civil'
        ? civilStats
        : religiosoStats;

  const anchorMeta =
    anchor === 'juntos'
      ? {
          kicker: `Juntos desde ${juntosStats.formattedStart}`,
          anniLabel: 'de história juntos',
        }
      : anchor === 'civil'
        ? {
            kicker: `Casados no civil desde ${civilStats.formattedStart}`,
            anniLabel: 'de casamento civil',
          }
        : {
            kicker: `Casados no religioso desde ${religiosoStats.formattedStart}`,
            anniLabel: 'de casamento no altar',
          };

  const pad = (n: number) => String(n).padStart(2, '0');
  const fmt = (n: number) => n.toLocaleString('pt-BR');

  return (
    <section
      id="nosso-tempo"
      className="py-20 md:py-28 border-t gold-hairline"
      aria-labelledby="counter-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
              Nosso tempo juntos · {anchorMeta.kicker}
            </p>
            <h2
              id="counter-heading"
              className="mt-2 text-3xl font-semibold tracking-tight text-[#2D1E22] sm:text-4xl lg:text-5xl"
            >
              Cada segundo ao seu lado é uma bênção
            </h2>
          </div>

          <div
            className="inline-flex items-center gap-1 rounded-lg bg-[#F5EAEB] p-1 self-start md:self-auto"
            role="tablist"
            aria-label="Modo do contador romântico"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'tempo'}
              onClick={() => setView('tempo')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'tempo'
                  ? 'bg-white text-[#2D1E22] shadow-xs'
                  : 'text-[#6B545A] hover:text-[#2D1E22]'
              }`}
            >
              Tempo exato
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'poetico'}
              onClick={() => setView('poetico')}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'poetico'
                  ? 'bg-white text-[#2D1E22] shadow-xs'
                  : 'text-[#6B545A] hover:text-[#2D1E22]'
              }`}
            >
              Coração e luas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'aniversario'}
              onClick={() => {
                setView('aniversario');
                onCelebrate(['#DFC38C', '#D96B84', '#A92646', '#FBF3EE']);
              }}
              className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                view === 'aniversario'
                  ? 'bg-white text-[#2D1E22] shadow-xs'
                  : 'text-[#6B545A] hover:text-[#2D1E22]'
              }`}
            >
              Próximo aniversário
            </button>
          </div>
        </div>

        {/* Interactive Date Anchor Selector: Juntos / Civil / Religioso */}
        <div
          className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3"
          role="radiogroup"
          aria-label="Escolher marco para contar o tempo"
        >
          {(
            [
              {
                id: 'juntos' as const,
                title: `Juntos desde ${startDate.split('-').reverse().join('/')}`,
                summary: `${juntosStats.years} anos · ${fmt(juntosStats.totalDays)} dias`,
              },
              {
                id: 'civil' as const,
                title: `Casados no civil · ${civilMarriageDate.split('-').reverse().join('/')}`,
                summary: `${civilStats.years} anos · ${fmt(civilStats.totalDays)} dias`,
              },
              {
                id: 'religioso' as const,
                title: `Casados no religioso · ${religiousMarriageDate.split('-').reverse().join('/')}`,
                summary: `${religiosoStats.years} anos · ${fmt(religiosoStats.totalDays)} dias`,
              },
            ] as const
          ).map((item) => {
            const active = anchor === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setAnchor(item.id)}
                className={`rounded-xl border px-5 py-4 text-left transition-all duration-200 cursor-pointer ${
                  active
                    ? 'border-[#9E2A4B] bg-[#9E2A4B] text-white shadow-xs'
                    : 'border-[#EDE0DC] bg-white text-[#2D1E22] hover:border-[#D8BE8F]'
                }`}
              >
                <span className="block text-sm font-semibold">
                  {item.title}
                </span>
                <span
                  className={`mt-1 block text-xs tabular-nums ${
                    active ? 'text-[#FBE6EC]' : 'text-[#6B545A]'
                  }`}
                >
                  {item.summary}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live Counter Showcase */}
        <div className="mt-6 rounded-2xl border gold-hairline bg-white p-6 sm:p-10">
          {view === 'tempo' && (
            <div>
              <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
                {[
                  {
                    label: stats.years === 1 ? 'Ano' : 'Anos',
                    value: String(stats.years),
                  },
                  {
                    label: stats.months === 1 ? 'Mês' : 'Meses',
                    value: String(stats.months),
                  },
                  {
                    label: stats.days === 1 ? 'Dia' : 'Dias',
                    value: String(stats.days),
                  },
                  { label: 'Horas', value: pad(stats.hours) },
                  { label: 'Minutos', value: pad(stats.minutes) },
                  { label: 'Segundos', value: pad(stats.seconds) },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="flex flex-col items-center justify-center border-b border-[#F2E6E2] pb-5 text-center sm:border-b-0 sm:border-r sm:last:border-r-0 sm:pb-0"
                  >
                    <span className="font-display text-4xl font-semibold text-[#9E2A4B] tabular-nums sm:text-5xl">
                      {unit.value}
                    </span>
                    <span className="mt-2 text-xs font-medium text-[#6B545A]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#F3E7E3] pt-6 sm:flex-row">
                <p className="text-sm text-[#6B545A]">
                  Já são{' '}
                  <strong className="font-semibold text-[#2D1E22] tabular-nums">
                    {fmt(stats.totalDays)} dias
                  </strong>{' '}
                  e{' '}
                  <strong className="font-semibold text-[#2D1E22] tabular-nums">
                    {fmt(stats.totalHours)} horas
                  </strong>{' '}
                  construindo a nossa aliança sob a graça de Deus.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onCelebrate(['#A92646', '#D96B84', '#DFC38C', '#F7C9D6'])
                  }
                  className="rounded-lg border border-[#D8BE8F] bg-[#FDF9F4] px-4 py-2 text-xs font-medium text-[#7A591F] transition-colors hover:bg-[#F7EEDB] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Celebrar com pétalas
                </button>
              </div>
            </div>
          )}

          {view === 'poetico' && (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div className="flex flex-col justify-between border-b border-[#F2E6E2] pb-6 sm:border-b-0 sm:border-r sm:pr-6 sm:pb-0">
                <p className="text-xs font-medium text-[#B68D40]">
                  Batidas do meu coração por você
                </p>
                <p className="mt-3 font-display text-4xl font-semibold text-[#2D1E22] tabular-nums sm:text-5xl">
                  {fmt(stats.heartbeats)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#6B545A]">
                  E cada uma delas bate mais grata a Deus por ter colocado você na minha vida.
                </p>
              </div>
              <div className="flex flex-col justify-between border-b border-[#F2E6E2] pb-6 sm:border-b-0 sm:border-r sm:pr-6 sm:pb-0">
                <p className="text-xs font-medium text-[#B68D40]">
                  Luas cheias iluminando nós dois
                </p>
                <p className="mt-3 font-display text-4xl font-semibold text-[#2D1E22] tabular-nums sm:text-5xl">
                  {fmt(stats.fullMoons)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#6B545A]">
                  Noites sob o mesmo céu, dividindo orações, sonhos, risadas e abraços.
                </p>
              </div>
              <div className="flex flex-col justify-between">
                <p className="text-xs font-medium text-[#B68D40]">
                  Estações vividas de mãos dadas
                </p>
                <p className="mt-3 font-display text-4xl font-semibold text-[#2D1E22] tabular-nums sm:text-5xl">
                  {fmt(stats.seasons)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#6B545A]">
                  Todas as estações vividas com amor, fé e a certeza da nossa aliança.
                </p>
              </div>
            </div>
          )}

          {view === 'aniversario' && (
            <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-medium text-[#B68D40]">
                  Contagem regressiva · Rumo aos {stats.nextAnniversaryYearNumber}{' '}
                  anos {anchorMeta.anniLabel}
                </p>
                <p className="mt-2 font-display text-4xl font-semibold text-[#9E2A4B] tabular-nums sm:text-5xl">
                  Faltam {stats.nextAnniversaryDays}{' '}
                  {stats.nextAnniversaryDays === 1 ? 'dia' : 'dias'}
                </p>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#6B545A]">
                  Para celebrarmos mais um ciclo dessa data especial. Mas todos os dias são motivo de celebração quando se divide a vida com você.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onCelebrate(['#B68D40', '#DFC38C', '#D96B84', '#FFFFFF'])
                }
                className="rounded-lg bg-[#9E2A4B] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#84213E] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Brindar nosso futuro
              </button>
            </div>
          )}
        </div>

        {/* Interactive Milestones Strip */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MILESTONES.map((item) => {
            const isSelected = activeMilestone === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveMilestone(item.id)}
                className={`rounded-xl border p-5 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'border-[#C9A25B] bg-[#FFFDFB] shadow-sm'
                    : 'border-[#EDE2DF] bg-white/70 hover:border-[#DEC5A0] hover:bg-white'
                }`}
              >
                <p className="text-xs font-medium text-[#B68D40]">
                  {item.dateLabel}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-semibold text-[#2D1E22]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#6B545A]">
                  {item.detail}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
