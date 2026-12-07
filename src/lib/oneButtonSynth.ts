export type MoodId = 'calm' | 'bright' | 'groove' | 'battle-orch' | 'battle-elec';

export const KEY_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'] as const;
export type KeyName = (typeof KEY_NAMES)[number];

export const MIN_BPM = 60;
export const MAX_BPM = 160;
export const DEFAULT_BPM = 96;

export interface ChordTemplate {
  rootOffset: number;
  quality: string;
  bass: number;
  chord: number[];
  melodyPool: number[];
}

export interface TransposedChord {
  name: string;
  bass: number;
  chord: number[];
  melodyPool: number[];
}

export type SoundEngineStyle = 'soft' | 'bright' | 'groove' | 'orchestral' | 'electronic';

export interface MoodConfig {
  id: MoodId;
  label: string;
  japaneseLabel: string;
  nativeKeyIndex: number;
  modeName: string;
  description: string;
  accentHex: string;
  style: SoundEngineStyle;
  chords: ChordTemplate[];
  oscType: OscillatorType;
  subOscType: OscillatorType;
  baseCutoffHz: number;
  maxCutoffHz: number;
  baseReleaseSec: number;
  delaySubdivision: number;
  delayFeedback: number;
  reverbMix: number;
}

export const MOODS: Record<MoodId, MoodConfig> = {
  calm: {
    id: 'calm',
    label: 'Calm',
    japaneseLabel: '穏やか',
    nativeKeyIndex: 5, // F
    modeName: 'Lydian',
    description: '柔らかな和音と静かな余韻が広がるモード',
    accentHex: '#2c5e4f',
    style: 'soft',
    chords: [
      {
        rootOffset: 0,
        quality: 'maj9',
        bass: 41,
        chord: [53, 57, 60, 64, 67],
        melodyPool: [67, 69, 72, 74, 76, 79],
      },
      {
        rootOffset: 2,
        quality: '6/9',
        bass: 43,
        chord: [55, 59, 62, 64, 69],
        melodyPool: [67, 71, 74, 76, 79, 81],
      },
      {
        rootOffset: 11,
        quality: 'm7',
        bass: 40,
        chord: [52, 55, 59, 62, 67],
        melodyPool: [67, 71, 72, 74, 76, 79],
      },
      {
        rootOffset: 4,
        quality: 'm9',
        bass: 45,
        chord: [57, 60, 64, 67, 71],
        melodyPool: [69, 72, 74, 76, 79, 83],
      },
    ],
    oscType: 'triangle',
    subOscType: 'sine',
    baseCutoffHz: 950,
    maxCutoffHz: 3200,
    baseReleaseSec: 1.55,
    delaySubdivision: 0.75,
    delayFeedback: 0.28,
    reverbMix: 0.32,
  },
  bright: {
    id: 'bright',
    label: 'Bright',
    japaneseLabel: '透明感',
    nativeKeyIndex: 2, // D
    modeName: 'Major',
    description: '軽やかで澄んだアルペジオが弾むモード',
    accentHex: '#b86b1b',
    style: 'bright',
    chords: [
      {
        rootOffset: 0,
        quality: 'maj9',
        bass: 50,
        chord: [57, 62, 66, 69, 73],
        melodyPool: [73, 74, 76, 78, 81, 86],
      },
      {
        rootOffset: 7,
        quality: 'add9',
        bass: 45,
        chord: [57, 61, 64, 68, 71],
        melodyPool: [71, 73, 76, 78, 81, 83],
      },
      {
        rootOffset: 9,
        quality: 'm11',
        bass: 47,
        chord: [59, 62, 66, 69, 74],
        melodyPool: [71, 74, 76, 78, 81, 85],
      },
      {
        rootOffset: 5,
        quality: 'maj9',
        bass: 43,
        chord: [55, 59, 62, 66, 69],
        melodyPool: [71, 74, 76, 78, 81, 83],
      },
    ],
    oscType: 'sine',
    subOscType: 'triangle',
    baseCutoffHz: 1450,
    maxCutoffHz: 4800,
    baseReleaseSec: 1.05,
    delaySubdivision: 0.5,
    delayFeedback: 0.24,
    reverbMix: 0.24,
  },
  groove: {
    id: 'groove',
    label: 'Groove',
    japaneseLabel: 'グルーヴ',
    nativeKeyIndex: 0, // C
    modeName: 'Dorian',
    description: '心地よいリズムと温かみのあるエレピ系モード',
    accentHex: '#36467a',
    style: 'groove',
    chords: [
      {
        rootOffset: 0,
        quality: 'm9',
        bass: 48,
        chord: [55, 60, 63, 67, 70],
        melodyPool: [67, 70, 72, 74, 75, 79],
      },
      {
        rootOffset: 5,
        quality: 'm9',
        bass: 41,
        chord: [53, 56, 60, 63, 67],
        melodyPool: [65, 68, 70, 72, 75, 79],
      },
      {
        rootOffset: 8,
        quality: 'maj7',
        bass: 44,
        chord: [56, 60, 63, 67, 72],
        melodyPool: [67, 68, 70, 72, 75, 79],
      },
      {
        rootOffset: 7,
        quality: '7sus4',
        bass: 43,
        chord: [55, 60, 62, 65, 70],
        melodyPool: [67, 70, 72, 74, 77, 79],
      },
    ],
    oscType: 'triangle',
    subOscType: 'sine',
    baseCutoffHz: 1150,
    maxCutoffHz: 4200,
    baseReleaseSec: 0.85,
    delaySubdivision: 0.5,
    delayFeedback: 0.22,
    reverbMix: 0.18,
  },
  'battle-orch': {
    id: 'battle-orch',
    label: 'Battle Orch',
    japaneseLabel: 'バトル・オーケストラ',
    nativeKeyIndex: 2, // D Minor
    modeName: 'Minor',
    description: '重厚な弦楽・金管とティンパニが響くオーケストラ戦闘モード',
    accentHex: '#8b2635',
    style: 'orchestral',
    chords: [
      {
        rootOffset: 0,
        quality: 'm',
        bass: 38,
        chord: [50, 53, 57, 62, 65],
        melodyPool: [62, 65, 67, 69, 70, 74, 77],
      },
      {
        rootOffset: 8,
        quality: 'maj7',
        bass: 46,
        chord: [50, 53, 57, 58, 65],
        melodyPool: [65, 67, 69, 70, 74, 77, 79],
      },
      {
        rootOffset: 10,
        quality: 'sus4',
        bass: 48,
        chord: [53, 55, 60, 65, 67],
        melodyPool: [67, 69, 70, 72, 74, 77, 79],
      },
      {
        rootOffset: 7,
        quality: '7',
        bass: 45,
        chord: [49, 52, 55, 57, 64],
        melodyPool: [64, 67, 69, 70, 73, 76, 81],
      },
    ],
    oscType: 'sawtooth',
    subOscType: 'triangle',
    baseCutoffHz: 1100,
    maxCutoffHz: 3900,
    baseReleaseSec: 1.15,
    delaySubdivision: 0.5,
    delayFeedback: 0.14,
    reverbMix: 0.44,
  },
  'battle-elec': {
    id: 'battle-elec',
    label: 'Battle Elec',
    japaneseLabel: 'バトル・電子音楽',
    nativeKeyIndex: 4, // E Minor
    modeName: 'Minor',
    description: '疾走感あるシンセベースと鋭いアルペジオの電子音楽戦闘モード',
    accentHex: '#1f4b99',
    style: 'electronic',
    chords: [
      {
        rootOffset: 0,
        quality: 'm',
        bass: 40,
        chord: [52, 55, 59, 64, 67],
        melodyPool: [64, 67, 69, 71, 74, 76, 79],
      },
      {
        rootOffset: 8,
        quality: 'maj7',
        bass: 48,
        chord: [52, 55, 59, 60, 67],
        melodyPool: [67, 69, 71, 72, 76, 79, 83],
      },
      {
        rootOffset: 10,
        quality: 'add9',
        bass: 50,
        chord: [54, 57, 62, 64, 69],
        melodyPool: [69, 71, 74, 76, 78, 81, 83],
      },
      {
        rootOffset: 7,
        quality: '7',
        bass: 47,
        chord: [51, 54, 57, 59, 66],
        melodyPool: [66, 69, 71, 72, 75, 78, 83],
      },
    ],
    oscType: 'square',
    subOscType: 'sawtooth',
    baseCutoffHz: 1350,
    maxCutoffHz: 4900,
    baseReleaseSec: 0.58,
    delaySubdivision: 0.375,
    delayFeedback: 0.28,
    reverbMix: 0.16,
  },
};

export type GestureMode = 'idle' | 'tap' | 'flow' | 'rapid' | 'hold';

export type SwingFeelLabel = 'Straight' | 'Light Swing' | 'Swing' | 'Heavy Swing';

export type RhythmSubdivision = '1/2' | '1/4' | '1/8' | '1/8T' | '1/16' | '1/16T';

export type BeatPlacement = 'downbeat' | 'onbeat' | 'offbeat' | 'syncopated';

export type PocketFeel = 'pushed' | 'tight' | 'laidback';

export type ArticulationStyle = 'staccato' | 'normal' | 'legato';

export type MagnetMode = 'off' | '1/8' | '1/16';

export interface PlayFeedbackEvent {
  chordName: string;
  chordIndex: number;
  noteName: string;
  midi: number;
  gesture: GestureMode;
  energy: number; // 0..1
  filterCutoffHz: number;
  swingRatio: number; // 0.50..0.72
  swingLabel: SwingFeelLabel;
  subdivision: RhythmSubdivision;
  placement: BeatPlacement;
  syncopationScore: number; // 0..1
  pocketFeel: PocketFeel;
  pocketOffsetMs: number;
  articulation: ArticulationStyle;
  gridStep16: number; // 0..15 within 4-beat bar
  magnetSnapped: boolean;
  pulseKind: 'press' | 'arp' | 'release';
}

export function getShortestTransposeDelta(fromKeyIndex: number, toKeyIndex: number): number {
  const raw = (((toKeyIndex - fromKeyIndex) % 12) + 12) % 12;
  return raw > 6 ? raw - 12 : raw;
}

export function getScaleLabel(moodId: MoodId, keyIndex: number): string {
  const safeKey = ((keyIndex % 12) + 12) % 12;
  return `${KEY_NAMES[safeKey]} ${MOODS[moodId].modeName}`;
}

export function getTransposedChords(moodId: MoodId, keyIndex: number): TransposedChord[] {
  const mood = MOODS[moodId];
  const safeKey = ((keyIndex % 12) + 12) % 12;
  const delta = getShortestTransposeDelta(mood.nativeKeyIndex, safeKey);

  return mood.chords.map((template) => {
    const chordRootKey = KEY_NAMES[(safeKey + template.rootOffset) % 12];
    let bass = template.bass + delta;
    while (bass < 36) bass += 12;
    while (bass > 52) bass -= 12;

    return {
      name: `${chordRootKey}${template.quality}`,
      bass,
      chord: template.chord.map((n) => n + delta),
      melodyPool: template.melodyPool.map((n) => n + delta),
    };
  });
}

export function classifySwingLabel(swingRatio: number): SwingFeelLabel {
  if (swingRatio < 0.53) return 'Straight';
  if (swingRatio < 0.59) return 'Light Swing';
  if (swingRatio < 0.655) return 'Swing';
  return 'Heavy Swing';
}

function classifySubdivision(deltaBeats: number, recentBeats: number[]): RhythmSubdivision {
  if (deltaBeats >= 1.55) return '1/2';
  if (deltaBeats >= 0.76) return '1/4';

  // Detect 8th-note triplets (1/3 beat ≈ 0.333) with higher confidence when multiple taps cluster near 1/3
  const nearTriplet8 = Math.abs(deltaBeats - 1 / 3) < 0.055;
  const recentTripletCount = recentBeats.filter((b) => Math.abs(b - 1 / 3) < 0.06).length;
  if (nearTriplet8 && (recentTripletCount >= 2 || (deltaBeats >= 0.295 && deltaBeats <= 0.375))) {
    return '1/8T';
  }

  if (deltaBeats >= 0.39) return '1/8';
  if (deltaBeats >= 0.195) return '1/16';
  return '1/16T';
}

function subdivisionToPairBeats(subdivision: RhythmSubdivision, isBattle: boolean): number {
  switch (subdivision) {
    case '1/16T':
      return 1 / 3; // pair of 16th-triplets
    case '1/16':
      return 0.5; // pair of 16th notes = 1/2 beat
    case '1/8T':
      return 2 / 3; // pair of 8th-triplets
    case '1/8':
      return isBattle ? 0.5 : 1.0;
    case '1/4':
    case '1/2':
    default:
      return isBattle ? 0.5 : 1.0;
  }
}

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function midiToName(midi: number): string {
  const octave = Math.floor(midi / 12) - 1;
  return `${KEY_NAMES[((midi % 12) + 12) % 12]}${octave}`;
}

function createSoftReverbImpulse(ctx: AudioContext, durationSec = 2.0, decay = 2.5): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = Math.floor(sampleRate * durationSec);
  const impulse = ctx.createBuffer(2, length, sampleRate);
  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      const white = Math.random() * 2 - 1;
      lp = lp * 0.72 + white * 0.28;
      channelData[i] = lp * env;
    }
  }
  return impulse;
}

function createShortNoiseBuffer(ctx: AudioContext, durationSec = 0.14): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * durationSec);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2.2);
  }
  return buffer;
}

interface ActiveSustainedVoice {
  stop: (releaseSec?: number) => void;
  setFilterCutoff: (hz: number) => void;
}

// Strict linear output ceiling so even 100% slider never clips or shocks ears
const SAFE_MASTER_CEILING = 0.68;

export class OneButtonSynthEngine {
  private ctx: AudioContext | null = null;
  private masterFilter: BiquadFilterNode | null = null;
  private limiter: DynamicsCompressorNode | null = null;
  private masterGain: GainNode | null = null;
  private muteGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private analyserData: Uint8Array<ArrayBuffer> | null = null;
  private noiseBuffer: AudioBuffer | null = null;

  private delayNode: DelayNode | null = null;
  private delayFeedbackGain: GainNode | null = null;
  private delayFilter: BiquadFilterNode | null = null;
  private delayWetGain: GainNode | null = null;
  private reverbSendGain: GainNode | null = null;

  // Dedicated studio mixer buses & real-time sidechain ducking
  private synthInputBus: GainNode | null = null;
  private sidechainDuckGain: GainNode | null = null;
  private synthBusGain: GainNode | null = null;
  private drumBusInput: GainNode | null = null;
  private drumLowShelf: BiquadFilterNode | null = null;
  private drumBusComp: DynamicsCompressorNode | null = null;
  private drumBusGain: GainNode | null = null;
  private metronomeBusGain: GainNode | null = null;

  private moodId: MoodId = 'calm';
  private keyIndex = 5;
  private bpm = DEFAULT_BPM;
  private volume = 0.7;
  private muted = false;
  private magnetMode: MagnetMode = '1/8';

  // Mixer levels (normalized 0..1)
  private synthLevel = 0.8;
  private drumLevel = 0.95;
  private metronomeLevel = 0.7;
  private sidechainAmount = 0.65;

  // Unified sample-accurate AudioContext transport clock
  // Beat N always occurs at: transportOriginTime + N * beatSec (zero cumulative drift)
  private transportOriginTime = 0;
  private transportInitialized = false;
  private lastMagneticScheduledTime = 0;

  // Lookahead metronome & drum scheduler state (driven by unified transportOriginTime)
  private metronomeEnabled = false;
  private metronomeTimerId: number | null = null;
  private nextScheduledBeatIndex = 0;

  private drumsEnabled = false;
  private drumTimerId: number | null = null;
  private nextScheduledDrumStep = 0;

  private uiTimers: number[] = [];
  private onMetronomeBeat: ((beatIndex: number | null) => void) | null = null;

  // Audio-clock-locked hold arpeggio scheduler state (zero drift against metronome)
  private holdTimerId: number | null = null;
  private holdArpSchedulerId: number | null = null;
  private nextArpGridIndex = 0;
  private activeArpPairBeats = 1.0;
  private arpStep = 0;

  // Musical phrase state
  private chordIndex = 0;
  private hitsOnCurrentChord = 0;
  private melodyCursor = 1;

  // Fine rhythm analysis state (measured on ctx.currentTime, not Date/performance.now)
  private pressAudioTimes: number[] = [];
  private recentDeltaBeats: number[] = [];
  private recentPlacementFlags: number[] = []; // 1 for offbeat/syncopated, 0 for onbeat
  private lastPressAudioTime = 0;
  private lastIntervalSec = 0.625;
  private pressStartedAudioTime = 0;
  private energy = 0.2;
  private swingRatio = 0.5;
  private subdivision: RhythmSubdivision = '1/4';
  private placement: BeatPlacement = 'downbeat';
  private syncopationScore = 0;
  private smoothedPocketOffsetMs = 0;
  private pocketFeel: PocketFeel = 'tight';
  private articulation: ArticulationStyle = 'normal';
  private isPressed = false;
  private sustainedVoice: ActiveSustainedVoice | null = null;

  private onFeedback: ((event: PlayFeedbackEvent) => void) | null = null;

  setFeedbackListener(listener: ((event: PlayFeedbackEvent) => void) | null) {
    this.onFeedback = listener;
  }

  setMetronomeBeatListener(listener: ((beatIndex: number | null) => void) | null) {
    this.onMetronomeBeat = listener;
  }

  private getBeatSec(): number {
    return 60 / this.bpm;
  }

  private isClockRunning(): boolean {
    return this.metronomeEnabled || this.drumsEnabled;
  }

  private getOutputLatencySec(): number {
    if (!this.ctx) return 0;
    const raw = (this.ctx as AudioContext & { outputLatency?: number }).outputLatency ?? 0;
    return Number.isFinite(raw) ? Math.max(0, Math.min(0.08, raw)) : 0;
  }

  private getBeatPositionAt(audioTime: number): number {
    if (!this.transportInitialized) return 0;
    return (audioTime - this.transportOriginTime) / this.getBeatSec();
  }

  private getAudioTimeForBeat(beatIndex: number): number {
    return this.transportOriginTime + beatIndex * this.getBeatSec();
  }

  private getCurrentChord(): TransposedChord {
    const chords = getTransposedChords(this.moodId, this.keyIndex);
    return chords[this.chordIndex % chords.length];
  }

  private scheduleUiCallback(audioTargetTime: number, fn: () => void) {
    if (!this.ctx) return;
    const delayMs = Math.max(0, (audioTargetTime - this.ctx.currentTime + this.getOutputLatencySec()) * 1000);
    const id = window.setTimeout(() => {
      this.uiTimers = this.uiTimers.filter((t) => t !== id);
      fn();
    }, delayMs);
    this.uiTimers.push(id);
  }

  private clearAllUiTimers() {
    this.uiTimers.forEach((id) => window.clearTimeout(id));
    this.uiTimers = [];
  }

  private ensureAudioGraph(): AudioContext {
    if (this.ctx && this.ctx.state !== 'closed') {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return this.ctx;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioCtx();
    this.ctx = ctx;

    // 1. High-cut safety filter (prevents ear-piercing frequencies above 6.8kHz)
    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'lowpass';
    masterFilter.frequency.value = 6800;
    masterFilter.Q.value = 0.65;

    // 2. Brickwall safety limiter on master bus
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 6;
    limiter.ratio.value = 18;
    limiter.attack.value = 0.002;
    limiter.release.value = 0.14;

    // 3. Volume ceiling gain + smooth mute gate
    const masterGain = ctx.createGain();
    masterGain.gain.value = this.volume * SAFE_MASTER_CEILING;

    const muteGain = ctx.createGain();
    muteGain.gain.value = this.muted ? 0 : 1;

    // 4. Analyser for subtle visual energy ring
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.82;

    masterFilter.connect(limiter);
    limiter.connect(masterGain);
    masterGain.connect(muteGain);
    muteGain.connect(analyser);
    analyser.connect(ctx.destination);

    // 5. Studio Mixer Buses + Real-time Sidechain Ducking Bus
    // Synth dry + delay wet + reverb wet all pass through sidechainDuckGain so kicks/snares pop clearly
    const synthInputBus = ctx.createGain();
    synthInputBus.gain.value = 1;

    const sidechainDuckGain = ctx.createGain();
    sidechainDuckGain.gain.value = 1;

    const synthBusGain = ctx.createGain();
    synthBusGain.gain.value = this.synthLevel;

    synthInputBus.connect(sidechainDuckGain);
    sidechainDuckGain.connect(synthBusGain);
    synthBusGain.connect(masterFilter);

    // Punchy, glued drum bus (low-end weight + bus compression, unducked)
    const drumBusInput = ctx.createGain();
    drumBusInput.gain.value = 1;

    const drumLowShelf = ctx.createBiquadFilter();
    drumLowShelf.type = 'lowshelf';
    drumLowShelf.frequency.value = 85;
    drumLowShelf.gain.value = 3.5;

    const drumBusComp = ctx.createDynamicsCompressor();
    drumBusComp.threshold.value = -13;
    drumBusComp.knee.value = 8;
    drumBusComp.ratio.value = 4;
    drumBusComp.attack.value = 0.008;
    drumBusComp.release.value = 0.085;

    const drumBusGain = ctx.createGain();
    drumBusGain.gain.value = this.drumLevel * 1.48;

    drumBusInput.connect(drumLowShelf);
    drumLowShelf.connect(drumBusComp);
    drumBusComp.connect(drumBusGain);
    drumBusGain.connect(masterFilter);

    // Dedicated metronome click channel
    const metronomeBusGain = ctx.createGain();
    metronomeBusGain.gain.value = this.metronomeLevel;
    metronomeBusGain.connect(masterFilter);

    // 6. Warm BPM-synced delay send (routed into sidechainDuckGain)
    const delayNode = ctx.createDelay(1.2);
    const delayFeedbackGain = ctx.createGain();
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 2400;
    const delayWetGain = ctx.createGain();
    delayWetGain.gain.value = 0.24;

    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedbackGain);
    delayFeedbackGain.connect(delayNode);
    delayFilter.connect(delayWetGain);
    delayWetGain.connect(sidechainDuckGain);

    // 7. Soft algorithmic hall reverb send (routed into sidechainDuckGain)
    const convolver = ctx.createConvolver();
    convolver.buffer = createSoftReverbImpulse(ctx, 2.0, 2.5);
    const reverbSendGain = ctx.createGain();
    reverbSendGain.connect(convolver);
    convolver.connect(sidechainDuckGain);

    this.masterFilter = masterFilter;
    this.limiter = limiter;
    this.masterGain = masterGain;
    this.muteGain = muteGain;
    this.analyser = analyser;
    this.analyserData = new Uint8Array(new ArrayBuffer(analyser.fftSize));
    this.noiseBuffer = createShortNoiseBuffer(ctx, 0.14);
    this.delayNode = delayNode;
    this.delayFeedbackGain = delayFeedbackGain;
    this.delayFilter = delayFilter;
    this.delayWetGain = delayWetGain;
    this.reverbSendGain = reverbSendGain;
    this.synthInputBus = synthInputBus;
    this.sidechainDuckGain = sidechainDuckGain;
    this.synthBusGain = synthBusGain;
    this.drumBusInput = drumBusInput;
    this.drumLowShelf = drumLowShelf;
    this.drumBusComp = drumBusComp;
    this.drumBusGain = drumBusGain;
    this.metronomeBusGain = metronomeBusGain;

    if (!this.transportInitialized) {
      this.transportOriginTime = ctx.currentTime;
      this.transportInitialized = true;
    }

    this.applyMoodAndTempoFx();
    return ctx;
  }

  private applyMoodAndTempoFx() {
    if (!this.ctx || !this.delayNode || !this.delayFeedbackGain || !this.reverbSendGain || !this.delayWetGain) return;
    const mood = MOODS[this.moodId];
    const now = this.ctx.currentTime;
    const beatSec = this.getBeatSec();

    // Adapt delay to triplet feel when user is playing triplets
    const baseSubdiv =
      this.subdivision === '1/8T' || this.subdivision === '1/16T'
        ? 2 / 3
        : mood.delaySubdivision;
    const swingPocketShift = (this.swingRatio - 0.5) * 0.45 * beatSec;
    const syncedDelaySec = Math.max(0.1, Math.min(1.12, beatSec * baseSubdiv + swingPocketShift));

    this.delayNode.delayTime.setTargetAtTime(syncedDelaySec, now, 0.07);
    this.delayFeedbackGain.gain.setTargetAtTime(mood.delayFeedback, now, 0.08);
    this.delayWetGain.gain.setTargetAtTime(mood.style === 'orchestral' ? 0.12 : 0.24, now, 0.08);
    this.reverbSendGain.gain.setTargetAtTime(mood.reverbMix, now, 0.08);
  }

  setMood(moodId: MoodId) {
    if (this.moodId === moodId) return;
    this.moodId = moodId;
    this.chordIndex = 0;
    this.hitsOnCurrentChord = 0;
    this.melodyCursor = 1;
    this.arpStep = 0;
    this.stopSustained(0.18);
    this.applyMoodAndTempoFx();
  }

  setKeyIndex(keyIndex: number) {
    const safeKey = ((Math.round(keyIndex) % 12) + 12) % 12;
    if (this.keyIndex === safeKey) return;
    this.keyIndex = safeKey;
    this.stopSustained(0.16);
  }

  setBpm(bpm: number) {
    const clamped = Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(bpm)));
    if (this.bpm === clamped) return;

    // Phase-continuous BPM change: preserve exact fractional beat position so metronome, drums & arps never jump
    if (this.ctx && this.transportInitialized) {
      const now = this.ctx.currentTime;
      const currentBeatPos = (now - this.transportOriginTime) / (60 / this.bpm);
      this.bpm = clamped;
      const newBeatSec = 60 / this.bpm;
      this.transportOriginTime = now - currentBeatPos * newBeatSec;
      this.nextScheduledBeatIndex = Math.max(this.nextScheduledBeatIndex, Math.ceil(currentBeatPos));
      this.nextScheduledDrumStep = Math.max(this.nextScheduledDrumStep, Math.ceil(currentBeatPos * 4));
    } else {
      this.bpm = clamped;
    }

    this.applyMoodAndTempoFx();
  }

  setMagnetMode(mode: MagnetMode) {
    this.magnetMode = mode;
    this.lastMagneticScheduledTime = 0;
  }

  setMetronomeEnabled(enabled: boolean) {
    if (this.metronomeEnabled === enabled) return;
    const wasRunning = this.isClockRunning();
    this.metronomeEnabled = enabled;

    if (!enabled) {
      this.stopMetronomeScheduler();
      if (!this.isClockRunning()) {
        this.lastMagneticScheduledTime = 0;
        this.onMetronomeBeat?.(null);
      }
      return;
    }

    const ctx = this.ensureAudioGraph();
    if (!wasRunning) {
      this.transportOriginTime = ctx.currentTime + 0.045;
      this.transportInitialized = true;
      this.nextScheduledBeatIndex = 0;
      this.lastMagneticScheduledTime = 0;
    } else {
      const currentBeat = this.getBeatPositionAt(ctx.currentTime + 0.02);
      this.nextScheduledBeatIndex = Math.max(0, Math.ceil(currentBeat));
    }
    this.startMetronomeScheduler();
  }

  setDrumsEnabled(enabled: boolean) {
    if (this.drumsEnabled === enabled) return;
    const wasRunning = this.isClockRunning();
    this.drumsEnabled = enabled;

    if (!enabled) {
      this.stopDrumScheduler();
      if (!this.isClockRunning()) {
        this.lastMagneticScheduledTime = 0;
        this.onMetronomeBeat?.(null);
      }
      return;
    }

    const ctx = this.ensureAudioGraph();
    if (!wasRunning) {
      this.transportOriginTime = ctx.currentTime + 0.045;
      this.transportInitialized = true;
      this.nextScheduledDrumStep = 0;
      this.lastMagneticScheduledTime = 0;
    } else {
      // Join running metronome transport seamlessly on the very next 16th step
      const currentBeat = this.getBeatPositionAt(ctx.currentTime + 0.02);
      this.nextScheduledDrumStep = Math.max(0, Math.ceil(currentBeat * 4));
    }
    this.startDrumScheduler();
  }

  private startMetronomeScheduler() {
    this.stopMetronomeScheduler();
    const lookaheadSec = 0.12;

    const schedule = () => {
      if (!this.metronomeEnabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const beatSec = this.getBeatSec();

      const nextTime = this.getAudioTimeForBeat(this.nextScheduledBeatIndex);
      if (nextTime < now - 0.18) {
        const currentBeat = Math.ceil((now - this.transportOriginTime) / beatSec);
        this.nextScheduledBeatIndex = currentBeat;
      }

      while (this.getAudioTimeForBeat(this.nextScheduledBeatIndex) < now + lookaheadSec) {
        const beatIdx = this.nextScheduledBeatIndex;
        const scheduleAt = this.getAudioTimeForBeat(beatIdx);
        const beatInBar = ((beatIdx % 4) + 4) % 4;

        this.scheduleMetronomeClick(this.ctx, scheduleAt, beatInBar === 0);
        this.scheduleUiCallback(scheduleAt, () => {
          if (this.metronomeEnabled) {
            this.onMetronomeBeat?.(beatInBar);
          }
        });

        this.nextScheduledBeatIndex += 1;
      }
    };

    schedule();
    this.metronomeTimerId = window.setInterval(schedule, 20);
  }

  private stopMetronomeScheduler() {
    if (this.metronomeTimerId !== null) {
      window.clearInterval(this.metronomeTimerId);
      this.metronomeTimerId = null;
    }
  }

  private getDrumStepAudioTime(stepIndex: number): number {
    const beatSec = this.getBeatSec();
    const baseBeat = stepIndex * 0.25;
    const stepInBeat = ((stepIndex % 4) + 4) % 4;
    // Apply detected swing smoothly to 8th offbeats (step 2) and subtle 16th swing (steps 1 & 3)
    const swingDelta = this.swingRatio - 0.5;
    let swingBeatOffset = 0;
    if (stepInBeat === 2) {
      swingBeatOffset = swingDelta;
    } else if (stepInBeat === 1 || stepInBeat === 3) {
      swingBeatOffset = swingDelta * 0.45;
    }
    return this.transportOriginTime + (baseBeat + swingBeatOffset) * beatSec;
  }

  private startDrumScheduler() {
    this.stopDrumScheduler();
    const lookaheadSec = 0.12;

    const schedule = () => {
      if (!this.drumsEnabled || !this.ctx) return;
      const now = this.ctx.currentTime;
      const beatSec = this.getBeatSec();

      const nextTime = this.getDrumStepAudioTime(this.nextScheduledDrumStep);
      if (nextTime < now - 0.18) {
        const currentStep = Math.ceil(((now - this.transportOriginTime) / beatSec) * 4);
        this.nextScheduledDrumStep = Math.max(0, currentStep);
      }

      while (this.getDrumStepAudioTime(this.nextScheduledDrumStep) < now + lookaheadSec) {
        const globalStep = this.nextScheduledDrumStep;
        const scheduleAt = this.getDrumStepAudioTime(globalStep);
        const step16 = ((globalStep % 16) + 16) % 16;
        const barNumber = Math.floor(globalStep / 16);

        this.scheduleDrumPatternStep(this.ctx, scheduleAt, step16, barNumber);

        // When metronome is OFF, drums drive the 4-beat UI dot indicator cleanly
        if (!this.metronomeEnabled && step16 % 4 === 0) {
          const beatInBar = step16 / 4;
          this.scheduleUiCallback(scheduleAt, () => {
            if (this.drumsEnabled && !this.metronomeEnabled) {
              this.onMetronomeBeat?.(beatInBar);
            }
          });
        }

        this.nextScheduledDrumStep += 1;
      }
    };

    schedule();
    this.drumTimerId = window.setInterval(schedule, 20);
  }

  private stopDrumScheduler() {
    if (this.drumTimerId !== null) {
      window.clearInterval(this.drumTimerId);
      this.drumTimerId = null;
    }
  }

  private triggerSidechainDuck(atTime: number, depthScale = 1.0, releaseScale = 1.0) {
    if (!this.ctx || !this.sidechainDuckGain) return;
    // Scale cleanly to zero if the drum channel is faded all the way down in the mixer
    const drumPresence = Math.min(1, this.drumLevel / 0.3);
    const effectiveDepth = Math.max(0, Math.min(1, this.sidechainAmount * depthScale * drumPresence));
    if (effectiveDepth <= 0.01) return;

    const safeAt = Math.max(this.ctx.currentTime, atTime);
    const duckFloor = Math.max(0.1, 1 - effectiveDepth * 0.88);
    const holdSec = 0.024;
    const releaseTau = Math.max(0.045, Math.min(0.15, this.getBeatSec() * 0.19 * releaseScale));

    // Exponential target transitions prevent clicks even on rapid double kicks / fills
    this.sidechainDuckGain.gain.setTargetAtTime(duckFloor, safeAt, 0.004);
    this.sidechainDuckGain.gain.setTargetAtTime(1.0, safeAt + holdSec, releaseTau);
  }

  private scheduleDrumPatternStep(ctx: AudioContext, atTime: number, step16: number, barNumber: number) {
    const mood = MOODS[this.moodId];
    const hiEnergy = this.energy > 0.62;
    const isFillBar = barNumber % 4 === 3;

    switch (mood.style) {
      case 'soft': {
        // Calm: warm punchy lo-fi kick, crisp wooden rimshot, smooth brushed shaker/hat
        if (step16 === 0 || (step16 === 10 && hiEnergy)) {
          this.triggerDrumKick(ctx, atTime, 0.39, 108, 42, 0.27);
        }
        if (step16 === 4 || step16 === 12) {
          this.triggerDrumRim(ctx, atTime, 0.25);
        }
        if (step16 % 2 === 0) {
          const accent = step16 % 4 === 0 ? 0.095 : 0.062;
          this.triggerDrumHat(ctx, atTime, accent, false, 3800);
        }
        break;
      }
      case 'bright': {
        // Bright: punchy pop/indie kit
        if (step16 === 0 || step16 === 10) {
          this.triggerDrumKick(ctx, atTime, 0.46, 138, 45, 0.25);
        }
        if (step16 === 4 || step16 === 12) {
          this.triggerDrumSnare(ctx, atTime, 0.3, 200, 2900, 0.13);
        }
        if (step16 % 2 === 0) {
          const isOpen = step16 === 14 && (hiEnergy || isFillBar);
          this.triggerDrumHat(ctx, atTime, step16 % 4 === 0 ? 0.13 : 0.09, isOpen, 4900);
        } else if (hiEnergy && (step16 === 7 || step16 === 15)) {
          this.triggerDrumHat(ctx, atTime, 0.07, false, 4900);
        }
        break;
      }
      case 'groove': {
        // Groove: neo-soul / funk pocket with crisp ghost snares & tight punchy kick
        if (step16 === 0 || step16 === 6 || step16 === 10) {
          this.triggerDrumKick(ctx, atTime, step16 === 0 ? 0.49 : 0.39, 144, 44, 0.24);
        }
        if (step16 === 4 || step16 === 12) {
          this.triggerDrumSnare(ctx, atTime, 0.33, 190, 2700, 0.125);
        } else if (step16 === 9 || (step16 === 15 && hiEnergy)) {
          // Crisp ghost snare in the pocket (below sidechain threshold)
          this.triggerDrumSnare(ctx, atTime, 0.125, 205, 2500, 0.065);
        }
        if (step16 % 2 === 0 || (hiEnergy && step16 % 4 === 3)) {
          const isOpen = step16 === 14;
          this.triggerDrumHat(ctx, atTime, step16 % 4 === 2 ? 0.135 : 0.085, isOpen, 4700);
        }
        break;
      }
      case 'orchestral': {
        // Battle Orch: thunderous concert timpani/bass drum, orchestral toms, marching snare
        const chord = this.getCurrentChord();
        if (step16 === 0 || step16 === 6 || step16 === 8) {
          this.triggerTimpaniHit(ctx, atTime, chord.bass, step16 === 0 ? 0.44 : 0.34, true);
        }
        if (step16 === 4 || step16 === 12) {
          this.triggerDrumSnare(ctx, atTime, 0.31, 170, 2200, 0.145, true);
        } else if ((step16 === 14 || step16 === 15) && (hiEnergy || isFillBar)) {
          // Dramatic marching snare pickup into beat 1
          this.triggerDrumSnare(ctx, atTime, 0.19, 178, 2250, 0.095, true);
        }
        if (step16 === 2 || step16 === 10 || (hiEnergy && step16 === 14)) {
          this.triggerDrumOrchTom(ctx, atTime, step16 === 10 ? 112 : 94, 0.31);
        }
        break;
      }
      case 'electronic': {
        // Battle Elec: hard-hitting four-on-the-floor EDM kick, snappy snare, crisp 16th hats
        if (step16 === 0 || step16 === 4 || step16 === 8 || step16 === 12 || (step16 === 14 && isFillBar)) {
          this.triggerDrumKick(ctx, atTime, 0.54, 168, 42, 0.22);
        }
        if (step16 === 4 || step16 === 12) {
          this.triggerDrumSnare(ctx, atTime, 0.36, 220, 3500, 0.115);
        }
        const isOffbeat8 = step16 % 4 === 2;
        if (isOffbeat8) {
          this.triggerDrumHat(ctx, atTime, 0.145, hiEnergy, 5200);
        } else if (step16 % 2 === 0 || hiEnergy) {
          this.triggerDrumHat(ctx, atTime, 0.085, false, 5200);
        }
        break;
      }
    }
  }

  private triggerDrumKick(
    ctx: AudioContext,
    atTime: number,
    peak: number,
    startHz: number,
    endHz: number,
    decaySec: number,
  ) {
    if (!this.drumBusInput) return;

    // Duck synth & FX bus so the kick punches cleanly through the mix
    this.triggerSidechainDuck(atTime, 1.0, 1.0);

    // 1. Deep pitch-swept sine sub/body
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startHz, atTime);
    osc.frequency.exponentialRampToValueAtTime(endHz, atTime + 0.048);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, atTime);
    amp.gain.exponentialRampToValueAtTime(peak, atTime + 0.0025);
    amp.gain.exponentialRampToValueAtTime(0.0001, atTime + decaySec);

    osc.connect(amp);
    amp.connect(this.drumBusInput);
    osc.start(atTime);
    osc.stop(atTime + decaySec + 0.03);

    // 2. Short beater transient click (makes the kick cut clearly on laptop/mobile speakers)
    const clickOsc = ctx.createOscillator();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(1650, atTime);
    clickOsc.frequency.exponentialRampToValueAtTime(220, atTime + 0.014);

    const clickFilter = ctx.createBiquadFilter();
    clickFilter.type = 'bandpass';
    clickFilter.frequency.setValueAtTime(1450, atTime);
    clickFilter.Q.value = 1.1;

    const clickAmp = ctx.createGain();
    clickAmp.gain.setValueAtTime(0.0001, atTime);
    clickAmp.gain.exponentialRampToValueAtTime(peak * 0.42, atTime + 0.0015);
    clickAmp.gain.exponentialRampToValueAtTime(0.0001, atTime + 0.018);

    clickOsc.connect(clickFilter);
    clickFilter.connect(clickAmp);
    clickAmp.connect(this.drumBusInput);
    clickOsc.start(atTime);
    clickOsc.stop(atTime + 0.025);
  }

  private triggerDrumSnare(
    ctx: AudioContext,
    atTime: number,
    peak: number,
    bodyHz: number,
    noiseHz: number,
    decaySec: number,
    sendReverb = false,
  ) {
    if (!this.drumBusInput || !this.noiseBuffer) return;

    // Duck synth gently on primary backbeat snares (skip tiny ghost notes)
    if (peak >= 0.22) {
      this.triggerSidechainDuck(atTime, 0.48, 0.62);
    }

    // Punchy drum shell body
    const body = ctx.createOscillator();
    body.type = 'triangle';
    body.frequency.setValueAtTime(bodyHz * 1.12, atTime);
    body.frequency.exponentialRampToValueAtTime(bodyHz * 0.56, atTime + 0.048);

    const bodyAmp = ctx.createGain();
    bodyAmp.gain.setValueAtTime(0.0001, atTime);
    bodyAmp.gain.exponentialRampToValueAtTime(peak * 0.8, atTime + 0.002);
    bodyAmp.gain.exponentialRampToValueAtTime(0.0001, atTime + 0.095);

    body.connect(bodyAmp);
    bodyAmp.connect(this.drumBusInput);
    body.start(atTime);
    body.stop(atTime + 0.115);

    // Crisp filtered snare wires
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(noiseHz, atTime);
    filter.Q.value = 0.8;

    const noiseAmp = ctx.createGain();
    noiseAmp.gain.setValueAtTime(0.0001, atTime);
    noiseAmp.gain.exponentialRampToValueAtTime(peak * 1.12, atTime + 0.002);
    noiseAmp.gain.exponentialRampToValueAtTime(0.0001, atTime + decaySec);

    noise.connect(filter);
    filter.connect(noiseAmp);
    noiseAmp.connect(this.drumBusInput);
    if (sendReverb && this.reverbSendGain) {
      const revSend = ctx.createGain();
      revSend.gain.value = 0.24;
      noiseAmp.connect(revSend);
      revSend.connect(this.reverbSendGain);
    }
    noise.start(atTime);
  }

  private triggerDrumRim(ctx: AudioContext, atTime: number, peak: number) {
    if (!this.drumBusInput) return;
    this.triggerSidechainDuck(atTime, 0.28, 0.5);

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680, atTime);
    osc.frequency.exponentialRampToValueAtTime(340, atTime + 0.018);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1020, atTime);
    bp.Q.value = 1.8;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, atTime);
    amp.gain.exponentialRampToValueAtTime(peak, atTime + 0.002);
    amp.gain.exponentialRampToValueAtTime(0.0001, atTime + 0.042);

    osc.connect(bp);
    bp.connect(amp);
    amp.connect(this.drumBusInput);
    if (this.reverbSendGain) {
      const revSend = ctx.createGain();
      revSend.gain.value = 0.22;
      amp.connect(revSend);
      revSend.connect(this.reverbSendGain);
    }
    osc.start(atTime);
    osc.stop(atTime + 0.055);
  }

  private triggerDrumHat(
    ctx: AudioContext,
    atTime: number,
    peak: number,
    open: boolean,
    cutoffHz: number,
  ) {
    if (!this.drumBusInput || !this.noiseBuffer) return;
    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(Math.min(5400, cutoffHz), atTime);
    hp.Q.value = 1.1;

    const decay = open ? 0.135 : 0.04;
    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, atTime);
    amp.gain.exponentialRampToValueAtTime(peak, atTime + 0.002);
    amp.gain.exponentialRampToValueAtTime(0.0001, atTime + decay);

    noise.connect(hp);
    hp.connect(amp);
    amp.connect(this.drumBusInput);
    noise.start(atTime);
  }

  private triggerDrumOrchTom(ctx: AudioContext, atTime: number, pitchHz: number, peak: number) {
    if (!this.drumBusInput) return;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(pitchHz * 1.32, atTime);
    osc.frequency.exponentialRampToValueAtTime(pitchHz, atTime + 0.075);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, atTime);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, atTime);
    amp.gain.exponentialRampToValueAtTime(peak, atTime + 0.004);
    amp.gain.exponentialRampToValueAtTime(0.0001, atTime + 0.25);

    osc.connect(lp);
    lp.connect(amp);
    amp.connect(this.drumBusInput);
    if (this.reverbSendGain) {
      const revSend = ctx.createGain();
      revSend.gain.value = 0.26;
      amp.connect(revSend);
      revSend.connect(this.reverbSendGain);
    }
    osc.start(atTime);
    osc.stop(atTime + 0.28);
  }

  private scheduleMetronomeClick(ctx: AudioContext, atTime: number, isDownbeat: boolean) {
    if (!this.metronomeBusGain) return;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    const startFreq = isDownbeat ? 1240 : 860;
    const endFreq = isDownbeat ? 720 : 540;
    osc.frequency.setValueAtTime(startFreq, atTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, atTime + 0.022);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(isDownbeat ? 1350 : 920, atTime);
    bp.Q.value = 1.6;

    const gain = ctx.createGain();
    const peak = isDownbeat ? 0.28 : 0.16;
    gain.gain.setValueAtTime(0.0001, atTime);
    gain.gain.exponentialRampToValueAtTime(peak, atTime + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, atTime + (isDownbeat ? 0.04 : 0.03));

    osc.connect(bp);
    bp.connect(gain);
    gain.connect(this.metronomeBusGain);

    osc.start(atTime);
    osc.stop(atTime + 0.055);
  }

  resetSwing() {
    this.swingRatio = 0.5;
    this.recentDeltaBeats = [];
    this.recentPlacementFlags = [];
    this.syncopationScore = 0;
    this.smoothedPocketOffsetMs = 0;
    this.pocketFeel = 'tight';
    this.applyMoodAndTempoFx();
  }

  getSwingState(): { swingRatio: number; swingLabel: SwingFeelLabel } {
    return {
      swingRatio: this.swingRatio,
      swingLabel: classifySwingLabel(this.swingRatio),
    };
  }

  setVolume(normalizedVolume: number) {
    const clamped = Math.max(0, Math.min(1, normalizedVolume));
    this.volume = clamped;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(clamped * SAFE_MASTER_CEILING, this.ctx.currentTime, 0.02);
    }
  }

  setSynthLevel(normalized: number) {
    const clamped = Math.max(0, Math.min(1, normalized));
    this.synthLevel = clamped;
    if (this.ctx && this.synthBusGain) {
      this.synthBusGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.02);
    }
  }

  setDrumLevel(normalized: number) {
    const clamped = Math.max(0, Math.min(1, normalized));
    this.drumLevel = clamped;
    if (this.ctx && this.drumBusGain) {
      this.drumBusGain.gain.setTargetAtTime(clamped * 1.48, this.ctx.currentTime, 0.02);
    }
  }

  setMetronomeLevel(normalized: number) {
    const clamped = Math.max(0, Math.min(1, normalized));
    this.metronomeLevel = clamped;
    if (this.ctx && this.metronomeBusGain) {
      this.metronomeBusGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.02);
    }
  }

  setSidechainAmount(normalized: number) {
    const clamped = Math.max(0, Math.min(1, normalized));
    this.sidechainAmount = clamped;
    if (clamped <= 0.01 && this.ctx && this.sidechainDuckGain) {
      this.sidechainDuckGain.gain.setTargetAtTime(1.0, this.ctx.currentTime, 0.03);
    }
  }

  getSidechainDuckLevel(): number {
    if (!this.sidechainDuckGain || this.muted) return 0;
    const reduction = 1 - this.sidechainDuckGain.gain.value;
    return Math.max(0, Math.min(1, reduction / 0.88));
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx && this.muteGain) {
      this.muteGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.02);
    }
  }

  getLiveLevel(): number {
    if (!this.analyser || !this.analyserData || this.muted) return 0;
    this.analyser.getByteTimeDomainData(this.analyserData);
    let sum = 0;
    for (let i = 0; i < this.analyserData.length; i += 1) {
      const v = (this.analyserData[i] - 128) / 128;
      sum += v * v;
    }
    const rms = Math.sqrt(sum / this.analyserData.length);
    return Math.min(1, rms * 3.8);
  }

  /**
   * Computes a swung magnetic grid slot time for a given index.
   * For '1/8': pairBeats = 1.0 (even = beat, odd = swung 8th upbeat).
   * For '1/16': pairBeats = 0.5 (even = 8th, odd = swung 16th).
   */
  private getMagneticSlotAudioTime(slotIdx: number, pairBeats: number): number {
    const beatSec = this.getBeatSec();
    const pairIdx = Math.floor(slotIdx / 2);
    const isOdd = ((slotIdx % 2) + 2) % 2 === 1;
    const beatOffset = pairIdx * pairBeats + (isOdd ? pairBeats * this.swingRatio : 0);
    return this.transportOriginTime + beatOffset * beatSec;
  }

  /**
   * Magnetic beat-grid snap for phrase playback when Metronome is ON:
   * - Slightly early before an upcoming slot -> snaps sample-accurately to that exact grid slot
   * - Slightly late right after a slot (within tight grace window) -> fires immediately (no sluggish delay)
   * - Rapid back-to-back taps that would collide on the same slot -> auto-advances to the next slot cleanly
   */
  private resolveMagneticPlaybackTime(nowAudio: number, beatSec: number): {
    startAt: number;
    snapped: boolean;
  } {
    if (!this.isClockRunning() || this.magnetMode === 'off') {
      return { startAt: nowAudio + 0.004, snapped: false };
    }

    const pairBeats =
      this.magnetMode === '1/8'
        ? this.subdivision === '1/8T'
          ? 2 / 3
          : 1.0
        : this.subdivision === '1/16T'
          ? 1 / 3
          : 0.5;
    const avgSlotSec = (pairBeats / 2) * beatSec;
    const beatPos = this.getBeatPositionAt(nowAudio);
    const approxSlot = Math.floor(beatPos / (pairBeats / 2));

    // Locate bracketing slots (prevSlotTime <= nowAudio < nextSlotTime)
    let nextIdx = approxSlot;
    while (this.getMagneticSlotAudioTime(nextIdx, pairBeats) <= nowAudio + 0.002) {
      nextIdx += 1;
    }
    const prevIdx = nextIdx - 1;
    const prevSlotTime = this.getMagneticSlotAudioTime(prevIdx, pairBeats);
    const nextSlotTime = this.getMagneticSlotAudioTime(nextIdx, pairBeats);

    const lateBySec = nowAudio - prevSlotTime;
    const earlyBySec = nextSlotTime - nowAudio;

    // Late grace window: if tapped just after a beat/slot (<= 34% of slot, max 72ms),
    // play immediately unless that slot was already taken by the previous tap.
    const lateGraceSec = Math.min(0.072, avgSlotSec * 0.34);
    const prevSlotAlreadyUsed = Math.abs(prevSlotTime - this.lastMagneticScheduledTime) < avgSlotSec * 0.45;

    let targetSlotIdx = nextIdx;
    let targetTime = nextSlotTime;
    let snapped = true;

    if (lateBySec >= 0 && lateBySec <= lateGraceSec && !prevSlotAlreadyUsed) {
      targetSlotIdx = prevIdx;
      targetTime = nowAudio + 0.003;
      snapped = true;
    } else if (earlyBySec > Math.min(0.24, avgSlotSec * 0.92)) {
      // Very far from next slot (only possible at very slow BPM): fire immediately to stay responsive
      targetTime = nowAudio + 0.004;
      snapped = false;
    } else {
      // Magnetic pull forward onto the exact upcoming beat / upbeat / 16th slot!
      targetSlotIdx = nextIdx;
      targetTime = nextSlotTime;
      snapped = true;
    }

    // Anti-collision: if a queued note already occupies targetTime, advance one magnetic slot cleanly
    if (snapped && targetTime <= this.lastMagneticScheduledTime + avgSlotSec * 0.42) {
      const bumpedIdx = targetSlotIdx + 1;
      const bumpedTime = this.getMagneticSlotAudioTime(bumpedIdx, pairBeats);
      // Only queue ahead up to 1.15 * avgSlotSec so rapid taps stay crisp and never build runaway queues
      if (bumpedTime - nowAudio <= Math.min(0.32, avgSlotSec * 1.35)) {
        targetTime = bumpedTime;
      } else {
        targetTime = Math.max(nowAudio + 0.004, this.lastMagneticScheduledTime + Math.max(0.055, avgSlotSec * 0.5));
      }
    }

    this.lastMagneticScheduledTime = targetTime;
    return { startAt: targetTime, snapped };
  }

  /**
   * Fine-grained rhythm & groove analysis on exact AudioContext timestamps:
   * - Subdivision (1/2, 1/4, 1/8, 1/8T, 1/16, 1/16T)
   * - Swing feel for both 8th-note pairs and 16th-note pairs
   * - Beat placement (downbeat, onbeat, offbeat, syncopated) & syncopation density
   * - Micro-timing pocket (pushed / tight / laid-back in ms)
   */
  private analyzeRhythmAtTap(nowAudio: number, beatSec: number): {
    deltaBeats: number;
    gridStep16: number;
    quantizedStartAt: number;
    magnetSnapped: boolean;
  } {
    const rawDeltaSec = this.lastPressAudioTime > 0 ? nowAudio - this.lastPressAudioTime : beatSec * 1.25;
    const deltaBeats = rawDeltaSec / beatSec;
    this.lastIntervalSec = rawDeltaSec;

    // If neither metronome nor drums are running and user starts a brand-new phrase (> 2.6 beats pause), re-anchor free transport
    if (!this.isClockRunning() && (!this.transportInitialized || deltaBeats > 2.6)) {
      this.transportOriginTime = nowAudio;
      this.transportInitialized = true;
    }

    // 1. Track recent rhythmic intervals in beats for fine subdivision & swing detection
    if (this.lastPressAudioTime > 0 && rawDeltaSec >= 0.065 && deltaBeats <= 2.2) {
      this.recentDeltaBeats = [...this.recentDeltaBeats.slice(-7), deltaBeats];
      this.subdivision = classifySubdivision(deltaBeats, this.recentDeltaBeats);

      // Pairwise swing analysis (supports both 8th-note pairs ≈ 1.0 beat AND 16th-note pairs ≈ 0.5 beat!)
      if (this.recentDeltaBeats.length >= 2) {
        const len = this.recentDeltaBeats.length;
        const prevB = this.recentDeltaBeats[len - 2];
        const currB = this.recentDeltaBeats[len - 1];
        const pairBeats = prevB + currB;

        const isEighthPair = pairBeats >= 0.72 && pairBeats <= 1.35;
        const isSixteenthPair = pairBeats >= 0.34 && pairBeats <= 0.68;

        if (isEighthPair || isSixteenthPair) {
          const longer = Math.max(prevB, currB);
          const shorter = Math.min(prevB, currB);
          if (longer / Math.max(0.05, shorter) <= 2.85) {
            const pairRatio = Math.max(0.5, Math.min(0.72, longer / pairBeats));
            let smoothing = 0.26;
            if (len >= 3) {
              const prevPrevB = this.recentDeltaBeats[len - 3];
              const isAlternating = (prevB - prevPrevB) * (currB - prevB) < 0;
              const isStraight = Math.abs(pairRatio - 0.5) < 0.03;
              if (isAlternating) smoothing = 0.44;
              else if (isStraight) smoothing = 0.36;
              else smoothing = 0.14;
            }
            const targetRatio = pairRatio < 0.522 ? 0.5 : pairRatio;
            this.swingRatio = Math.max(
              0.5,
              Math.min(0.72, this.swingRatio * (1 - smoothing) + targetRatio * smoothing),
            );
            this.applyMoodAndTempoFx();
          }
        }
      }
    } else if (deltaBeats > 2.2) {
      this.recentDeltaBeats = [];
      this.subdivision = deltaBeats >= 1.55 ? '1/2' : '1/4';
    }

    // 2. Measure human micro-timing pocket against raw tap time
    const rawBeatPos = this.getBeatPositionAt(nowAudio);
    const gridDiv = this.subdivision === '1/8T' || this.subdivision === '1/16T' ? 3 : 4;
    const nearestSlot = Math.round(rawBeatPos * gridDiv) / gridDiv;
    const nearestSlotTime = this.transportOriginTime + nearestSlot * beatSec;
    const signedOffsetSec = nowAudio - nearestSlotTime;
    const signedOffsetMs = Math.max(-75, Math.min(75, signedOffsetSec * 1000));

    this.smoothedPocketOffsetMs = this.smoothedPocketOffsetMs * 0.62 + signedOffsetMs * 0.38;
    if (this.smoothedPocketOffsetMs < -13) {
      this.pocketFeel = 'pushed';
    } else if (this.smoothedPocketOffsetMs > 13) {
      this.pocketFeel = 'laidback';
    } else {
      this.pocketFeel = 'tight';
    }

    // 3. Magnetic playback snap to metronome grid
    const { startAt: quantizedStartAt, snapped: magnetSnapped } = this.resolveMagneticPlaybackTime(
      nowAudio,
      beatSec,
    );

    // 4. Derive musical beat placement & 16-step grid position from the snapped musical time
    const effectiveBeatPos = this.getBeatPositionAt(quantizedStartAt);
    const barPos = ((effectiveBeatPos % 4) + 4) % 4;
    const phaseInBeat = ((effectiveBeatPos % 1) + 1) % 1;
    const gridStep16 = Math.round(barPos * 4) % 16;

    if (barPos < 0.16 || barPos > 3.84) {
      this.placement = 'downbeat';
    } else if (phaseInBeat < 0.15 || phaseInBeat > 0.85) {
      this.placement = 'onbeat';
    } else if (phaseInBeat >= 0.4 && phaseInBeat <= 0.68) {
      this.placement = 'offbeat';
    } else {
      this.placement = 'syncopated';
    }

    const isOffOrSync = this.placement === 'offbeat' || this.placement === 'syncopated' ? 1 : 0;
    this.recentPlacementFlags = [...this.recentPlacementFlags.slice(-5), isOffOrSync];
    this.syncopationScore =
      this.recentPlacementFlags.reduce((acc, v) => acc + v, 0) / Math.max(1, this.recentPlacementFlags.length);

    return { deltaBeats, gridStep16, quantizedStartAt, magnetSnapped };
  }

  pressDown() {
    if (this.isPressed) return;
    const ctx = this.ensureAudioGraph();
    const nowAudio = ctx.currentTime;
    const beatSec = this.getBeatSec();

    this.isPressed = true;
    this.pressStartedAudioTime = nowAudio;

    const mood = MOODS[this.moodId];
    const { deltaBeats, gridStep16, quantizedStartAt, magnetSnapped } = this.analyzeRhythmAtTap(nowAudio, beatSec);
    this.lastPressAudioTime = nowAudio;

    const windowSec = Math.max(1.8, beatSec * 4);
    this.pressAudioTimes = [...this.pressAudioTimes.filter((t) => nowAudio - t < windowSec), nowAudio];
    const recentCount = this.pressAudioTimes.length;

    let instantEnergy = 0.25;
    if (this.subdivision === '1/16' || this.subdivision === '1/16T') {
      instantEnergy = 0.94;
    } else if (this.subdivision === '1/8T') {
      instantEnergy = 0.78;
    } else if (this.subdivision === '1/8') {
      instantEnergy = 0.62;
    } else if (this.subdivision === '1/4') {
      instantEnergy = 0.38;
    } else {
      instantEnergy = 0.18;
    }
    const densityBoost = Math.min(0.22, Math.max(0, (recentCount - 2) * 0.05));
    const syncBoost = this.syncopationScore * 0.1;
    this.energy = Math.max(
      0.12,
      Math.min(1, this.energy * 0.42 + (instantEnergy + densityBoost + syncBoost) * 0.58),
    );

    // Chord progression timing:
    // - Metronome ON: strictly bar-aligned (1 chord per 4-beat bar, with 0.22-beat early downbeat grace)
    //   so chords NEVER drift out of sync with the metronome!
    // - Metronome OFF: organic progression after 4 hits or a ~1.85-beat breathing pause
    let isFreshChord = false;
    if (this.isClockRunning()) {
      const beatPos = this.getBeatPositionAt(quantizedStartAt);
      const barIndex = Math.max(0, Math.floor((beatPos + 0.22) / 4));
      const targetChordIndex = barIndex % mood.chords.length;
      if (targetChordIndex !== this.chordIndex || this.hitsOnCurrentChord === 0) {
        this.chordIndex = targetChordIndex;
        this.hitsOnCurrentChord = 0;
        isFreshChord = true;
      }
    } else {
      const shouldAdvanceChord =
        this.hitsOnCurrentChord >= 4 ||
        (this.hitsOnCurrentChord >= 1 && deltaBeats > 1.85);
      if (shouldAdvanceChord) {
        this.chordIndex = (this.chordIndex + 1) % mood.chords.length;
        this.hitsOnCurrentChord = 0;
      }
      isFreshChord = this.hitsOnCurrentChord === 0;
    }

    const chord = this.getCurrentChord();
    this.hitsOnCurrentChord += 1;

    let gesture: GestureMode = 'tap';
    if ((this.subdivision === '1/16' || this.subdivision === '1/16T') && recentCount >= 3) {
      gesture = 'rapid';
    } else if (deltaBeats < 1.35 && recentCount >= 2) {
      gesture = 'flow';
    }

    const filterCutoff = Math.round(
      mood.baseCutoffHz + (mood.maxCutoffHz - mood.baseCutoffHz) * this.energy,
    );

    // Contour responds to both subdivision and syncopation (syncopated taps leap gently to upper extensions)
    const pool = chord.melodyPool;
    if (gesture === 'rapid') {
      this.melodyCursor = (this.melodyCursor + 1) % pool.length;
    } else if (isFreshChord) {
      this.melodyCursor =
        mood.style === 'orchestral' || mood.style === 'electronic'
          ? Math.min(pool.length - 1, Math.max(0, Math.floor(pool.length * 0.5)))
          : Math.min(pool.length - 1, Math.max(0, Math.floor(pool.length * 0.35)));
    } else if (this.placement === 'syncopated' || this.placement === 'offbeat') {
      const syncDelta = this.hitsOnCurrentChord % 2 === 0 ? 2 : 1;
      this.melodyCursor = Math.min(pool.length - 1, (this.melodyCursor + syncDelta) % pool.length);
    } else {
      const stepChoices =
        mood.style === 'orchestral'
          ? [2, -1, 1, 2]
          : mood.style === 'electronic'
            ? [1, 2, -1, 2]
            : this.energy > 0.65
              ? [1, 1, 2, -1]
              : [1, -1, 1, 2];
      const delta = stepChoices[(this.hitsOnCurrentChord + this.chordIndex) % stepChoices.length];
      this.melodyCursor = Math.max(0, Math.min(pool.length - 1, this.melodyCursor + delta));
    }

    const octaveShift =
      (gesture === 'rapid' && this.hitsOnCurrentChord % 2 === 0) ||
      (this.placement === 'syncopated' && this.energy > 0.72)
        ? 12
        : 0;
    const melodyMidi = Math.min(88, pool[this.melodyCursor] + octaveShift);
    const tempoScale = Math.max(0.62, Math.min(1.35, 96 / this.bpm));
    const articulationScale =
      this.articulation === 'staccato' ? 0.65 : this.articulation === 'legato' ? 1.2 : 1.0;

    // Mode-specific harmonic & rhythmic response
    const isSyncAccent = this.placement === 'offbeat' || this.placement === 'syncopated';
    if (mood.style === 'orchestral') {
      if (isFreshChord || this.placement === 'downbeat' || deltaBeats > 1.15) {
        this.triggerOrchestralFoundation(ctx, quantizedStartAt, chord, filterCutoff, mood, tempoScale);
      } else if (isSyncAccent || this.hitsOnCurrentChord === 3) {
        this.triggerOrchestralBrassStab(ctx, quantizedStartAt, chord, filterCutoff, tempoScale);
      }
      if (gesture === 'rapid' || this.subdivision === '1/8T') {
        this.triggerSnareOrTimpaniAccent(ctx, quantizedStartAt, chord.bass, 'orch', 0.14);
      }
    } else if (mood.style === 'electronic') {
      if (isFreshChord || this.placement === 'downbeat' || deltaBeats > 1.05) {
        this.triggerElectronicFoundation(ctx, quantizedStartAt, chord, filterCutoff, tempoScale);
      } else if (isSyncAccent || this.hitsOnCurrentChord === 3) {
        this.triggerElectronicChordStab(ctx, quantizedStartAt, chord, filterCutoff, tempoScale);
      }
      if (gesture === 'rapid' || isSyncAccent || this.hitsOnCurrentChord % 2 === 0) {
        this.triggerSnareOrTimpaniAccent(
          ctx,
          quantizedStartAt,
          chord.bass,
          'elec',
          gesture === 'rapid' ? 0.16 : 0.1,
        );
      }
    } else {
      if (isFreshChord || this.placement === 'downbeat' || deltaBeats > 1.2) {
        this.triggerChordFoundation(ctx, quantizedStartAt, chord, filterCutoff, mood, tempoScale);
      } else if (isSyncAccent || (this.moodId === 'groove' && this.hitsOnCurrentChord === 3)) {
        this.triggerSoftChordStab(ctx, quantizedStartAt, chord, filterCutoff, mood, tempoScale);
      }
    }

    // Expressive lead voice (tighter on 16ths/staccato, fuller on quarters/legato)
    const noteDuration =
      gesture === 'rapid'
        ? Math.max(0.14, 0.22 * tempoScale * articulationScale)
        : Math.max(0.24, mood.baseReleaseSec * tempoScale * articulationScale * (1 - this.energy * 0.42));
    const velocity =
      (mood.style === 'orchestral'
        ? 0.21 + this.energy * 0.12
        : mood.style === 'electronic'
          ? 0.2 + this.energy * 0.13
          : 0.22 + this.energy * 0.14) * (isSyncAccent ? 1.06 : 1);

    this.triggerVoiceAt(ctx, quantizedStartAt, melodyMidi, {
      oscType: mood.oscType,
      subType: mood.subOscType,
      velocity,
      cutoffHz: Math.round(filterCutoff * (isSyncAccent ? 1.08 : 1)),
      attackSec:
        mood.style === 'orchestral'
          ? gesture === 'rapid'
            ? 0.014
            : 0.038
          : gesture === 'rapid'
            ? 0.006
            : 0.011,
      releaseSec: noteDuration,
      detuneCents: mood.style === 'orchestral' ? 7 : mood.style === 'electronic' ? 5 : this.moodId === 'calm' ? 5 : 3,
      sendToFx: true,
    });

    // Subtle swung off-beat companion note when playing with noticeable swing
    if (this.swingRatio >= 0.555 && gesture === 'flow' && this.hitsOnCurrentChord % 2 === 0) {
      const swingOffsetSec = beatSec * this.swingRatio * 0.5;
      const ghostMidi = chord.chord[Math.min(chord.chord.length - 1, 2)];
      this.triggerVoiceAt(ctx, quantizedStartAt + swingOffsetSec, ghostMidi, {
        oscType: mood.style === 'electronic' ? 'square' : 'sine',
        subType: 'triangle',
        velocity: 0.075,
        cutoffHz: Math.round(filterCutoff * 0.78),
        attackSec: 0.012,
        releaseSec: Math.max(0.18, 0.32 * tempoScale),
        detuneCents: 2,
        sendToFx: true,
      });
    }

    const feedbackPayload: PlayFeedbackEvent = {
      chordName: chord.name,
      chordIndex: this.chordIndex,
      noteName: midiToName(melodyMidi),
      midi: melodyMidi,
      gesture,
      energy: this.energy,
      filterCutoffHz: filterCutoff,
      swingRatio: this.swingRatio,
      swingLabel: classifySwingLabel(this.swingRatio),
      subdivision: this.subdivision,
      placement: this.placement,
      syncopationScore: this.syncopationScore,
      pocketFeel: this.pocketFeel,
      pocketOffsetMs: Math.round(this.smoothedPocketOffsetMs),
      articulation: this.articulation,
      gridStep16,
      magnetSnapped,
      pulseKind: 'press',
    };

    // When magnetically snapped ahead to a metronome slot, fire visual pulse in exact lockstep with the sound!
    if (magnetSnapped && quantizedStartAt - nowAudio > 0.014) {
      this.scheduleUiCallback(quantizedStartAt, () => {
        this.onFeedback?.(feedbackPayload);
      });
    } else {
      this.onFeedback?.(feedbackPayload);
    }

    // Schedule hold bloom & grid-locked arpeggio if held beyond ~36% of a beat
    this.clearHoldTimers();
    const holdThresholdMs = Math.round(
      Math.max(175, Math.min(285, (quantizedStartAt - nowAudio) * 1000 + beatSec * 1000 * 0.34)),
    );
    this.holdTimerId = window.setTimeout(() => {
      if (!this.isPressed || !this.ctx) return;
      this.startHoldBloom(this.ctx, mood, filterCutoff);
    }, holdThresholdMs);
  }

  pressUp() {
    if (!this.isPressed) return;
    this.isPressed = false;
    this.clearHoldTimers();

    const nowAudio = this.ctx ? this.ctx.currentTime : 0;
    const heldSec = Math.max(0.02, nowAudio - this.pressStartedAudioTime);

    // Detect staccato vs legato articulation from press duration relative to recent tap cadence
    if (this.lastIntervalSec > 0.08 && this.lastIntervalSec < 2.0) {
      const duty = heldSec / this.lastIntervalSec;
      if (duty < 0.34 && heldSec < 0.16) {
        this.articulation = 'staccato';
      } else if (duty > 0.68 || heldSec > 0.32) {
        this.articulation = 'legato';
      } else {
        this.articulation = 'normal';
      }
    }

    if (this.sustainedVoice) {
      this.stopSustained(heldSec > 0.9 ? 0.85 : 0.42);
      const chord = this.getCurrentChord();
      this.onFeedback?.({
        chordName: chord.name,
        chordIndex: this.chordIndex,
        noteName: chord.name,
        midi: chord.chord[0],
        gesture: 'idle',
        energy: this.energy * 0.7,
        filterCutoffHz: Math.round(MOODS[this.moodId].baseCutoffHz),
        swingRatio: this.swingRatio,
        swingLabel: classifySwingLabel(this.swingRatio),
        subdivision: this.subdivision,
        placement: this.placement,
        syncopationScore: this.syncopationScore,
        pocketFeel: this.pocketFeel,
        pocketOffsetMs: Math.round(this.smoothedPocketOffsetMs),
        articulation: this.articulation,
        gridStep16: 0,
        magnetSnapped: false,
        pulseKind: 'release',
      });
    }
  }

  private getArpStepAudioTime(gridIdx: number, pairBeats: number): number {
    const beatSec = this.getBeatSec();
    const pairIndex = Math.floor(gridIdx / 2);
    const isOdd = gridIdx % 2 === 1;
    const beatOffset = pairIndex * pairBeats + (isOdd ? pairBeats * this.swingRatio : 0);
    return this.transportOriginTime + beatOffset * beatSec;
  }

  private startHoldBloom(
    ctx: AudioContext,
    mood: MoodConfig,
    baseCutoff: number,
  ) {
    this.stopSustained(0.15);

    const chord = this.getCurrentChord();
    const now = ctx.currentTime;
    const padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);
    padGain.gain.exponentialRampToValueAtTime(
      mood.style === 'orchestral' ? 0.16 : mood.style === 'electronic' ? 0.11 : 0.14,
      now + (mood.style === 'orchestral' ? 0.42 : 0.55),
    );

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(Math.max(550, baseCutoff * 0.72), now);
    padFilter.frequency.exponentialRampToValueAtTime(Math.min(mood.maxCutoffHz, baseCutoff * 1.7), now + 1.9);
    padFilter.Q.value = mood.style === 'electronic' ? 2.1 : 0.85;

    const padNotes = chord.chord.slice(0, 4);
    const oscs: OscillatorNode[] = [];
    padNotes.forEach((midi, idx) => {
      const osc = ctx.createOscillator();
      if (mood.style === 'orchestral') {
        osc.type = idx === 0 ? 'triangle' : 'sawtooth';
      } else if (mood.style === 'electronic') {
        osc.type = idx % 2 === 0 ? 'sawtooth' : 'square';
      } else {
        osc.type = idx === 0 ? 'sine' : 'triangle';
      }
      osc.frequency.value = midiToFreq(midi);
      osc.detune.value = (idx - 1.5) * (mood.style === 'orchestral' ? 7 : 4.5);
      osc.connect(padFilter);
      osc.start(now);
      oscs.push(osc);
    });

    padFilter.connect(padGain);
    if (this.synthInputBus) padGain.connect(this.synthInputBus);
    if (this.reverbSendGain) padGain.connect(this.reverbSendGain);

    let stopped = false;
    this.sustainedVoice = {
      setFilterCutoff: (hz: number) => {
        if (!stopped) {
          padFilter.frequency.setTargetAtTime(hz, ctx.currentTime, 0.15);
        }
      },
      stop: (releaseSec = 0.65) => {
        if (stopped) return;
        stopped = true;
        const t = ctx.currentTime;
        padGain.gain.cancelScheduledValues(t);
        padGain.gain.setValueAtTime(Math.max(0.0001, padGain.gain.value), t);
        padGain.gain.exponentialRampToValueAtTime(0.0001, t + releaseSec);
        oscs.forEach((osc) => {
          try {
            osc.stop(t + releaseSec + 0.04);
          } catch {
            // Ignore already stopped oscillators
          }
        });
      },
    };

    // Sample-accurate AudioContext lookahead arpeggio scheduler locked to transportOriginTime!
    // Zero drift against the metronome regardless of how long the user holds the button.
    const isBattle = mood.style === 'orchestral' || mood.style === 'electronic';
    this.activeArpPairBeats = subdivisionToPairBeats(this.subdivision, isBattle);
    const stepBeatsAvg = this.activeArpPairBeats / 2;
    const currentBeatPos = this.getBeatPositionAt(now + 0.015);
    this.nextArpGridIndex = Math.max(0, Math.ceil(currentBeatPos / stepBeatsAvg));
    this.arpStep = 0;

    const lookaheadSec = 0.11;
    const scheduleArpSteps = () => {
      if (!this.isPressed || !this.ctx) return;
      const tNow = this.ctx.currentTime;

      while (this.getArpStepAudioTime(this.nextArpGridIndex, this.activeArpPairBeats) < tNow + lookaheadSec) {
        const gridIdx = this.nextArpGridIndex;
        const startAt = this.getArpStepAudioTime(gridIdx, this.activeArpPairBeats);
        this.nextArpGridIndex += 1;

        if (startAt < tNow - 0.04) continue;

        const activeMood = MOODS[this.moodId];
        // When metronome or drums are ON, follow the live bar chord automatically & anchor the new bar bass!
        if (this.isClockRunning()) {
          const stepBeatPos = this.getBeatPositionAt(startAt);
          const barIdx = Math.max(0, Math.floor((stepBeatPos + 0.05) / 4));
          const nextChordIdx = barIdx % activeMood.chords.length;
          if (nextChordIdx !== this.chordIndex) {
            this.chordIndex = nextChordIdx;
            const newChord = this.getCurrentChord();
            const tempoScaleBar = Math.max(0.62, Math.min(1.3, 96 / this.bpm));
            if (activeMood.style === 'orchestral') {
              this.triggerTimpaniHit(this.ctx, startAt, newChord.bass, 0.22);
            } else if (activeMood.style === 'electronic') {
              this.triggerElectronicBassPulse(this.ctx, startAt, newChord.bass, activeMood.baseCutoffHz * 0.7, 0.2);
            } else {
              this.triggerVoiceAt(this.ctx, startAt, newChord.bass, {
                oscType: 'sine',
                subType: 'sine',
                velocity: 0.2,
                cutoffHz: 700,
                attackSec: 0.02,
                releaseSec: activeMood.baseReleaseSec * tempoScaleBar,
                detuneCents: 0,
                sendToFx: false,
              });
            }
          }
        }
        const activeChord = this.getCurrentChord();

        const stepIndex = this.arpStep;
        this.arpStep += 1;

        const holdSeconds = Math.max(0, startAt - this.pressStartedAudioTime);
        const swellRatio = Math.min(1, holdSeconds / 2.0);
        const dynamicCutoff = Math.round(
          activeMood.baseCutoffHz + (activeMood.maxCutoffHz - activeMood.baseCutoffHz) * (0.38 + swellRatio * 0.58),
        );
        this.sustainedVoice?.setFilterCutoff(dynamicCutoff);

        const tempoScale = Math.max(0.6, Math.min(1.3, 96 / this.bpm));
        const isOffbeat = gridIdx % 2 === 1;
        const swingAccent = isOffbeat && this.swingRatio > 0.54 ? 0.85 : 1;

        let midi: number;
        if (activeMood.style === 'orchestral') {
          const ostinatoPattern = [
            activeChord.chord[0],
            activeChord.chord[2],
            activeChord.chord[3],
            activeChord.melodyPool[2],
            activeChord.chord[2],
            activeChord.melodyPool[4],
          ];
          midi = ostinatoPattern[stepIndex % ostinatoPattern.length];
          this.triggerVoiceAt(this.ctx, startAt, midi, {
            oscType: 'sawtooth',
            subType: 'triangle',
            velocity: (0.12 + swellRatio * 0.06) * swingAccent,
            cutoffHz: Math.min(3600, dynamicCutoff),
            attackSec: 0.014,
            releaseSec: Math.max(0.22, 0.4 * tempoScale),
            detuneCents: 6,
            sendToFx: true,
          });
          if (gridIdx % 4 === 0) {
            this.triggerTimpaniHit(this.ctx, startAt, activeChord.bass, 0.14 + swellRatio * 0.05);
          }
        } else if (activeMood.style === 'electronic') {
          const seqPool = [
            activeChord.chord[0],
            activeChord.chord[2],
            activeChord.chord[3],
            activeChord.melodyPool[3],
            activeChord.chord[1] + 12,
            activeChord.chord[2],
          ];
          midi = Math.min(88, seqPool[stepIndex % seqPool.length]);
          this.triggerVoiceAt(this.ctx, startAt, midi, {
            oscType: 'square',
            subType: 'sawtooth',
            velocity: (0.11 + swellRatio * 0.06) * swingAccent,
            cutoffHz: dynamicCutoff,
            attackSec: 0.006,
            releaseSec: Math.max(0.12, 0.22 * tempoScale),
            detuneCents: 4,
            sendToFx: true,
          });
          if (gridIdx % 2 === 0) {
            this.triggerElectronicBassPulse(this.ctx, startAt, activeChord.bass, dynamicCutoff * 0.65, 0.13);
          }
        } else {
          const arpNotes = [...activeChord.chord.slice(1), ...activeChord.melodyPool.slice(1, 5)];
          midi = arpNotes[stepIndex % arpNotes.length];
          this.triggerVoiceAt(this.ctx, startAt, midi, {
            oscType: 'sine',
            subType: 'triangle',
            velocity: (0.13 + swellRatio * 0.06) * swingAccent,
            cutoffHz: dynamicCutoff,
            attackSec: 0.018,
            releaseSec: Math.max(0.32, 0.68 * tempoScale),
            detuneCents: 4,
            sendToFx: true,
          });
        }

        const stepBeatPos = this.getBeatPositionAt(startAt);
        const stepBarPos = ((stepBeatPos % 4) + 4) % 4;
        const stepGrid16 = Math.round(stepBarPos * 4) % 16;
        const capturedChordName = activeChord.name;
        const capturedChordIndex = this.chordIndex;

        this.scheduleUiCallback(startAt, () => {
          if (!this.isPressed) return;
          this.onFeedback?.({
            chordName: capturedChordName,
            chordIndex: capturedChordIndex,
            noteName: midiToName(midi),
            midi,
            gesture: 'hold',
            energy: Math.min(1, 0.35 + swellRatio * 0.55),
            filterCutoffHz: dynamicCutoff,
            swingRatio: this.swingRatio,
            swingLabel: classifySwingLabel(this.swingRatio),
            subdivision: this.subdivision,
            placement: isOffbeat ? 'offbeat' : 'onbeat',
            syncopationScore: this.syncopationScore,
            pocketFeel: this.pocketFeel,
            pocketOffsetMs: Math.round(this.smoothedPocketOffsetMs),
            articulation: 'legato',
            gridStep16: stepGrid16,
            magnetSnapped: this.isClockRunning() && this.magnetMode !== 'off',
            pulseKind: 'arp',
          });
        });
      }
    };

    scheduleArpSteps();
    this.holdArpSchedulerId = window.setInterval(scheduleArpSteps, 20);
  }

  private triggerOrchestralFoundation(
    ctx: AudioContext,
    startAt: number,
    chord: TransposedChord,
    cutoffHz: number,
    mood: MoodConfig,
    tempoScale: number,
  ) {
    this.triggerTimpaniHit(ctx, startAt, chord.bass, 0.25);

    this.triggerVoiceAt(ctx, startAt, chord.bass, {
      oscType: 'sawtooth',
      subType: 'triangle',
      velocity: 0.16,
      cutoffHz: Math.min(820, cutoffHz * 0.52),
      attackSec: 0.045,
      releaseSec: mood.baseReleaseSec * tempoScale * 1.25,
      detuneCents: 4,
      sendToFx: true,
    });

    chord.chord.slice(0, 4).forEach((midi, index) => {
      this.triggerVoiceAt(ctx, startAt + index * 0.012, midi, {
        oscType: 'sawtooth',
        subType: 'triangle',
        velocity: 0.095,
        cutoffHz: Math.round(Math.min(3000, cutoffHz * 0.85)),
        attackSec: 0.055,
        releaseSec: mood.baseReleaseSec * tempoScale * 1.18,
        detuneCents: (index - 1.5) * 6.5,
        sendToFx: true,
      });
    });
  }

  private triggerOrchestralBrassStab(
    ctx: AudioContext,
    startAt: number,
    chord: TransposedChord,
    cutoffHz: number,
    tempoScale: number,
  ) {
    this.triggerTimpaniHit(ctx, startAt, chord.bass, 0.16);
    chord.chord.slice(1, 4).forEach((midi, idx) => {
      this.triggerVoiceAt(ctx, startAt, midi, {
        oscType: 'sawtooth',
        subType: 'triangle',
        velocity: 0.085,
        cutoffHz: Math.round(Math.min(3200, cutoffHz * 0.92)),
        attackSec: 0.022,
        releaseSec: Math.max(0.26, 0.44 * tempoScale),
        detuneCents: (idx - 1) * 6,
        sendToFx: true,
      });
    });
  }

  private triggerTimpaniHit(
    ctx: AudioContext,
    startAt: number,
    bassMidi: number,
    peakGain: number,
    isDrumBus = false,
  ) {
    const targetBus = isDrumBus ? this.drumBusInput : this.synthInputBus;
    if (!targetBus) return;
    const baseFreq = midiToFreq(bassMidi);

    if (isDrumBus) {
      this.triggerSidechainDuck(startAt, 0.85, 1.05);
    }

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 1.54, startAt);
    osc.frequency.exponentialRampToValueAtTime(baseFreq, startAt + 0.06);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isDrumBus ? 540 : 420, startAt);
    filter.frequency.exponentialRampToValueAtTime(140, startAt + 0.45);

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, startAt);
    amp.gain.exponentialRampToValueAtTime(peakGain, startAt + 0.005);
    amp.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.52);

    osc.connect(filter);
    filter.connect(amp);
    amp.connect(targetBus);
    if (this.reverbSendGain) {
      if (isDrumBus) {
        const revSend = ctx.createGain();
        revSend.gain.value = 0.25;
        amp.connect(revSend);
        revSend.connect(this.reverbSendGain);
      } else {
        amp.connect(this.reverbSendGain);
      }
    }

    osc.start(startAt);
    osc.stop(startAt + 0.56);
  }

  private triggerElectronicFoundation(
    ctx: AudioContext,
    startAt: number,
    chord: TransposedChord,
    cutoffHz: number,
    tempoScale: number,
  ) {
    this.triggerElectronicBassPulse(ctx, startAt, chord.bass, Math.min(1150, cutoffHz * 0.65), 0.23);

    chord.chord.slice(0, 4).forEach((midi, index) => {
      this.triggerVoiceAt(ctx, startAt + index * 0.007, midi, {
        oscType: index % 2 === 0 ? 'sawtooth' : 'square',
        subType: 'triangle',
        velocity: 0.085,
        cutoffHz: Math.round(cutoffHz * 0.88),
        attackSec: 0.008,
        releaseSec: Math.max(0.26, 0.54 * tempoScale),
        detuneCents: (index - 1.5) * 5,
        sendToFx: true,
      });
    });
  }

  private triggerElectronicChordStab(
    ctx: AudioContext,
    startAt: number,
    chord: TransposedChord,
    cutoffHz: number,
    tempoScale: number,
  ) {
    this.triggerElectronicBassPulse(ctx, startAt, chord.bass + 12, Math.min(1300, cutoffHz * 0.72), 0.14);
    chord.chord.slice(1, 4).forEach((midi, idx) => {
      this.triggerVoiceAt(ctx, startAt, midi, {
        oscType: 'square',
        subType: 'sawtooth',
        velocity: 0.08,
        cutoffHz: Math.round(cutoffHz * 0.9),
        attackSec: 0.006,
        releaseSec: Math.max(0.16, 0.28 * tempoScale),
        detuneCents: idx * 4,
        sendToFx: true,
      });
    });
  }

  private triggerElectronicBassPulse(
    ctx: AudioContext,
    startAt: number,
    bassMidi: number,
    cutoffHz: number,
    velocity: number,
  ) {
    if (!this.synthInputBus) return;
    const freq = midiToFreq(bassMidi);

    const kick = ctx.createOscillator();
    kick.type = 'sine';
    kick.frequency.setValueAtTime(128, startAt);
    kick.frequency.exponentialRampToValueAtTime(Math.max(42, freq), startAt + 0.05);

    const kickGain = ctx.createGain();
    kickGain.gain.setValueAtTime(0.0001, startAt);
    kickGain.gain.exponentialRampToValueAtTime(velocity * 0.95, startAt + 0.004);
    kickGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.24);

    kick.connect(kickGain);
    kickGain.connect(this.synthInputBus);
    kick.start(startAt);
    kick.stop(startAt + 0.26);

    const saw = ctx.createOscillator();
    saw.type = 'sawtooth';
    saw.frequency.setValueAtTime(freq, startAt);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(Math.max(320, cutoffHz), startAt);
    lp.frequency.exponentialRampToValueAtTime(220, startAt + 0.28);
    lp.Q.value = 2.8;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, startAt);
    amp.gain.exponentialRampToValueAtTime(velocity * 0.72, startAt + 0.008);
    amp.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.34);

    saw.connect(lp);
    lp.connect(amp);
    amp.connect(this.synthInputBus);

    saw.start(startAt);
    saw.stop(startAt + 0.36);
  }

  private triggerSnareOrTimpaniAccent(
    ctx: AudioContext,
    startAt: number,
    bassMidi: number,
    kind: 'orch' | 'elec',
    peak: number,
  ) {
    if (!this.synthInputBus || !this.noiseBuffer) return;

    if (kind === 'orch') {
      this.triggerTimpaniHit(ctx, startAt, bassMidi, peak, false);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(kind === 'elec' ? 3200 : 1800, startAt);
    filter.Q.value = kind === 'elec' ? 1.4 : 0.9;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(peak * 0.65, startAt + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + (kind === 'elec' ? 0.055 : 0.09));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.synthInputBus);
    if (kind === 'orch' && this.reverbSendGain) {
      gain.connect(this.reverbSendGain);
    }
    noise.start(startAt);
  }

  private triggerChordFoundation(
    ctx: AudioContext,
    startAt: number,
    chord: TransposedChord,
    cutoffHz: number,
    mood: MoodConfig,
    tempoScale: number,
  ) {
    this.triggerVoiceAt(ctx, startAt, chord.bass, {
      oscType: 'sine',
      subType: 'sine',
      velocity: 0.24,
      cutoffHz: Math.min(900, cutoffHz * 0.6),
      attackSec: 0.022,
      releaseSec: mood.baseReleaseSec * tempoScale * 1.2,
      detuneCents: 0,
      sendToFx: false,
    });

    const tones = chord.chord.slice(0, 4);
    tones.forEach((midi, index) => {
      this.triggerVoiceAt(ctx, startAt + index * 0.014, midi, {
        oscType: mood.oscType,
        subType: 'sine',
        velocity: 0.11,
        cutoffHz: Math.round(cutoffHz * 0.9),
        attackSec: 0.018,
        releaseSec: mood.baseReleaseSec * tempoScale * 1.08,
        detuneCents: (index - 1.5) * 3.5,
        sendToFx: true,
      });
    });
  }

  private triggerSoftChordStab(
    ctx: AudioContext,
    startAt: number,
    chord: TransposedChord,
    cutoffHz: number,
    mood: MoodConfig,
    tempoScale: number,
  ) {
    chord.chord.slice(1, 4).forEach((midi, idx) => {
      this.triggerVoiceAt(ctx, startAt + idx * 0.009, midi, {
        oscType: mood.oscType,
        subType: 'sine',
        velocity: 0.085,
        cutoffHz: Math.round(cutoffHz * 0.85),
        attackSec: 0.011,
        releaseSec: Math.max(0.22, 0.4 * tempoScale),
        detuneCents: idx * 2,
        sendToFx: true,
      });
    });
  }

  private triggerVoiceAt(
    ctx: AudioContext,
    startAt: number,
    midi: number,
    options: {
      oscType: OscillatorType;
      subType: OscillatorType;
      velocity: number;
      cutoffHz: number;
      attackSec: number;
      releaseSec: number;
      detuneCents: number;
      sendToFx: boolean;
    },
  ) {
    if (!this.synthInputBus) return;
    const safeStart = Math.max(ctx.currentTime + 0.002, startAt);
    const freq = midiToFreq(midi);
    const mood = MOODS[this.moodId];

    const oscMain = ctx.createOscillator();
    oscMain.type = options.oscType;
    oscMain.frequency.setValueAtTime(freq, safeStart);
    oscMain.detune.setValueAtTime(options.detuneCents, safeStart);

    const oscHarmonic = ctx.createOscillator();
    oscHarmonic.type = options.subType;
    oscHarmonic.frequency.setValueAtTime(
      mood.style === 'bright' && midi < 78
        ? freq * 2
        : mood.style === 'orchestral' && midi > 58
          ? freq * 0.5
          : freq,
      safeStart,
    );
    oscHarmonic.detune.setValueAtTime(-options.detuneCents, safeStart);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.value =
      mood.style === 'bright'
        ? 0.22
        : mood.style === 'orchestral'
          ? 0.36
          : mood.style === 'electronic'
            ? 0.34
            : 0.42;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    const peakCutoff = Math.min(5400, Math.max(480, options.cutoffHz * 1.45));
    filter.frequency.setValueAtTime(peakCutoff, safeStart);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(360, options.cutoffHz * 0.5),
      safeStart + Math.max(0.16, options.releaseSec * 0.85),
    );
    filter.Q.value =
      mood.style === 'electronic'
        ? 2.4
        : mood.style === 'groove'
          ? 1.8
          : mood.style === 'orchestral'
            ? 1.1
            : 0.7;

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, safeStart);
    amp.gain.exponentialRampToValueAtTime(Math.max(0.001, options.velocity), safeStart + options.attackSec);
    amp.gain.exponentialRampToValueAtTime(0.0001, safeStart + options.attackSec + options.releaseSec);

    oscMain.connect(filter);
    oscHarmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(amp);

    amp.connect(this.synthInputBus);
    if (options.sendToFx) {
      if (this.delayNode) amp.connect(this.delayNode);
      if (this.reverbSendGain) amp.connect(this.reverbSendGain);
    }

    const stopAt = safeStart + options.attackSec + options.releaseSec + 0.05;
    oscMain.start(safeStart);
    oscHarmonic.start(safeStart);
    oscMain.stop(stopAt);
    oscHarmonic.stop(stopAt);
  }

  private clearHoldTimers() {
    if (this.holdTimerId !== null) {
      window.clearTimeout(this.holdTimerId);
      this.holdTimerId = null;
    }
    if (this.holdArpSchedulerId !== null) {
      window.clearInterval(this.holdArpSchedulerId);
      this.holdArpSchedulerId = null;
    }
  }

  private stopSustained(releaseSec = 0.4) {
    if (this.sustainedVoice) {
      this.sustainedVoice.stop(releaseSec);
      this.sustainedVoice = null;
    }
  }

  dispose() {
    this.isPressed = false;
    this.metronomeEnabled = false;
    this.drumsEnabled = false;
    this.stopMetronomeScheduler();
    this.stopDrumScheduler();
    this.clearHoldTimers();
    this.clearAllUiTimers();
    this.stopSustained(0.08);
    if (this.ctx && this.ctx.state !== 'closed') {
      void this.ctx.close().catch(() => {});
    }
    this.ctx = null;
  }
}
