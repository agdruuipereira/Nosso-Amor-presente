// Soft Romantic Ambient Soundtrack Composer built with Web Audio API.
// Produces warm, velvety felt-piano arpeggios and gentle sustained string pads
// with zero external audio dependencies that could fail or break.

interface RomanticProgression {
  name: string;
  tempoMs: number;
  chords: number[][]; // Frequencies in Hz for lush romantic voicings
}

const PROGRESSIONS: RomanticProgression[] = [
  // 0: Pétalas ao Amanhecer (F Major romantic warmth: Fmaj7 - Dm9 - Bbmaj7 - C9)
  {
    name: 'Pétalas ao Amanhecer',
    tempoMs: 680,
    chords: [
      [174.61, 220.0, 261.63, 329.63, 440.0, 523.25], // Fmaj7
      [146.83, 220.0, 261.63, 329.63, 349.23, 523.25], // Dm9
      [116.54, 233.08, 293.66, 349.23, 440.0, 587.33], // Bbmaj7
      [130.81, 196.0, 261.63, 293.66, 329.63, 493.88], // Cadd9
    ],
  },
  // 1: Valsa em Rosa e Ouro (D Major waltz feel: Dmaj7 - Bm7 - Gmaj7 - A6)
  {
    name: 'Valsa em Rosa e Ouro',
    tempoMs: 580,
    chords: [
      [146.83, 220.0, 277.18, 293.66, 369.99, 554.37], // Dmaj7
      [123.47, 185.0, 246.94, 293.66, 369.99, 493.88], // Bm7
      [196.0, 246.94, 293.66, 369.99, 493.88, 587.33], // Gmaj7
      [110.0, 220.0, 277.18, 329.63, 369.99, 440.0], // A6
    ],
  },
  // 2: Nosso Silêncio Bonito (C Major gentle lullaby: Cmaj7 - Am9 - Fmaj7 - G6)
  {
    name: 'Nosso Silêncio Bonito',
    tempoMs: 740,
    chords: [
      [130.81, 196.0, 246.94, 261.63, 329.63, 493.88], // Cmaj7
      [110.0, 164.81, 246.94, 261.63, 329.63, 392.0], // Am9
      [174.61, 220.0, 261.63, 329.63, 440.0, 523.25], // Fmaj7
      [196.0, 246.94, 293.66, 329.63, 392.0, 493.88], // G6
    ],
  },
  // 3: Sob o Mesmo Céu Estrelado (Eb Major / C minor dreamy nocturne)
  {
    name: 'Sob o Mesmo Céu Estrelado',
    tempoMs: 780,
    chords: [
      [155.56, 233.08, 293.66, 311.13, 392.0, 466.16], // Ebmaj7
      [130.81, 196.0, 233.08, 311.13, 392.0, 523.25], // Cm7
      [207.65, 261.63, 311.13, 392.0, 466.16, 523.25], // Abmaj9
      [116.54, 233.08, 293.66, 349.23, 392.0, 466.16], // Bb6
    ],
  },
];

// Arpeggio index patterns that feel natural, lyrical, and romantic
const ARPEGGIO_PATTERN = [0, 2, 3, 5, 4, 3, 2, 4];

class RomanticSoundtrackEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmFilter: BiquadFilterNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private chordIndex = 0;
  private melodyIndex = 0;
  private isPlaying = false;
  private volume = 0.48;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.warmFilter = this.ctx.createBiquadFilter();
      this.warmFilter.type = 'lowpass';
      this.warmFilter.frequency.value = 1850;
      this.warmFilter.Q.value = 0.7;

      // Soft spatial echo for dreamy room warmth
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.value = 0.36;

      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.value = 0.28;

      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.26;

      this.warmFilter.connect(this.masterGain);
      this.warmFilter.connect(this.delayNode);
      this.delayNode.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      this.delayNode.connect(delayWet);
      delayWet.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playFeltPianoNote(freq: number, durationSec: number, gainPeak: number) {
    if (!this.ctx || !this.warmFilter) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    // Subtle harmonic shimmer one octave up at very low level
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);
    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(gainPeak, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    noteGain.connect(this.warmFilter);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.05);
    osc2.stop(now + durationSec + 0.05);
  }

  private playWarmPadChord(freqs: number[], durationSec: number) {
    if (!this.ctx || !this.warmFilter) return;
    const now = this.ctx.currentTime;

    // Pick 3 core tones (root, third/fifth, seventh) for lush gentle pad
    const padNotes = [freqs[0], freqs[2], freqs[3]];
    padNotes.forEach((f) => {
      if (!this.ctx || !this.warmFilter) return;
      const osc = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      padGain.gain.setValueAtTime(0.0001, now);
      padGain.gain.linearRampToValueAtTime(0.045, now + 1.1);
      padGain.gain.linearRampToValueAtTime(0.032, now + durationSec - 0.9);
      padGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

      osc.connect(padGain);
      padGain.connect(this.warmFilter);

      osc.start(now);
      osc.stop(now + durationSec + 0.08);
    });
  }

  private tick = () => {
    if (!this.isPlaying) return;
    const prog = PROGRESSIONS[this.melodyIndex % PROGRESSIONS.length];
    const chord = prog.chords[this.chordIndex % prog.chords.length];

    // On beat 0 of each chord, bloom the warm string pad
    if (this.step === 0) {
      this.playWarmPadChord(chord, (prog.tempoMs * ARPEGGIO_PATTERN.length) / 1000 + 0.6);
    }

    const noteIdx = ARPEGGIO_PATTERN[this.step % ARPEGGIO_PATTERN.length];
    const freq = chord[noteIdx % chord.length];
    const isAccent = this.step === 0 || this.step === 3;
    this.playFeltPianoNote(freq, isAccent ? 2.6 : 1.9, isAccent ? 0.14 : 0.095);

    // Occasional delicate high bell/harp sparkle on step 4
    if (this.step === 4 && chord[5]) {
      this.playFeltPianoNote(chord[5] * 2, 2.2, 0.035);
    }

    this.step += 1;
    if (this.step >= ARPEGGIO_PATTERN.length) {
      this.step = 0;
      this.chordIndex = (this.chordIndex + 1) % prog.chords.length;
    }

    this.timerId = window.setTimeout(this.tick, prog.tempoMs);
  };

  public start(melodyIndex?: number): boolean {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    if (typeof melodyIndex === 'number') {
      this.melodyIndex = melodyIndex;
    }

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, now + 0.8);

    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
    }
    this.step = 0;
    this.tick();
    return true;
  }

  public stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);
    }
  }

  public setMelody(melodyIndex: number) {
    this.melodyIndex = melodyIndex;
    this.chordIndex = 0;
    this.step = 0;
    if (this.isPlaying) {
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
      }
      this.tick();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.ctx && this.masterGain && this.isPlaying) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, this.volume), now + 0.15);
    }
  }
}

export const romanticAudio = new RomanticSoundtrackEngine();
