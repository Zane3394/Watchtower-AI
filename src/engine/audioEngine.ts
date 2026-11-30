// Composed Calming Nordic Piano Soundtrack & Gentle Weather Web Audio Engine
// Zero continuous drone/hum · Real 16-bar melodic composition · Stereo Convolver Reverb · HMR-safe cleanup

interface GlobalAudioState {
  ctx: AudioContext | null;
  timers: number[];
}

declare global {
  interface Window {
    __watchtowerAudioState?: GlobalAudioState;
  }
}

/** Close any previous AudioContext & timers left alive across Vite HMR updates so no old hum can ever persist */
function cleanupPreviousGlobalAudio() {
  if (typeof window === 'undefined') return;
  const prev = window.__watchtowerAudioState;
  if (prev) {
    prev.timers.forEach((id) => {
      window.clearTimeout(id);
      window.clearInterval(id);
    });
    if (prev.ctx && prev.ctx.state !== 'closed') {
      prev.ctx.close().catch(() => {});
    }
  }
  window.__watchtowerAudioState = { ctx: null, timers: [] };
}

cleanupPreviousGlobalAudio();

// Musical note frequencies (Hz) for a warm, lyrical C Major / Fmaj7 neoclassical piano ballad
const N: Record<string, number> = {
  E2: 82.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
};

interface Measure {
  /** Flowing 8-step left-hand arpeggio pattern (steady eighth notes at ~70 BPM) */
  lh: (string | null)[];
  /** Lyrical, composed right-hand melody line (null = hold / rest) */
  rh: (string | null)[];
}

/**
 * Original 16-bar calming neoclassical piano composition ("Fjord Dawn").
 * Steady, tender, predictable harmony & singing melody — zero random plinks, zero ominous hum.
 */
const FJORD_PIANO_SCORE: Measure[] = [
  // Section A — Warm & Serene (Fmaj7 -> Cadd9 -> G6 -> Am9)
  { lh: ['F2', 'C3', 'G3', 'A3', 'C4', 'A3', 'G3', 'C3'], rh: ['E5', null, null, 'D5', 'C5', null, null, null] },
  { lh: ['F2', 'C3', 'G3', 'A3', 'C4', 'A3', 'G3', 'C3'], rh: ['A4', null, 'C5', null, 'G4', null, null, null] },
  { lh: ['C3', 'G3', 'D4', 'E4', 'G4', 'E4', 'D4', 'G3'], rh: ['E5', null, null, 'G5', 'E5', null, 'D5', null] },
  { lh: ['C3', 'G3', 'D4', 'E4', 'G4', 'E4', 'D4', 'G3'], rh: ['C5', null, null, null, null, null, 'D5', null] },
  { lh: ['G2', 'D3', 'A3', 'B3', 'D4', 'B3', 'A3', 'D3'], rh: ['B4', null, null, 'C5', 'D5', null, 'G4', null] },
  { lh: ['G2', 'D3', 'A3', 'B3', 'D4', 'B3', 'A3', 'D3'], rh: ['A4', null, 'B4', null, 'D5', null, null, null] },
  { lh: ['A2', 'E3', 'B3', 'C4', 'E4', 'C4', 'B3', 'E3'], rh: ['C5', null, null, 'B4', 'A4', null, 'E4', null] },
  { lh: ['A2', 'E3', 'B3', 'C4', 'E4', 'C4', 'B3', 'E3'], rh: ['G4', null, null, null, 'E4', null, null, null] },

  // Section B — Gentle Lift & Peaceful Resolution
  { lh: ['F2', 'C3', 'A3', 'C4', 'E4', 'C4', 'A3', 'C3'], rh: ['A4', null, 'C5', null, 'E5', null, 'F5', null] },
  { lh: ['F2', 'C3', 'A3', 'C4', 'E4', 'C4', 'A3', 'C3'], rh: ['E5', null, null, 'D5', 'C5', null, null, null] },
  { lh: ['G2', 'D3', 'B3', 'D4', 'G4', 'D4', 'B3', 'D3'], rh: ['D5', null, 'E5', null, 'G5', null, 'E5', null] },
  { lh: ['G2', 'D3', 'B3', 'D4', 'G4', 'D4', 'B3', 'D3'], rh: ['D5', null, null, null, 'B4', null, null, null] },
  { lh: ['E2', 'B2', 'G3', 'B3', 'E4', 'B3', 'G3', 'B2'], rh: ['B4', null, 'C5', null, 'D5', null, 'E5', null] },
  { lh: ['A2', 'E3', 'C4', 'E4', 'A4', 'E4', 'C4', 'E3'], rh: ['C5', null, null, 'B4', 'A4', null, 'G4', null] },
  { lh: ['D3', 'A3', 'E4', 'F4', 'A4', 'F4', 'E4', 'A3'], rh: ['A4', null, 'G4', null, 'E4', null, 'D4', null] },
  { lh: ['G2', 'D3', 'A3', 'B3', 'D4', 'B3', 'A3', 'D3'], rh: ['D4', null, null, null, 'G4', null, null, null] },
];

class WatchtowerAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicVolumeGain: GainNode | null = null;
  private sfxVolumeGain: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private sfxPianoBus: GainNode | null = null;
  private weatherGain: GainNode | null = null;
  private weatherFilter: BiquadFilterNode | null = null;
  private currentWeather: 'clear' | 'rain' | 'storm' | 'snow' = 'clear';
  private ambienceRunning = false;
  private musicTimer: number | null = null;
  private dropletTimer: number | null = null;
  private measureIdx = 0;
  private stepIdx = 0;
  private lastFootstepMs = 0;
  public enabled = true;
  public musicVolume = 0.75;
  public sfxVolume = 0.85;

  private trackTimer(id: number) {
    if (typeof window !== 'undefined' && window.__watchtowerAudioState) {
      window.__watchtowerAudioState.timers.push(id);
    }
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx || this.ctx.state === 'closed') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      if (window.__watchtowerAudioState) {
        window.__watchtowerAudioState.ctx = this.ctx;
      }
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.95;
      this.masterGain.connect(this.ctx.destination);

      this.musicVolumeGain = this.ctx.createGain();
      this.musicVolumeGain.gain.value = this.enabled ? this.musicVolume : 0.0;
      this.musicVolumeGain.connect(this.masterGain);

      this.sfxVolumeGain = this.ctx.createGain();
      this.sfxVolumeGain.gain.value = this.enabled ? this.sfxVolume : 0.0;
      this.sfxVolumeGain.connect(this.masterGain);

      this.musicBus = null;
      this.sfxPianoBus = null;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getMusicOutput(): AudioNode | null {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    return this.musicVolumeGain ?? this.masterGain ?? ctx.destination;
  }

  private getSfxOutput(): AudioNode | null {
    const ctx = this.ensureContext();
    if (!ctx) return null;
    return this.sfxVolumeGain ?? this.masterGain ?? ctx.destination;
  }

  private getOutput(): AudioNode | null {
    return this.getSfxOutput();
  }

  /** Synthesizes a warm stereo acoustic hall impulse response for realistic concert-piano resonance */
  private ensureMusicBus(ctx: AudioContext, out: AudioNode): GainNode {
    if (this.musicBus) return this.musicBus;

    const bus = ctx.createGain();
    bus.gain.value = 1.0;

    // Warm dry signal
    const dryGain = ctx.createGain();
    dryGain.gain.value = 0.72;
    bus.connect(dryGain);
    dryGain.connect(out);

    // Lush 2.4-second stereo studio reverb via ConvolverNode (no harsh metallic ring, pure warmth!)
    const reverbTime = 2.4;
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * reverbTime);
    const impulse = ctx.createBuffer(2, length, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const decay = Math.pow(1 - i / length, 2.8);
        const white = Math.random() * 2 - 1;
        // Soft lowpass smoothing inside the impulse so reverb tail is velvety warm
        lp = lp * 0.76 + white * 0.24;
        channelData[i] = lp * decay;
      }
    }

    const convolver = ctx.createConvolver();
    convolver.buffer = impulse;

    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.value = 1550;

    const wetGain = ctx.createGain();
    wetGain.gain.value = 0.42;

    bus.connect(convolver);
    convolver.connect(wetFilter);
    wetFilter.connect(wetGain);
    wetGain.connect(out);

    this.musicBus = bus;
    return bus;
  }

  private ensureSfxPianoBus(ctx: AudioContext, out: AudioNode): GainNode {
    if (this.sfxPianoBus) return this.sfxPianoBus;
    const bus = ctx.createGain();
    bus.gain.value = 0.95;
    bus.connect(out);
    this.sfxPianoBus = bus;
    return bus;
  }

  /** Warm acoustic felt-piano key synthesizer (expressive attack, natural harmonic decay) */
  private strikePiano(
    freq: number,
    velocity: number,
    durationSec: number,
    delaySec = 0,
    channel: 'music' | 'sfx' = 'music'
  ) {
    const ctx = this.ensureContext();
    const out = channel === 'music' ? this.getMusicOutput() : this.getSfxOutput();
    if (!ctx || !out || !this.enabled) return;

    const bus = channel === 'music' ? this.ensureMusicBus(ctx, out) : this.ensureSfxPianoBus(ctx, out);
    const start = ctx.currentTime + delaySec;

    // Dynamic warm piano lowpass envelope (mellow wooden sustain)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(2200, freq * 4.5), start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.4), start + durationSec * 0.7);
    filter.connect(bus);

    // 1. Singing pure fundamental
    const o1 = ctx.createOscillator();
    const g1 = ctx.createGain();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(freq, start);
    g1.gain.setValueAtTime(0.0001, start);
    g1.gain.linearRampToValueAtTime(velocity, start + 0.016);
    g1.gain.exponentialRampToValueAtTime(velocity * 0.44, start + 0.55);
    g1.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);
    o1.connect(g1);
    g1.connect(filter);
    o1.start(start);
    o1.stop(start + durationSec + 0.04);

    // 2. Acoustic body 2nd harmonic (triangle, slightly detuned for rich upright warmth)
    const o2 = ctx.createOscillator();
    const g2 = ctx.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(freq * 2.0015, start);
    g2.gain.setValueAtTime(0.0001, start);
    g2.gain.linearRampToValueAtTime(velocity * 0.25, start + 0.014);
    g2.gain.exponentialRampToValueAtTime(0.0001, start + durationSec * 0.48);
    o2.connect(g2);
    g2.connect(filter);
    o2.start(start);
    o2.stop(start + durationSec * 0.52);

    // 3. Soft 3rd harmonic sparkle (fades quickly like a real felt hammer)
    const o3 = ctx.createOscillator();
    const g3 = ctx.createGain();
    o3.type = 'sine';
    o3.frequency.setValueAtTime(freq * 3.0, start);
    g3.gain.setValueAtTime(0.0001, start);
    g3.gain.linearRampToValueAtTime(velocity * 0.06, start + 0.01);
    g3.gain.exponentialRampToValueAtTime(0.0001, start + durationSec * 0.22);
    o3.connect(g3);
    g3.connect(filter);
    o3.start(start);
    o3.stop(start + durationSec * 0.26);
  }

  /** Steps smoothly through the composed 16-bar piano piece at a calming ~70 BPM */
  private tickComposedMusic() {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;

    const measure = FJORD_PIANO_SCORE[this.measureIdx];
    const lhName = measure.lh[this.stepIdx];
    const rhName = measure.rh[this.stepIdx];

    // Gentle expressive downbeat accent + soft human dynamics
    const isDownbeat = this.stepIdx === 0;
    const lhVel = isDownbeat ? 0.025 : this.stepIdx === 4 ? 0.02 : 0.015;
    const rhVel = isDownbeat ? 0.031 : 0.026;

    if (lhName && N[lhName]) {
      this.strikePiano(N[lhName], lhVel, isDownbeat ? 3.4 : 2.1, 0);
    }
    if (rhName && N[rhName]) {
      // Subtle 14ms human rubato offset so melody breathes naturally over the left hand
      this.strikePiano(N[rhName], rhVel, 3.2, 0.014);
    }

    this.stepIdx++;
    if (this.stepIdx >= 8) {
      this.stepIdx = 0;
      this.measureIdx = (this.measureIdx + 1) % FJORD_PIANO_SCORE.length;
    }
  }

  /** Starts the composed calming background piano music + silent-when-clear weather bed */
  startOfficeAmbience() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    const musicOut = this.getMusicOutput();
    const sfxOut = this.getSfxOutput();
    if (!ctx || !musicOut || !sfxOut) return;

    this.ensureMusicBus(ctx, musicOut);

    if (!this.ambienceRunning) {
      // Soft rain/storm/snow bed — strictly 0.0 gain (completely silent!) in Clear mode
      const len = ctx.sampleRate * 4;
      const brownBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = brownBuf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.024 * white) / 1.024;
        data[i] = last * 2.8;
      }

      const wSrc = ctx.createBufferSource();
      wSrc.buffer = brownBuf;
      wSrc.loop = true;

      const wFilter = ctx.createBiquadFilter();
      wFilter.type = 'lowpass';
      wFilter.frequency.value = 340;
      wFilter.Q.value = 0.5;

      const wGain = ctx.createGain();
      wGain.gain.setValueAtTime(0.0, ctx.currentTime);

      wSrc.connect(wFilter);
      wFilter.connect(wGain);
      wGain.connect(sfxOut);
      wSrc.start();

      this.weatherFilter = wFilter;
      this.weatherGain = wGain;
      this.ambienceRunning = true;
      this.applyWeatherAudio();
    } else {
      this.applyWeatherAudio();
    }

    // Start the steady 70 BPM composed piano piece (428ms per flowing eighth note)
    if (this.musicTimer === null && typeof window !== 'undefined') {
      this.tickComposedMusic();
      this.musicTimer = window.setInterval(() => this.tickComposedMusic(), 428);
      this.trackTimer(this.musicTimer);
    }

    // Gentle rain-on-glass droplet plops ONLY when raining/storming
    if (this.dropletTimer === null && typeof window !== 'undefined') {
      this.dropletTimer = window.setInterval(() => {
        if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        if (this.currentWeather === 'rain' || this.currentWeather === 'storm') {
          this.playSoftRainDrop();
        }
      }, 950);
      this.trackTimer(this.dropletTimer);
    }
  }

  setMusicVolume(vol: number) {
    this.musicVolume = Math.max(0, Math.min(1.5, vol));
    if (this.ctx && this.musicVolumeGain) {
      this.musicVolumeGain.gain.setTargetAtTime(
        this.enabled ? this.musicVolume : 0.0,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  setSfxVolume(vol: number) {
    this.sfxVolume = Math.max(0, Math.min(1.5, vol));
    if (this.ctx && this.sfxVolumeGain) {
      this.sfxVolumeGain.gain.setTargetAtTime(
        this.enabled ? this.sfxVolume : 0.0,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  setMuted(muted: boolean) {
    this.enabled = !muted;
    if (this.ctx && this.musicVolumeGain) {
      this.musicVolumeGain.gain.setTargetAtTime(muted ? 0.0 : this.musicVolume, this.ctx.currentTime, 0.18);
    }
    if (this.ctx && this.sfxVolumeGain) {
      this.sfxVolumeGain.gain.setTargetAtTime(muted ? 0.0 : this.sfxVolume, this.ctx.currentTime, 0.14);
    }
    if (this.ctx && this.weatherGain) {
      if (muted) {
        this.weatherGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.2);
      } else {
        this.applyWeatherAudio();
      }
    }
    if (!muted) {
      this.startOfficeAmbience();
    }
  }

  setWeatherSound(weather: 'clear' | 'rain' | 'storm' | 'snow') {
    this.currentWeather = weather;
    if (this.enabled && !this.ambienceRunning) {
      this.startOfficeAmbience();
    }
    this.applyWeatherAudio();
  }

  private applyWeatherAudio() {
    if (!this.ctx || !this.weatherGain || !this.weatherFilter) return;
    const now = this.ctx.currentTime;
    if (!this.enabled || this.currentWeather === 'clear') {
      // Strictly ZERO noise hum in Clear mode — pure composed piano music!
      this.weatherGain.gain.setTargetAtTime(0.0, now, 0.35);
      return;
    }
    if (this.currentWeather === 'rain') {
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(420, now, 0.5);
      this.weatherGain.gain.setTargetAtTime(0.025, now, 0.6);
    } else if (this.currentWeather === 'storm') {
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(510, now, 0.5);
      this.weatherGain.gain.setTargetAtTime(0.04, now, 0.6);
    } else if (this.currentWeather === 'snow') {
      // Whisper-quiet winter mountain air
      this.weatherFilter.type = 'lowpass';
      this.weatherFilter.frequency.setTargetAtTime(220, now, 0.6);
      this.weatherGain.gain.setTargetAtTime(0.007, now, 0.6);
    }
  }

  private playSoftRainDrop() {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out || Math.random() > 0.65) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const base = 360 + Math.random() * 240;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(base * 1.4, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.004, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  /** Soft, pillowy distant rolling thunder rumble */
  playThunderRumble() {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;
    const now = ctx.currentTime;
    const dur = 3.2;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
      const env =
        Math.sin(Math.min(1, i / (ctx.sampleRate * 0.45)) * (Math.PI / 2)) *
        Math.pow(1 - i / data.length, 1.6);
      const w = Math.random() * 2 - 1;
      last = (last + 0.04 * w) / 1.04;
      data[i] = last * 3.2 * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(95, now);
    filter.frequency.exponentialRampToValueAtTime(42, now + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.065, now);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(now);
  }

  /** Whisper-soft muted oak-floor footstep */
  playFootstep() {
    const nowMs = Date.now();
    if (nowMs - this.lastFootstepMs < 400) return;
    this.lastFootstepMs = nowMs;

    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(86 + Math.random() * 14, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.055);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  /** Gentle warm paper turn when opening a Law Book */
  playPageTurn() {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.14);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(850, now);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.014, now);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(now);
  }

  /** Sweet gentle meow + velvety pure-sine purr for Miles */
  playCatPurrAndMeow() {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;
    const now = ctx.currentTime;

    const meow = ctx.createOscillator();
    const meowGain = ctx.createGain();
    meow.type = 'sine';
    meow.frequency.setValueAtTime(480, now);
    meow.frequency.exponentialRampToValueAtTime(680, now + 0.14);
    meow.frequency.exponentialRampToValueAtTime(450, now + 0.36);

    meowGain.gain.setValueAtTime(0.0001, now);
    meowGain.gain.exponentialRampToValueAtTime(0.026, now + 0.06);
    meowGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

    meow.connect(meowGain);
    meowGain.connect(out);
    meow.start(now);
    meow.stop(now + 0.4);

    const purr = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const purrGain = ctx.createGain();

    purr.type = 'sine';
    purr.frequency.setValueAtTime(62, now + 0.28);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(22, now + 0.28);
    lfoGain.gain.setValueAtTime(0.008, now + 0.28);

    purrGain.gain.setValueAtTime(0.0001, now + 0.28);
    purrGain.gain.exponentialRampToValueAtTime(0.016, now + 0.5);
    purrGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    lfo.connect(lfoGain);
    lfoGain.connect(purrGain.gain);
    purr.connect(purrGain);
    purrGain.connect(out);

    purr.start(now + 0.28);
    lfo.start(now + 0.28);
    purr.stop(now + 1.55);
    lfo.stop(now + 1.55);
  }

  /** Soft warm wooden-flute-like Barn Owl hoot */
  playOwlHoot() {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out) return;
    const now = ctx.currentTime;

    const notes = [
      { start: 0, dur: 0.26, f0: 410, f1: 375 },
      { start: 0.34, dur: 0.58, f0: 385, f1: 330 },
    ];

    for (const n of notes) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f0, now + n.start);
      osc.frequency.exponentialRampToValueAtTime(n.f1, now + n.start + n.dur);

      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.022, now + n.start + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);

      osc.connect(gain);
      gain.connect(out);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    }
  }

  playToggle(on: boolean, isThreat = false) {
    const freq = isThreat ? (on ? N.D4 : N.F4) : on ? N.G4 : N.E4;
    this.strikePiano(freq, 0.022, 1.5, 0, 'sfx');
  }

  playAlert() {
    this.strikePiano(N.E4, 0.02, 1.4, 0, 'sfx');
    this.strikePiano(N.D4, 0.018, 1.5, 0.16, 'sfx');
  }

  playResolve() {
    [N.C4, N.E4, N.G4, N.C5].forEach((freq, i) => {
      this.strikePiano(freq, 0.022, 2.8, i * 0.08, 'sfx');
    });
  }

  playSelect() {
    this.strikePiano(N.E4, 0.016, 1.1, 0, 'sfx');
  }

  /** Warm Nordic brass elevator arrival/departure chime (ascending up, descending down) */
  playElevatorChime(direction: 'up' | 'down' = 'up') {
    const ctx = this.ensureContext();
    const out = this.getSfxOutput();
    if (!ctx || !out || !this.enabled) return;
    const notes = direction === 'up' ? [659.25, 880.0] : [880.0, 659.25]; // E5 -> A5 or A5 -> E5
    notes.forEach((freq, i) => {
      this.strikePiano(freq, 0.026, 2.2, i * 0.16, 'sfx');
    });
  }

  /** Subtle pneumatic brushed-steel elevator door glide */
  playElevatorDoorSlide() {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out || !this.enabled) return;
    const now = ctx.currentTime;
    const dur = 0.28;
    const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * dur), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      const env = Math.sin((i / data.length) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env * 0.35;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, now);
    filter.Q.value = 1.6;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.018, now);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(out);
    src.start(now);
  }

  /** Tactile oak stair-tread step impulse when climbing or descending stairs */
  playStairFootstep(ascending: boolean) {
    const ctx = this.ensureContext();
    const out = this.getOutput();
    if (!ctx || !out || !this.enabled) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const startFreq = ascending ? 155 : 128;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.065);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.024, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    osc.connect(gain);
    gain.connect(out);
    osc.start(now);
    osc.stop(now + 0.085);
  }
}

export const audioEngine = new WatchtowerAudioEngine();

const viteHot = (import.meta as unknown as { hot?: { dispose: (cb: () => void) => void } }).hot;
if (viteHot) {
  viteHot.dispose(() => {
    cleanupPreviousGlobalAudio();
  });
}
