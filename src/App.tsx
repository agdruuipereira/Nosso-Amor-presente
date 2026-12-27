import { useEffect, useState } from 'react';
import { Pause, Play, SlidersHorizontal, Sparkles } from 'lucide-react';
import { romanticAudio } from './audio/romanticSoundtrack';
import {
  CustomizeDrawer,
  type CustomizeTab,
} from './components/CustomizeDrawer';
import { LoveCounter } from './components/LoveCounter';
import { LoveLetter } from './components/LoveLetter';
import { MemoryGallery } from './components/MemoryGallery';
import { MoodDailyCards } from './components/MoodDailyCards';
import { PetalCanvas } from './components/PetalCanvas';
import { RomanticPlaylist } from './components/RomanticPlaylist';
import { RoseGarden } from './components/RoseGarden';
import {
  DEFAULT_MEMORIES,
  DEFAULT_PLAYLIST,
  DEFAULT_PROFILE,
  HERO_BOUQUET_IMAGE,
  type GiftProfile,
  type MoodId,
  type PhotoMemory,
  type PlaylistTrack,
} from './data/giftData';

const STORAGE_KEYS = {
  profile: 'nosso_amor_profile_v2',
  memories: 'nosso_amor_memories_v2',
  playlist: 'nosso_amor_playlist_v1',
  flipped: 'nosso_amor_flipped_v1',
  favorites: 'nosso_amor_favorites_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [profile, setProfile] = useState<GiftProfile>(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [memories, setMemories] = useState<PhotoMemory[]>(() =>
    readStorage(STORAGE_KEYS.memories, DEFAULT_MEMORIES)
  );
  const [playlist, setPlaylist] = useState<PlaylistTrack[]>(() =>
    readStorage(STORAGE_KEYS.playlist, DEFAULT_PLAYLIST)
  );
  const [flippedIds, setFlippedIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.flipped, [])
  );
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.favorites, [])
  );

  const [selectedMood, setSelectedMood] = useState<MoodId>('feliz');
  const [petalsEnabled, setPetalsEnabled] = useState(true);
  const [burstKey, setBurstKey] = useState(0);
  const [burstColors, setBurstColors] = useState<string[] | undefined>(
    undefined
  );

  // Romantic background soundtrack state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.48);

  // Hero bouquet fallback state
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  // Customize drawer state
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [customizeTab, setCustomizeTab] = useState<CustomizeTab>('carta');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [profile]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.memories,
        JSON.stringify(memories)
      );
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [memories]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.playlist,
        JSON.stringify(playlist)
      );
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [playlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.flipped,
        JSON.stringify(flippedIds)
      );
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [flippedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.favorites,
        JSON.stringify(favoriteIds)
      );
    } catch {
      // Ignore storage quota issues gracefully
    }
  }, [favoriteIds]);

  useEffect(() => {
    return () => {
      romanticAudio.stop();
    };
  }, []);

  const triggerPetalBurst = (colors?: string[]) => {
    setBurstColors(colors);
    setBurstKey((k) => k + 1);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      romanticAudio.stop();
      setIsPlaying(false);
    } else {
      const track = playlist[currentTrackIndex] ?? playlist[0];
      romanticAudio.setVolume(volume);
      romanticAudio.start(track?.melodyIndex ?? 0);
      setIsPlaying(true);
    }
  };

  const handleSelectTrack = (index: number) => {
    const target = playlist[index];
    if (!target) return;
    if (index === currentTrackIndex && isPlaying) {
      romanticAudio.stop();
      setIsPlaying(false);
      return;
    }
    setCurrentTrackIndex(index);
    romanticAudio.setVolume(volume);
    if (isPlaying) {
      romanticAudio.setMelody(target.melodyIndex);
    } else {
      romanticAudio.start(target.melodyIndex);
      setIsPlaying(true);
    }
  };

  const handlePrevTrack = () => {
    const nextIdx =
      (currentTrackIndex - 1 + playlist.length) % playlist.length;
    handleSelectTrack(nextIdx);
  };

  const handleNextTrack = () => {
    const nextIdx = (currentTrackIndex + 1) % playlist.length;
    handleSelectTrack(nextIdx);
  };

  const handleVolumeChange = (nextVol: number) => {
    setVolume(nextVol);
    romanticAudio.setVolume(nextVol);
  };

  const handleOpenGiftExperience = () => {
    if (!isPlaying) {
      const track = playlist[currentTrackIndex] ?? playlist[0];
      romanticAudio.setVolume(volume);
      romanticAudio.start(track?.melodyIndex ?? 0);
      setIsPlaying(true);
    }
    triggerPetalBurst(['#A92646', '#D96B84', '#DFC38C', '#F7C9D6', '#FFFFFF']);
    const el = document.getElementById('cartoes');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleToggleFlip = (id: string) => {
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleResetDefaults = () => {
    setProfile(DEFAULT_PROFILE);
    setMemories(DEFAULT_MEMORIES);
    setPlaylist(DEFAULT_PLAYLIST);
    setFlippedIds([]);
    setFavoriteIds([]);
    setCurrentTrackIndex(0);
    Object.values(STORAGE_KEYS).forEach((k) => {
      try {
        window.localStorage.removeItem(k);
      } catch {
        // Ignore
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#FDF9F8] text-[#2D1E22]">
      {/* Falling Rose Petals Canvas Overlay */}
      <PetalCanvas
        enabled={petalsEnabled}
        burstColors={burstColors}
        burstKey={burstKey}
      />

      {/* Top Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-30 border-b gold-hairline bg-[#FDF9F8]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#inicio"
            className="font-display text-2xl font-semibold tracking-tight text-[#9E2A4B] whitespace-nowrap shrink-0"
          >
            Nosso Amor
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Navegação do presente"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#574248]"
          >
            <a
              href="#cartoes"
              className="hover:text-[#9E2A4B] transition-colors whitespace-nowrap shrink-0"
            >
              Cartões
            </a>
            <a
              href="#carta"
              className="hover:text-[#9E2A4B] transition-colors whitespace-nowrap shrink-0"
            >
              Carta
            </a>
            <a
              href="#rosas"
              className="hover:text-[#9E2A4B] transition-colors whitespace-nowrap shrink-0"
            >
              Rosas
            </a>
            <a
              href="#nosso-tempo"
              className="hover:text-[#9E2A4B] transition-colors whitespace-nowrap shrink-0"
            >
              Nosso Tempo
            </a>
            <a
              href="#memorias"
              className="hover:text-[#9E2A4B] transition-colors whitespace-nowrap shrink-0"
            >
              Memórias
            </a>
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A4B] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#84213E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" />
                  Pausar trilha
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Tocar trilha
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Split-Screen Editorial Hero */}
        <section id="inicio" className="py-14 md:py-20 lg:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              {/* Left Column: Typographic Hierarchy & Invitation */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium tracking-wide text-[#9E2A4B]">
                  Um presente especial · Para {profile.wifeName}
                </p>

                <h1 className="mt-4 text-4xl font-semibold leading-[1.12] tracking-tight text-[#2D1E22] sm:text-5xl lg:text-[3.5rem]">
                  {profile.heroTitle}
                </h1>

                <p className="mt-6 max-w-xl text-base leading-relaxed text-[#574248]">
                  {profile.heroIntro}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handleOpenGiftExperience}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A4B] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#84213E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Abrir presente com música
                  </button>
                  <a
                    href="#carta"
                    className="inline-flex items-center rounded-lg border border-[#D8BE8F] bg-white px-5 py-3 text-sm font-medium text-[#7A591F] transition-colors hover:bg-[#FDF9F4] whitespace-nowrap shrink-0"
                  >
                    Ler carta de amor
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#EFE2DE] pt-6 text-xs text-[#6B545A]">
                  <button
                    type="button"
                    onClick={() => setPetalsEnabled((v) => !v)}
                    className="inline-flex items-center gap-1.5 font-medium text-[#7A591F] hover:text-[#9E2A4B] cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {petalsEnabled ? 'Pausar pétalas' : 'Ativar pétalas'}
                  </button>
                  <span aria-hidden="true">·</span>
                  <a
                    href="#playlist"
                    className="hover:text-[#9E2A4B] transition-colors whitespace-nowrap"
                  >
                    Ver nossa playlist
                  </a>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomizeTab('carta');
                      setCustomizeOpen(true);
                    }}
                    className="hover:text-[#9E2A4B] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Personalizar presente
                  </button>
                </div>
              </div>

              {/* Right Column: Matching-Height Multicolored Roses Bouquet */}
              <div className="lg:col-span-6">
                <div className="relative h-80 sm:h-[440px] lg:h-full overflow-hidden rounded-2xl border border-[#DFC7A0] bg-[#F6EAE7] shadow-sm">
                  {!heroImageFailed ? (
                    <img
                      src={HERO_BOUQUET_IMAGE}
                      alt="Nosso retrato de casamento sorrindo sob o véu"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImageFailed(true)}
                      className="h-full w-full object-cover object-[50%_30%]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7DFE6] via-[#FDF7F4] to-[#EED9B3] p-10 text-center">
                      <p className="font-display text-4xl italic text-[#9E2A4B]">
                        Nosso Amor
                      </p>
                      <p className="mt-2 text-sm text-[#6B545A]">
                        Para celebrar cada detalhe da nossa história
                      </p>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241117]/75 via-[#241117]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="text-xs text-[#F3DEC0]">
                      Nossa história · Amor eterno
                    </p>
                    <p className="mt-1 font-display text-2xl italic text-white">
                      “Cada instante ao seu lado guarda um motivo pelo qual eu amo você.”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-Width 4-Column Overview Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-b gold-hairline py-6 lg:grid-cols-4">
              <div>
                <p className="font-display text-xl font-semibold text-[#2D1E22]">
                  Cartões e versículos
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B545A]">
                  Frases de amor, encorajamento e Palavra de Deus para cada humor
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#2D1E22]">
                  7 cores de rosas
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B545A]">
                  Toque em cada flor para ler sua dedicatória e soltar pétalas
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#2D1E22]">
                  Contador ao vivo
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B545A]">
                  Anos, dias, segundos e batidas do coração juntos
                </p>
              </div>
              <div>
                <p className="font-display text-xl font-semibold text-[#2D1E22]">
                  Trilha sonora suave
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#6B545A]">
                  Piano romântico tocando delicadamente enquanto você lê
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Mood Selector & Daily Flip Cards */}
        <MoodDailyCards
          selectedMood={selectedMood}
          onSelectMood={(mood, colors) => {
            setSelectedMood(mood);
            triggerPetalBurst(colors);
          }}
          flippedIds={flippedIds}
          onToggleFlip={handleToggleFlip}
          favoriteIds={favoriteIds}
          onToggleFavorite={handleToggleFavorite}
          wifeName={profile.wifeName}
        />

        {/* Wax-Sealed Special Love Letter */}
        <LoveLetter
          profile={profile}
          onUnseal={() =>
            triggerPetalBurst(['#B68D40', '#DFC38C', '#D96B84', '#A92646'])
          }
        />

        {/* Interactive Garden of Roses of All Colors */}
        <RoseGarden onRoseBloom={(colors) => triggerPetalBurst(colors)} />

        {/* Interactive Romantic Time-Together Counter */}
        <LoveCounter
          startDate={profile.startDate}
          civilMarriageDate={profile.civilMarriageDate}
          religiousMarriageDate={profile.religiousMarriageDate}
          onCelebrate={(colors) => triggerPetalBurst(colors)}
        />

        {/* Couple Photo Memories Gallery with Lightbox */}
        <MemoryGallery
          memories={memories}
          onOpenCustomizePhotos={() => {
            setCustomizeTab('fotos');
            setCustomizeOpen(true);
          }}
        />

        {/* Romantic Playlist & Soft Background Soundtrack */}
        <RomanticPlaylist
          tracks={playlist}
          currentTrackIndex={currentTrackIndex}
          isPlaying={isPlaying}
          volume={volume}
          onTogglePlay={handleTogglePlay}
          onSelectTrack={handleSelectTrack}
          onPrevTrack={handlePrevTrack}
          onNextTrack={handleNextTrack}
          onVolumeChange={handleVolumeChange}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t gold-hairline bg-white py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left lg:px-8">
          <div>
            <p className="font-display text-2xl font-semibold text-[#9E2A4B]">
              Nosso Amor
            </p>
            <p className="mt-1 text-xs text-[#6B545A]">
              Feito com carinho para {profile.wifeName} · {profile.husbandName}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setPetalsEnabled((v) => !v)}
              className="rounded-lg border border-[#E6D5C3] px-4 py-2 text-xs font-medium text-[#574248] transition-colors hover:bg-[#FDF9F8] whitespace-nowrap cursor-pointer"
            >
              {petalsEnabled ? 'Pausar pétalas' : 'Ativar pétalas'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCustomizeTab('carta');
                setCustomizeOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-[#D8BE8F] bg-[#FDF9F4] px-4 py-2 text-xs font-medium text-[#7A591F] transition-colors hover:bg-[#F7EEDB] whitespace-nowrap cursor-pointer"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Personalizar presente
            </button>
          </div>
        </div>
      </footer>

      {/* Customization Slide-Over Drawer */}
      <CustomizeDrawer
        open={customizeOpen}
        initialTab={customizeTab}
        profile={profile}
        memories={memories}
        playlist={playlist}
        onClose={() => setCustomizeOpen(false)}
        onUpdateProfile={setProfile}
        onUpdateMemories={setMemories}
        onUpdatePlaylist={setPlaylist}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
