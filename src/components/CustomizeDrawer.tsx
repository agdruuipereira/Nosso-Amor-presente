import { useEffect, useState, type ChangeEvent } from 'react';
import { Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import type {
  GiftProfile,
  PhotoMemory,
  PlaylistTrack,
} from '../data/giftData';

export type CustomizeTab = 'carta' | 'fotos' | 'playlist';

interface CustomizeDrawerProps {
  open: boolean;
  initialTab: CustomizeTab;
  profile: GiftProfile;
  memories: PhotoMemory[];
  playlist: PlaylistTrack[];
  onClose: () => void;
  onUpdateProfile: (next: GiftProfile) => void;
  onUpdateMemories: (next: PhotoMemory[]) => void;
  onUpdatePlaylist: (next: PlaylistTrack[]) => void;
  onResetDefaults: () => void;
}

function resizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler imagem'));
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1200;
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = () => resolve(String(reader.result));
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function CustomizeDrawer({
  open,
  initialTab,
  profile,
  memories,
  playlist,
  onClose,
  onUpdateProfile,
  onUpdateMemories,
  onUpdatePlaylist,
  onResetDefaults,
}: CustomizeDrawerProps) {
  const [tab, setTab] = useState<CustomizeTab>(initialTab);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [newTrackTitle, setNewTrackTitle] = useState('');
  const [newTrackArtist, setNewTrackArtist] = useState('');
  const [newTrackDedication, setNewTrackDedication] = useState('');
  const [newTrackUrl, setNewTrackUrl] = useState('');

  useEffect(() => {
    if (open) {
      setTab(initialTab);
    }
  }, [open, initialTab]);

  if (!open) return null;

  const notifySaved = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(''), 2400);
  };

  const handlePhotoUpload = async (
    memoryId: string | 'new',
    e: ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageFile(file);
      if (memoryId === 'new') {
        const created: PhotoMemory = {
          id: `mem-${Date.now()}`,
          title: 'Nossa nova memória',
          date: 'Momento especial',
          location: 'Nosso lugar',
          caption: 'Um instante guardado com todo o meu amor.',
          imageUrl: dataUrl,
          aspect: memories.length % 2 === 0 ? 'wide' : 'tall',
        };
        onUpdateMemories([...memories, created]);
        notifySaved('Nova foto adicionada ao álbum.');
      } else {
        onUpdateMemories(
          memories.map((m) =>
            m.id === memoryId ? { ...m, imageUrl: dataUrl } : m
          )
        );
        notifySaved('Foto atualizada com sucesso.');
      }
    } catch {
      notifySaved('Não foi possível carregar essa imagem.');
    } finally {
      e.target.value = '';
    }
  };

  const handleAddTrack = () => {
    if (!newTrackTitle.trim()) return;
    const nextTrack: PlaylistTrack = {
      id: `track-${Date.now()}`,
      title: newTrackTitle.trim(),
      artist: newTrackArtist.trim() || 'Nossa música especial',
      duration: '3:50',
      dedication:
        newTrackDedication.trim() ||
        'Uma música que sempre me lembra de você.',
      melodyIndex: playlist.length % 4,
      externalUrl: newTrackUrl.trim() || undefined,
    };
    onUpdatePlaylist([...playlist, nextTrack]);
    setNewTrackTitle('');
    setNewTrackArtist('');
    setNewTrackDedication('');
    setNewTrackUrl('');
    notifySaved('Música adicionada à playlist.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Personalizar presente romântico"
      className="fixed inset-0 z-50 flex justify-end bg-[#180C10]/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col bg-[#FDF9F8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b gold-hairline bg-white px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#2D1E22]">
              Personalizar presente
            </h2>
            <p className="mt-0.5 text-xs text-[#6B545A]">
              Todas as alterações são salvas automaticamente neste navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar painel"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#6B545A] hover:bg-[#F5EAEB] hover:text-[#2D1E22] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b gold-hairline bg-white px-6 py-3">
          <div className="inline-flex items-center gap-1 rounded-lg bg-[#F5EAEB] p-1">
            {(
              [
                { id: 'carta', label: 'Nomes, data e carta' },
                { id: 'fotos', label: 'Nossas fotos' },
                { id: 'playlist', label: 'Playlist' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  tab === t.id
                    ? 'bg-white text-[#2D1E22] shadow-xs'
                    : 'text-[#6B545A] hover:text-[#2D1E22]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          {statusMessage && (
            <p className="mt-2 text-xs font-medium text-[#9E2A4B]">
              {statusMessage}
            </p>
          )}
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {tab === 'carta' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-medium text-[#6B545A]">
                  Como você chama sua esposa
                </label>
                <input
                  type="text"
                  value={profile.wifeName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, wifeName: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3.5 py-2.5 text-sm text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B545A]">
                  Sua assinatura no final da carta
                </label>
                <input
                  type="text"
                  value={profile.husbandName}
                  onChange={(e) =>
                    onUpdateProfile({ ...profile, husbandName: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3.5 py-2.5 text-sm text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-medium text-[#6B545A]">
                    Juntos desde
                  </label>
                  <input
                    type="date"
                    value={profile.startDate}
                    onChange={(e) =>
                      onUpdateProfile({ ...profile, startDate: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B545A]">
                    Casamento civil
                  </label>
                  <input
                    type="date"
                    value={profile.civilMarriageDate}
                    onChange={(e) =>
                      onUpdateProfile({
                        ...profile,
                        civilMarriageDate: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#6B545A]">
                    Casamento religioso
                  </label>
                  <input
                    type="date"
                    value={profile.religiousMarriageDate}
                    onChange={(e) =>
                      onUpdateProfile({
                        ...profile,
                        religiousMarriageDate: e.target.value,
                      })
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B545A]">
                  Saudação da carta
                </label>
                <input
                  type="text"
                  value={profile.letterSalutation}
                  onChange={(e) =>
                    onUpdateProfile({
                      ...profile,
                      letterSalutation: e.target.value,
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3.5 py-2.5 text-sm text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B545A]">
                  Mensagem especial de amor (separe parágrafos com uma linha em branco)
                </label>
                <textarea
                  rows={8}
                  value={profile.letterParagraphs.join('\n\n')}
                  onChange={(e) =>
                    onUpdateProfile({
                      ...profile,
                      letterParagraphs: e.target.value
                        .split(/\n\s*\n/)
                        .map((p) => p.trim())
                        .filter(Boolean),
                    })
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#E2D3CE] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
              </div>
            </div>
          )}

          {tab === 'fotos' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-[#D8BE8F] bg-white p-4">
                <div>
                  <p className="text-sm font-medium text-[#2D1E22]">
                    Adicionar uma foto nossa
                  </p>
                  <p className="text-xs text-[#6B545A]">
                    Envie diretamente do computador ou celular.
                  </p>
                </div>
                <label className="inline-flex items-center gap-2 rounded-lg bg-[#9E2A4B] px-4 py-2 text-xs font-medium text-white hover:bg-[#84213E] whitespace-nowrap shrink-0 cursor-pointer">
                  <Upload className="h-3.5 w-3.5" />
                  Escolher foto
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => void handlePhotoUpload('new', e)}
                  />
                </label>
              </div>

              {memories.map((memory) => (
                <div
                  key={memory.id}
                  className="rounded-xl border gold-hairline bg-white p-4 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={memory.imageUrl}
                      alt={memory.title}
                      referrerPolicy="no-referrer"
                      className="h-16 w-16 rounded-lg object-cover shrink-0 bg-[#F5EAEB]"
                    />
                    <div className="flex flex-1 flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#D8BE8F] bg-[#FDF9F4] px-3 py-1.5 text-xs font-medium text-[#7A591F] hover:bg-[#F7EEDB] cursor-pointer">
                        <Upload className="h-3.5 w-3.5" />
                        Trocar imagem
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => void handlePhotoUpload(memory.id, e)}
                        />
                      </label>
                      {memories.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateMemories(
                              memories.filter((m) => m.id !== memory.id)
                            )
                          }
                          aria-label="Remover foto"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-[#6B545A] hover:bg-[#F9E7EC] hover:text-[#9E2A4B] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    <input
                      type="text"
                      value={memory.title}
                      placeholder="Título da memória"
                      onChange={(e) =>
                        onUpdateMemories(
                          memories.map((m) =>
                            m.id === memory.id
                              ? { ...m, title: e.target.value }
                              : m
                          )
                        )
                      }
                      className="rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none sm:col-span-2"
                    />
                    <input
                      type="text"
                      value={memory.date}
                      placeholder="Data ou época"
                      onChange={(e) =>
                        onUpdateMemories(
                          memories.map((m) =>
                            m.id === memory.id
                              ? { ...m, date: e.target.value }
                              : m
                          )
                        )
                      }
                      className="rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={memory.location}
                      placeholder="Lugar"
                      onChange={(e) =>
                        onUpdateMemories(
                          memories.map((m) =>
                            m.id === memory.id
                              ? { ...m, location: e.target.value }
                              : m
                          )
                        )
                      }
                      className="rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                    />
                    <textarea
                      rows={2}
                      value={memory.caption}
                      placeholder="Legenda romântica"
                      onChange={(e) =>
                        onUpdateMemories(
                          memories.map((m) =>
                            m.id === memory.id
                              ? { ...m, caption: e.target.value }
                              : m
                          )
                        )
                      }
                      className="rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none sm:col-span-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'playlist' && (
            <div className="space-y-5">
              <div className="rounded-xl border gold-hairline bg-white p-4 space-y-3">
                <p className="text-sm font-medium text-[#2D1E22]">
                  Adicionar música à nossa playlist
                </p>
                <input
                  type="text"
                  value={newTrackTitle}
                  onChange={(e) => setNewTrackTitle(e.target.value)}
                  placeholder="Nome da música"
                  className="w-full rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
                <input
                  type="text"
                  value={newTrackArtist}
                  onChange={(e) => setNewTrackArtist(e.target.value)}
                  placeholder="Artista"
                  className="w-full rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
                <input
                  type="text"
                  value={newTrackDedication}
                  onChange={(e) => setNewTrackDedication(e.target.value)}
                  placeholder="Por que essa música é especial para nós?"
                  className="w-full rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
                <input
                  type="url"
                  value={newTrackUrl}
                  onChange={(e) => setNewTrackUrl(e.target.value)}
                  placeholder="Link opcional (Spotify ou YouTube)"
                  className="w-full rounded-lg border border-[#E2D3CE] px-3 py-2 text-xs text-[#2D1E22] focus:border-[#9E2A4B] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddTrack}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#9E2A4B] px-4 py-2 text-xs font-medium text-white hover:bg-[#84213E] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Adicionar à playlist
                </button>
              </div>

              <div className="space-y-2.5">
                {playlist.map((track) => (
                  <div
                    key={track.id}
                    className="flex items-center justify-between gap-3 rounded-xl border gold-hairline bg-white px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-[#2D1E22]">
                        {track.title}
                      </p>
                      <p className="truncate text-xs text-[#6B545A]">
                        {track.artist}
                      </p>
                    </div>
                    {playlist.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          onUpdatePlaylist(
                            playlist.filter((t) => t.id !== track.id)
                          )
                        }
                        aria-label={`Remover ${track.title}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#6B545A] hover:bg-[#F9E7EC] hover:text-[#9E2A4B] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t gold-hairline bg-white px-6 py-4">
          <button
            type="button"
            onClick={() => {
              onResetDefaults();
              notifySaved('Presente restaurado para o modelo original.');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6B545A] hover:text-[#9E2A4B] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Restaurar padrão
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#9E2A4B] px-5 py-2 text-xs font-medium text-white hover:bg-[#84213E] cursor-pointer"
          >
            Concluir
          </button>
        </div>
      </div>
    </div>
  );
}
