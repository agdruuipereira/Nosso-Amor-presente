import {
  ExternalLink,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { PlaylistTrack } from '../data/giftData';

interface RomanticPlaylistProps {
  tracks: PlaylistTrack[];
  currentTrackIndex: number;
  isPlaying: boolean;
  volume: number;
  onTogglePlay: () => void;
  onSelectTrack: (index: number) => void;
  onPrevTrack: () => void;
  onNextTrack: () => void;
  onVolumeChange: (vol: number) => void;
}

export function RomanticPlaylist({
  tracks,
  currentTrackIndex,
  isPlaying,
  volume,
  onTogglePlay,
  onSelectTrack,
  onPrevTrack,
  onNextTrack,
  onVolumeChange,
}: RomanticPlaylistProps) {
  const currentTrack = tracks[currentTrackIndex] ?? tracks[0];

  return (
    <section
      id="playlist"
      className="py-20 md:py-28 border-t gold-hairline"
      aria-labelledby="playlist-heading"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
            Trilha sonora romântica · Piano e cordas suaves
          </p>
          <h2
            id="playlist-heading"
            className="mt-2 text-3xl font-semibold tracking-tight text-[#2D1E22] sm:text-4xl lg:text-5xl"
          >
            A melodia feita para embalar o nosso amor
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#6B545A]">
            Aperte o play para ouvir uma trilha sonora suave ao fundo enquanto lê a carta e passeia pelas nossas lembranças.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Featured Romantic Player Console */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#DFC7A0] bg-gradient-to-b from-[#2E1820] to-[#1F1016] p-7 sm:p-9 text-white lg:col-span-5">
            <div>
              <div className="flex items-center justify-between text-xs text-[#E5C999]">
                <span>Tocando agora · Trilha suave</span>
                <span className="tabular-nums">
                  {String(currentTrackIndex + 1).padStart(2, '0')} /{' '}
                  {String(tracks.length).padStart(2, '0')}
                </span>
              </div>

              {/* Minimalist Vinyl / Gold Ring Visual */}
              <div className="my-8 flex items-center gap-5">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-[#DFC38C]/50 bg-[#3C202A]">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#D4B06A] to-[#9F7731] text-[#1F1016]">
                    <Music className="h-4 w-4" />
                  </div>
                </div>
                <div className="min-w-0">
                  <h3 className="truncate font-display text-3xl font-semibold text-white">
                    {currentTrack?.title}
                  </h3>
                  <p className="mt-1 truncate text-xs text-[#DECBD1]">
                    {currentTrack?.artist}
                  </p>
                </div>
              </div>

              {currentTrack && (
                <p className="font-display text-xl italic leading-relaxed text-[#F5E6EA]">
                  “{currentTrack.dedication}”
                </p>
              )}
            </div>

            {/* Playback Controls */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrevTrack}
                    aria-label="Música anterior"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onTogglePlay}
                    aria-label={isPlaying ? 'Pausar trilha' : 'Tocar trilha'}
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C9A25B] text-[#1F1016] transition-transform duration-150 hover:scale-105 hover:bg-[#D9B672] cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-current" />
                    ) : (
                      <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onNextTrack}
                    aria-label="Próxima música"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                </div>

                {/* Soft Soundwave Indicator (active when playing) */}
                <div
                  className="flex h-6 items-end gap-1"
                  aria-hidden="true"
                >
                  {[0, 1, 2, 3].map((bar) => (
                    <span
                      key={bar}
                      className={`w-1 rounded-full bg-[#DFC38C] transition-opacity ${
                        isPlaying
                          ? 'h-5 audio-bar opacity-90'
                          : 'h-1.5 opacity-30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Volume Control */}
              <div className="mt-5 flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onVolumeChange(volume > 0 ? 0 : 0.48)}
                  aria-label={volume === 0 ? 'Ativar som' : 'Silenciar som'}
                  className="text-white/75 hover:text-white cursor-pointer"
                >
                  {volume === 0 ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                </button>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.02}
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  aria-label="Volume da trilha sonora"
                  className="h-1.5 w-full cursor-pointer accent-[#C9A25B]"
                />
                <span className="w-9 text-right text-xs text-[#DECBD1] tabular-nums">
                  {Math.round(volume * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Right: Curated Tracklist */}
          <div className="flex flex-col justify-between rounded-2xl border gold-hairline bg-white p-6 sm:p-8 lg:col-span-7">
            <div className="divide-y divide-[#F3E7E3]">
              {tracks.map((track, idx) => {
                const isActive = idx === currentTrackIndex;
                return (
                  <div
                    key={track.id}
                    className={`flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0 transition-colors ${
                      isActive ? 'text-[#9E2A4B]' : 'text-[#2D1E22]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectTrack(idx)}
                      className="group flex flex-1 items-start gap-4 text-left cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-medium tabular-nums transition-colors ${
                          isActive
                            ? 'border-[#9E2A4B] bg-[#9E2A4B] text-white'
                            : 'border-[#E6D5C3] text-[#6B545A] group-hover:border-[#C9A25B] group-hover:text-[#9E2A4B]'
                        }`}
                      >
                        {isActive && isPlaying ? (
                          <Pause className="h-3.5 w-3.5 fill-current" />
                        ) : (
                          <Play className="h-3.5 w-3.5 translate-x-0.5 fill-current" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-xl font-semibold leading-tight">
                          {track.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6B545A]">
                          {track.artist}
                        </p>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#574248]">
                          {track.dedication}
                        </p>
                      </div>
                    </button>

                    <div className="flex shrink-0 items-center gap-3 pt-1">
                      {track.externalUrl && (
                        <a
                          href={track.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Abrir ${track.title} em nova aba`}
                          className="text-[#8C6A2E] hover:text-[#9E2A4B]"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <span className="text-xs text-[#6B545A] tabular-nums">
                        {track.duration}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 border-t border-[#F3E7E3] pt-5 text-xs text-[#6B545A]">
              Dica: a trilha suave continua tocando delicadamente enquanto você navega por todo o presente.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
