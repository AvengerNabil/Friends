/**
 * Original copyright-safe ambient soundscape engine using Web Audio API,
 * with seamless support for a user-supplied audio file (e.g., /audio/theme.mp3).
 * Never autoplays without explicit user interaction.
 */

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private intervalId: number | null = null;
  private activeOscillators: OscillatorNode[] = [];
  private htmlAudio: HTMLAudioElement | null = null;
  private isPlayingState = false;
  private volume = 0.35;
  private customSrc = '';
  private chordIndex = 0;

  // Warm, nostalgic cinematic brotherhood chord progression (D major9 -> Bm7 -> Gmaj9 -> Asus2)
  private readonly chords: number[][] = [
    [146.83, 220.0, 277.18, 329.63, 369.99],
    [123.47, 185.0, 220.0, 293.66, 369.99],
    [98.0, 146.83, 220.0, 246.94, 369.99],
    [110.0, 164.81, 220.0, 246.94, 329.63],
  ];

  public configure(customSrc: string, initialVolume: number) {
    this.customSrc = customSrc.trim();
    this.volume = Math.max(0, Math.min(1, initialVolume));
  }

  public getIsPlaying(): boolean {
    return this.isPlayingState;
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.htmlAudio) {
      this.htmlAudio.volume = this.volume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume * 0.28, this.ctx.currentTime, 0.12);
    }
  }

  public async play(): Promise<boolean> {
    if (this.isPlayingState) return true;

    if (this.customSrc) {
      try {
        if (!this.htmlAudio) {
          this.htmlAudio = new Audio(this.customSrc);
          this.htmlAudio.loop = true;
          this.htmlAudio.volume = this.volume;
        }
        await this.htmlAudio.play();
        this.isPlayingState = true;
        return true;
      } catch {
        // Fallback smoothly to original built-in ambient synth if custom file is missing
        this.htmlAudio = null;
      }
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        Math.max(0.001, this.volume * 0.28),
        this.ctx.currentTime + 1.4
      );
      this.masterGain.connect(this.ctx.destination);

      this.isPlayingState = true;
      this.triggerChord();
      this.intervalId = window.setInterval(() => {
        if (this.isPlayingState) {
          this.triggerChord();
        }
      }, 6400);
      return true;
    } catch {
      return false;
    }
  }

  public pause() {
    this.isPlayingState = false;

    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }

    if (this.intervalId !== null) {
      window.clearInterval(this.intervalId);
      this.intervalId = null;
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0001, now, 0.25);
    }

    const oldOscs = this.activeOscillators;
    this.activeOscillators = [];
    window.setTimeout(() => {
      oldOscs.forEach((osc) => {
        try {
          osc.stop();
          osc.disconnect();
        } catch {
          // Already stopped
        }
      });
    }, 900);
  }

  /** Soft gentle cinematic swell chime for the Final Surprise reveal */
  public playSoftChime() {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const now = this.ctx.currentTime;
      const notes = [293.66, 440.0, 554.37, 659.25];
      notes.forEach((freq, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const filter = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.16);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(1400, now);

        const peak = Math.max(0.02, this.volume * 0.12);
        gain.gain.setValueAtTime(0.0001, now + idx * 0.16);
        gain.gain.linearRampToValueAtTime(peak, now + idx * 0.16 + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 3.6);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now + idx * 0.16);
        osc.stop(now + idx * 0.16 + 3.8);
      });
    } catch {
      // Audio playback is strictly optional
    }
  }

  private triggerChord() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const freqs = this.chords[this.chordIndex % this.chords.length];
    this.chordIndex += 1;

    freqs.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = i === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((i % 2 === 0 ? 1 : -1) * 4, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(920, now);

      const level = i === 0 ? 0.24 : 0.14;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(level, now + 2.1);
      noteGain.gain.linearRampToValueAtTime(level * 0.72, now + 4.8);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 7.2);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 7.4);

      this.activeOscillators.push(osc);
      osc.onended = () => {
        this.activeOscillators = this.activeOscillators.filter((o) => o !== osc);
      };
    });
  }
}

export const ambientAudio = new AmbientAudioEngine();
