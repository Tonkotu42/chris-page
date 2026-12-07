import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Drum, Magnet, Minus, Plus, RotateCcw, SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import {
  DEFAULT_BPM,
  KEY_NAMES,
  MAX_BPM,
  MIN_BPM,
  MOODS,
  OneButtonSynthEngine,
  getScaleLabel,
  getTransposedChords,
  type ArticulationStyle,
  type BeatPlacement,
  type GestureMode,
  type MagnetMode,
  type MoodId,
  type PlayFeedbackEvent,
  type PocketFeel,
  type RhythmSubdivision,
  type SwingFeelLabel,
} from '../lib/oneButtonSynth';

const MOOD_LIST: MoodId[] = ['calm', 'bright', 'groove', 'battle-orch', 'battle-elec'];

interface RipplePulse {
  id: number;
  kind: 'press' | 'arp';
}

const GESTURE_LABELS: Record<GestureMode, string> = {
  idle: '待機中',
  tap: 'シングル',
  flow: 'フレーズ',
  rapid: '連打スパーク',
  hold: 'ホールド・アルペジオ',
};

const SWING_LABELS_JA: Record<SwingFeelLabel, string> = {
  Straight: 'ストレート',
  'Light Swing': 'ライトスイング',
  Swing: 'スイング',
  'Heavy Swing': 'ディープスイング',
};

const SUBDIVISION_LABELS: Record<RhythmSubdivision, string> = {
  '1/2': '2分',
  '1/4': '4分',
  '1/8': '8分',
  '1/8T': '8分3連',
  '1/16': '16分',
  '1/16T': '16分3連',
};

const PLACEMENT_LABELS: Record<BeatPlacement, string> = {
  downbeat: '1拍目',
  onbeat: '表拍',
  offbeat: '裏拍',
  syncopated: 'シンコペ',
};

const POCKET_LABELS: Record<PocketFeel, string> = {
  pushed: '前ノリ',
  tight: 'ジャスト',
  laidback: '後ノリ',
};

const ARTICULATION_LABELS: Record<ArticulationStyle, string> = {
  staccato: 'スタッカート',
  normal: '標準',
  legato: 'レガート',
};

export default function OneButtonPlayPage() {
  const synthRef = useRef<OneButtonSynthEngine | null>(null);
  if (!synthRef.current) {
    synthRef.current = new OneButtonSynthEngine();
  }

  const [moodId, setMoodId] = useState<MoodId>('calm');
  const [keyIndex, setKeyIndex] = useState<number>(MOODS.calm.nativeKeyIndex);
  const [bpm, setBpm] = useState<number>(DEFAULT_BPM);
  const [metronomeOn, setMetronomeOn] = useState<boolean>(false);
  const [drumsOn, setDrumsOn] = useState<boolean>(false);
  const [metronomeBeat, setMetronomeBeat] = useState<number | null>(null);
  const [magnetMode, setMagnetMode] = useState<MagnetMode>('1/8');
  const clockRunning = metronomeOn || drumsOn;
  const [volume, setVolume] = useState(70);
  const [muted, setMuted] = useState(false);
  const [mixerOpen, setMixerOpen] = useState(true);
  const [synthLevel, setSynthLevel] = useState(80);
  const [drumLevel, setDrumLevel] = useState(95);
  const [metronomeLevel, setMetronomeLevel] = useState(70);
  const [sidechainAmount, setSidechainAmount] = useState(65);
  const [isPressed, setIsPressed] = useState(false);
  const [hasPlayedOnce, setHasPlayedOnce] = useState(false);
  const [ripples, setRipples] = useState<RipplePulse[]>([]);

  const transposedChords = useMemo(() => getTransposedChords(moodId, keyIndex), [moodId, keyIndex]);
  const scaleLabel = useMemo(() => getScaleLabel(moodId, keyIndex), [moodId, keyIndex]);

  const [feedback, setFeedback] = useState<PlayFeedbackEvent>({
    chordName: transposedChords[0].name,
    chordIndex: 0,
    noteName: '—',
    midi: 60,
    gesture: 'idle',
    energy: 0,
    filterCutoffHz: MOODS.calm.baseCutoffHz,
    swingRatio: 0.5,
    swingLabel: 'Straight',
    subdivision: '1/4',
    placement: 'downbeat',
    syncopationScore: 0,
    pocketFeel: 'tight',
    pocketOffsetMs: 0,
    articulation: 'normal',
    gridStep16: 0,
    magnetSnapped: false,
    pulseKind: 'release',
  });

  const liveRingRef = useRef<HTMLDivElement | null>(null);
  const duckMeterRef = useRef<HTMLDivElement | null>(null);
  const activePointerIdRef = useRef<number | null>(null);
  const spaceDownRef = useRef(false);
  const rippleCounterRef = useRef(0);

  const currentMood = MOODS[moodId];
  const swingPercent = Math.round(feedback.swingRatio * 100);

  useEffect(() => {
    document.title = 'ワンボタン演奏 | One-Button Play';
    const synth = synthRef.current;
    if (!synth) return;

    synth.setFeedbackListener((event) => {
      setFeedback(event);
      if (event.pulseKind === 'press' || event.pulseKind === 'arp') {
        const id = ++rippleCounterRef.current;
        const kind = event.pulseKind;
        setRipples((prev) => [...prev.slice(-4), { id, kind }]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((item) => item.id !== id));
        }, 720);
      }
    });

    synth.setMetronomeBeatListener((beat) => {
      setMetronomeBeat(beat);
    });

    return () => {
      synth.setFeedbackListener(null);
      synth.setMetronomeBeatListener(null);
      synth.dispose();
    };
  }, []);

  // Subtle compositor-only live audio level ring & sidechain GR meter
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const tick = () => {
      const synth = synthRef.current;
      if (!prefersReducedMotion && liveRingRef.current) {
        const level = synth?.getLiveLevel() ?? 0;
        const scale = 1 + level * 0.16;
        const opacity = Math.min(0.42, 0.08 + level * 0.55);
        liveRingRef.current.style.transform = `scale(${scale.toFixed(3)})`;
        liveRingRef.current.style.opacity = opacity.toFixed(3);
      }
      if (duckMeterRef.current) {
        const duck = synth?.getSidechainDuckLevel() ?? 0;
        duckMeterRef.current.style.transform = `scaleX(${duck.toFixed(3)})`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMoodChange = (nextMood: MoodId) => {
    setMoodId(nextMood);
    synthRef.current?.setMood(nextMood);
    const nextChords = getTransposedChords(nextMood, keyIndex);
    setFeedback((prev) => ({
      ...prev,
      chordName: nextChords[0].name,
      chordIndex: 0,
      noteName: '—',
      gesture: 'idle',
      energy: 0,
      filterCutoffHz: MOODS[nextMood].baseCutoffHz,
      pulseKind: 'release',
    }));
  };

  const handleKeyChange = (nextKeyIndex: number) => {
    setKeyIndex(nextKeyIndex);
    synthRef.current?.setKeyIndex(nextKeyIndex);
    const nextChords = getTransposedChords(moodId, nextKeyIndex);
    setFeedback((prev) => ({
      ...prev,
      chordName: nextChords[prev.chordIndex % nextChords.length].name,
    }));
  };

  const handleBpmChange = (nextBpm: number) => {
    const clamped = Math.max(MIN_BPM, Math.min(MAX_BPM, Math.round(nextBpm)));
    setBpm(clamped);
    synthRef.current?.setBpm(clamped);
  };

  const toggleMetronome = () => {
    setMetronomeOn((prev) => {
      const next = !prev;
      synthRef.current?.setMetronomeEnabled(next);
      if (!next && !drumsOn) {
        setMetronomeBeat(null);
      }
      return next;
    });
  };

  const toggleDrums = () => {
    setDrumsOn((prev) => {
      const next = !prev;
      synthRef.current?.setDrumsEnabled(next);
      if (!next && !metronomeOn) {
        setMetronomeBeat(null);
      }
      return next;
    });
  };

  const cycleMagnetMode = () => {
    const order: MagnetMode[] = ['1/8', '1/16', 'off'];
    setMagnetMode((prev) => {
      const next = order[(order.indexOf(prev) + 1) % order.length];
      synthRef.current?.setMagnetMode(next);
      return next;
    });
  };

  const handleResetSwing = () => {
    synthRef.current?.resetSwing();
    setFeedback((prev) => ({
      ...prev,
      swingRatio: 0.5,
      swingLabel: 'Straight',
      syncopationScore: 0,
      pocketFeel: 'tight',
      pocketOffsetMs: 0,
    }));
  };

  const handleVolumeChange = (nextVolume: number) => {
    setVolume(nextVolume);
    if (muted && nextVolume > 0) {
      setMuted(false);
      synthRef.current?.setMuted(false);
    }
    synthRef.current?.setVolume(nextVolume / 100);
  };

  const handleSynthLevelChange = (next: number) => {
    setSynthLevel(next);
    synthRef.current?.setSynthLevel(next / 100);
  };

  const handleDrumLevelChange = (next: number) => {
    setDrumLevel(next);
    synthRef.current?.setDrumLevel(next / 100);
  };

  const handleMetronomeLevelChange = (next: number) => {
    setMetronomeLevel(next);
    synthRef.current?.setMetronomeLevel(next / 100);
  };

  const handleSidechainAmountChange = (next: number) => {
    setSidechainAmount(next);
    synthRef.current?.setSidechainAmount(next / 100);
  };

  const toggleMute = () => {
    setMuted((prev) => {
      const next = !prev;
      synthRef.current?.setMuted(next);
      return next;
    });
  };

  const triggerPressDown = () => {
    setHasPlayedOnce(true);
    setIsPressed(true);
    synthRef.current?.pressDown();
  };

  const triggerPressUp = () => {
    setIsPressed(false);
    synthRef.current?.pressUp();
  };

  // Global Space key listener + window blur safety release
  useEffect(() => {
    const isTextInputControl = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      if (target instanceof HTMLInputElement && target.type === 'range') return false;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'Space') return;
      if (isTextInputControl(event.target)) return;
      event.preventDefault();
      if (event.repeat || spaceDownRef.current) return;
      spaceDownRef.current = true;
      triggerPressDown();
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.code !== 'Space') return;
      if (!spaceDownRef.current) return;
      event.preventDefault();
      spaceDownRef.current = false;
      if (activePointerIdRef.current === null) {
        triggerPressUp();
      }
    };

    const handleWindowBlur = () => {
      if (spaceDownRef.current || activePointerIdRef.current !== null) {
        spaceDownRef.current = false;
        activePointerIdRef.current = null;
        triggerPressUp();
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp, { passive: false });
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, []);

  const handleButtonPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Pointer capture may be unavailable in synthetic environments
    }
    activePointerIdRef.current = event.pointerId;
    triggerPressDown();
  };

  const handleButtonPointerEnd = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (activePointerIdRef.current !== event.pointerId) return;
    activePointerIdRef.current = null;
    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
    } catch {
      // Ignore release errors
    }
    if (!spaceDownRef.current) {
      triggerPressUp();
    }
  };

  return (
    <div className="one-button-page flex min-h-dvh flex-col bg-[#f6f5f2] text-[#17191d] selection:bg-[#17191d]/10">
      {/* Top Control Bar: Minimal, high-contrast, calm */}
      <header className="w-full border-b border-[#e4e2dc] bg-[#f6f5f2]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-5 py-3.5 sm:flex-nowrap sm:px-8">
          {/* Back Link + Title + Active Scale */}
          <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
            <Link
              to="/"
              aria-label="CHRISトップページへ戻る"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#dfddd6] bg-white px-2.5 py-1 text-xs font-medium text-[#4a4e57] transition-colors hover:bg-[#ebe9e3] hover:text-[#14161a]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>CHRIS</span>
            </Link>
            <div className="flex items-baseline gap-2">
              <h1 className="text-base font-semibold tracking-tight text-[#14161a]">
                ワンボタン演奏
              </h1>
              <span className="font-mono text-xs text-[#6a6d75]">
                {scaleLabel}
              </span>
            </div>
          </div>

          {/* Mood / Scale Segmented Selector */}
          <div
            role="radiogroup"
            aria-label="ムードを選択"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl border border-[#dfddd6] bg-[#ebe9e3] p-1"
          >
            {MOOD_LIST.map((id) => {
              const item = MOODS[id];
              const active = id === moodId;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={(e) => {
                    handleMoodChange(id);
                    e.currentTarget.blur();
                  }}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a] ${
                    active
                      ? 'bg-white text-[#14161a] shadow-sm'
                      : 'text-[#5a5e66] hover:text-[#14161a]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Safe Volume & Mute Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                toggleMute();
                e.currentTarget.blur();
              }}
              aria-pressed={muted}
              aria-label={muted ? 'ミュートを解除' : 'ミュートにする'}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a] ${
                muted
                  ? 'border-[#14161a] bg-[#14161a] text-white'
                  : 'border-[#d9d7d0] bg-white text-[#14161a] hover:bg-[#efede8]'
              }`}
            >
              {muted ? (
                <VolumeX className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{muted ? 'ミュート中' : '音量'}</span>
            </button>

            <label className="flex items-center gap-2">
              <span className="sr-only">マスター音量</span>
              <input
                type="range"
                min={0}
                max={100}
                value={muted ? 0 : volume}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                className="h-1.5 w-24 cursor-pointer accent-[#14161a] sm:w-28"
              />
              <span className="w-9 text-right font-mono text-xs tabular-nums text-[#4a4e57]">
                {muted ? '0%' : `${volume}%`}
              </span>
            </label>
          </div>
        </div>

        {/* Secondary Musical Controls Strip: Key, BPM, Auto-Detected Swing */}
        <div className="border-t border-[#e8e6e0] bg-[#f1efe9]/80">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-5 py-2.5 sm:px-8">
            {/* Key Selector */}
            <div className="flex items-center gap-2.5 shrink-0">
              <label htmlFor="one-button-key" className="text-xs font-medium text-[#5a5e66]">
                キー
              </label>
              <select
                id="one-button-key"
                value={keyIndex}
                onChange={(e) => {
                  handleKeyChange(Number(e.target.value));
                  e.currentTarget.blur();
                }}
                aria-label="演奏キーを選択"
                className="min-h-[34px] rounded-lg border border-[#d9d7d0] bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#14161a] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a]"
              >
                {KEY_NAMES.map((name, idx) => (
                  <option key={name} value={idx}>
                    {name} {currentMood.modeName}
                  </option>
                ))}
              </select>
            </div>

            {/* BPM Control */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-medium text-[#5a5e66]">BPM</span>
              <button
                type="button"
                onClick={(e) => {
                  handleBpmChange(bpm - 4);
                  e.currentTarget.blur();
                }}
                aria-label="BPMを下げる"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d9d7d0] bg-white text-[#14161a] hover:bg-[#ebe9e3] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <input
                type="range"
                min={MIN_BPM}
                max={MAX_BPM}
                value={bpm}
                onChange={(e) => handleBpmChange(Number(e.target.value))}
                aria-label="BPMスライダー"
                className="h-1.5 w-24 cursor-pointer accent-[#14161a] sm:w-28"
              />
              <button
                type="button"
                onClick={(e) => {
                  handleBpmChange(bpm + 4);
                  e.currentTarget.blur();
                }}
                aria-label="BPMを上げる"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d9d7d0] bg-white text-[#14161a] hover:bg-[#ebe9e3] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="w-9 text-right font-mono text-xs font-semibold tabular-nums text-[#14161a]">
                {bpm}
              </span>
            </div>

            {/* Drums + Metronome + 4-Beat Indicator + Magnet */}
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  toggleDrums();
                  e.currentTarget.blur();
                }}
                aria-pressed={drumsOn}
                aria-label={drumsOn ? 'ドラムをオフにする' : 'ドラムをオンにする'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a] ${
                  drumsOn
                    ? 'border-[#14161a] bg-[#14161a] text-white'
                    : 'border-[#d9d7d0] bg-white text-[#14161a] hover:bg-[#ebe9e3]'
                }`}
              >
                <Drum className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>ドラム</span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  toggleMetronome();
                  e.currentTarget.blur();
                }}
                aria-pressed={metronomeOn}
                aria-label={metronomeOn ? 'メトロノームをオフにする' : 'メトロノームをオンにする'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a] ${
                  metronomeOn
                    ? 'border-[#14161a] bg-[#14161a] text-white'
                    : 'border-[#d9d7d0] bg-white text-[#14161a] hover:bg-[#ebe9e3]'
                }`}
              >
                <svg
                  className="h-3.5 w-3.5 shrink-0"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 13.5h6L9.8 2.5H6.2L5 13.5Z" />
                  <path d="M8 10.5 11.5 4.5" />
                </svg>
                <span>メトロノーム</span>
              </button>

              <div
                className="flex items-center gap-1.5 px-1"
                aria-label="拍インジケーター"
              >
                {[0, 1, 2, 3].map((beat) => {
                  const active = clockRunning && metronomeBeat === beat;
                  return (
                    <span
                      key={beat}
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full transition-transform duration-100"
                      style={{
                        backgroundColor: active
                          ? beat === 0
                            ? currentMood.accentHex
                            : '#14161a'
                          : '#d5d2c9',
                        transform: active ? 'scale(1.3)' : 'scale(1)',
                      }}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={(e) => {
                  cycleMagnetMode();
                  e.currentTarget.blur();
                }}
                aria-label={`リズム同期マグネット設定（現在: ${magnetMode === 'off' ? 'OFF' : magnetMode}）`}
                title="タップが少しずれてもドラム・メトロノームの拍・グリッドにフレーズ再生を吸着させます（クリックで 1/8 → 1/16 → OFF 切替）"
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a] ${
                  magnetMode !== 'off' && clockRunning
                    ? 'border-[#14161a] bg-[#14161a] text-white'
                    : magnetMode !== 'off'
                      ? 'border-[#cfcdc4] bg-white text-[#14161a] hover:bg-[#ebe9e3]'
                      : 'border-[#dfddd6] bg-[#ebe9e3] text-[#6d717a] hover:text-[#14161a]'
                }`}
              >
                <Magnet className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>マグネット</span>
                <span className="font-mono text-[11px] uppercase opacity-90">
                  {magnetMode === 'off' ? 'OFF' : magnetMode}
                </span>
              </button>

              <button
                type="button"
                onClick={(e) => {
                  setMixerOpen((prev) => !prev);
                  e.currentTarget.blur();
                }}
                aria-expanded={mixerOpen}
                aria-label={mixerOpen ? 'ミキサーを閉じる' : 'ミキサーを開く'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a] ${
                  mixerOpen
                    ? 'border-[#14161a] bg-[#14161a] text-white'
                    : 'border-[#d9d7d0] bg-white text-[#14161a] hover:bg-[#ebe9e3]'
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>ミキサー</span>
              </button>
            </div>

            {/* Live Tap-Detected Swing Feel Meter */}
            <div className="flex items-center gap-2.5 shrink-0" aria-live="polite">
              <span className="text-xs font-medium text-[#5a5e66]">スイング検知</span>
              <div
                aria-hidden="true"
                className="flex h-2 w-16 overflow-hidden rounded-full bg-[#dedcd5]"
                title={`タップ間隔比率 ${swingPercent}:${100 - swingPercent}`}
              >
                <div
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${swingPercent}%`,
                    backgroundColor: currentMood.accentHex,
                  }}
                />
                <div className="h-full w-px bg-[#f1efe9]" />
              </div>
              <span className="font-mono text-xs font-semibold tabular-nums text-[#14161a]">
                {swingPercent}%
              </span>
              <span className="text-xs text-[#5d616a]">
                {SWING_LABELS_JA[feedback.swingLabel]}
              </span>
              {swingPercent > 51 && (
                <button
                  type="button"
                  onClick={(e) => {
                    handleResetSwing();
                    e.currentTarget.blur();
                  }}
                  aria-label="スイング感をストレートにリセット"
                  title="ストレートに戻す"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#d9d7d0] bg-white text-[#5a5e66] hover:text-[#14161a] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14161a]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Studio Mixer & Sidechain Ducking Strip */}
        {mixerOpen && (
          <div className="border-t border-[#e8e6e0] bg-[#f8f7f4]" aria-label="ミキサーコントロール">
            <div className="mx-auto grid max-w-5xl grid-cols-2 gap-x-6 gap-y-2.5 px-5 py-2.5 sm:grid-cols-4 sm:px-8">
              {/* Synth Bus Level */}
              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#4a4e57]">シンセ</span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[#14161a]">
                    {synthLevel}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={synthLevel}
                  onChange={(e) => handleSynthLevelChange(Number(e.target.value))}
                  aria-label="シンセ音量"
                  className="h-1.5 w-full cursor-pointer accent-[#14161a]"
                />
              </label>

              {/* Drum Bus Level */}
              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#4a4e57]">ドラム</span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[#14161a]">
                    {drumLevel}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={drumLevel}
                  onChange={(e) => handleDrumLevelChange(Number(e.target.value))}
                  aria-label="ドラム音量"
                  className="h-1.5 w-full cursor-pointer accent-[#14161a]"
                />
              </label>

              {/* Metronome Click Level */}
              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#4a4e57]">クリック</span>
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-[#14161a]">
                    {metronomeLevel}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={metronomeLevel}
                  onChange={(e) => handleMetronomeLevelChange(Number(e.target.value))}
                  aria-label="メトロノームクリック音量"
                  className="h-1.5 w-full cursor-pointer accent-[#14161a]"
                />
              </label>

              {/* Sidechain Ducking Depth + Live GR Indicator */}
              <label className="flex flex-col gap-1">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#4a4e57]">サイドチェーン</span>
                  <div className="flex items-center gap-1.5">
                    <div
                      aria-hidden="true"
                      title="ダッキング量（GR）"
                      className="h-1.5 w-10 overflow-hidden rounded-full bg-[#e3e1da]"
                    >
                      <div
                        ref={duckMeterRef}
                        className="h-full w-full origin-right will-change-transform"
                        style={{
                          backgroundColor: currentMood.accentHex,
                          transform: 'scaleX(0)',
                        }}
                      />
                    </div>
                    <span className="w-8 text-right font-mono text-[11px] font-semibold tabular-nums text-[#14161a]">
                      {sidechainAmount}%
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={sidechainAmount}
                  onChange={(e) => handleSidechainAmountChange(Number(e.target.value))}
                  aria-label="サイドチェーンダッキングの強さ"
                  className="h-1.5 w-full cursor-pointer accent-[#14161a]"
                />
              </label>
            </div>
          </div>
        )}
      </header>

      {/* Main Focal Stage: One unmistakable tactile play button */}
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 py-8">
        {/* Quiet Mood Subtitle */}
        <p className="text-center text-sm text-[#575b63]">
          {currentMood.japaneseLabel} <span aria-hidden="true">·</span> {currentMood.description}
        </p>

        {/* Central Tactile Instrument Button */}
        <div className="relative my-9 flex items-center justify-center sm:my-11">
          {/* Expanding note pulse ripples */}
          {ripples.map((ripple) => (
            <span
              key={ripple.id}
              aria-hidden="true"
              className={`pointer-events-none absolute h-60 w-60 rounded-full border-2 sm:h-68 sm:w-68 ${
                ripple.kind === 'arp' ? 'one-button-ripple-arp' : 'one-button-ripple-press'
              }`}
              style={{ borderColor: currentMood.accentHex }}
            />
          ))}

          {/* Live audio reactivity halo */}
          <div
            ref={liveRingRef}
            aria-hidden="true"
            className="pointer-events-none absolute h-64 w-64 rounded-full transition-colors duration-300 sm:h-72 sm:w-72"
            style={{
              backgroundColor: currentMood.accentHex,
              opacity: 0.08,
            }}
          />

          {/* Outer recessed hardware bezel */}
          <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#dcdad2] bg-[#eceae4] p-3.5 shadow-[inset_0_2px_6px_rgba(0,0,0,0.06)] sm:h-72 sm:w-72">
            <button
              type="button"
              onPointerDown={handleButtonPointerDown}
              onPointerUp={handleButtonPointerEnd}
              onPointerCancel={handleButtonPointerEnd}
              onLostPointerCapture={handleButtonPointerEnd}
              aria-pressed={isPressed}
              aria-label="演奏ボタン。クリック、タップ、またはスペースキーで演奏します。"
              className="relative flex h-full w-full touch-none select-none flex-col items-center justify-center rounded-full border transition-all duration-100 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#14161a]"
              style={{
                backgroundColor: isPressed ? currentMood.accentHex : '#ffffff',
                borderColor: isPressed ? currentMood.accentHex : '#d4d2c9',
                color: isPressed ? '#ffffff' : '#14161a',
                transform: isPressed ? 'scale(0.965) translateY(2px)' : 'scale(1)',
                boxShadow: isPressed
                  ? 'inset 0 3px 10px rgba(0, 0, 0, 0.22)'
                  : '0 14px 30px rgba(20, 22, 26, 0.10), 0 2px 6px rgba(20, 22, 26, 0.06)',
              }}
            >
              <span
                className="font-mono text-xs tracking-[0.16em] uppercase transition-colors"
                style={{ color: isPressed ? 'rgba(255,255,255,0.82)' : '#6b6f78' }}
              >
                {isPressed ? GESTURE_LABELS[feedback.gesture] : 'SPACE / PRESS'}
              </span>

              <span className="mt-2 text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                {hasPlayedOnce ? feedback.chordName : 'PLAY'}
              </span>

              <span
                className="mt-2 font-mono text-xs tabular-nums transition-colors"
                style={{ color: isPressed ? 'rgba(255,255,255,0.9)' : '#5f636c' }}
              >
                {hasPlayedOnce ? `Note ${feedback.noteName}` : '押して音を鳴らす'}
              </span>
            </button>
          </div>
        </div>

        {/* 4-Step Transposed Chord Progression Indicator */}
        <section
          aria-label="現在のコード進行"
          className="w-full max-w-md border-t border-[#e3e1da] pt-6"
        >
          <div className="grid grid-cols-4 gap-2 text-center">
            {transposedChords.map((chord, idx) => {
              const isActive = hasPlayedOnce && feedback.chordIndex === idx;
              return (
                <div
                  key={`${idx}-${chord.name}`}
                  className="rounded-lg border px-2 py-2.5 transition-colors duration-150"
                  style={{
                    borderColor: isActive ? currentMood.accentHex : '#e3e1da',
                    backgroundColor: isActive ? '#ffffff' : 'transparent',
                  }}
                >
                  <p className="font-mono text-[11px] tabular-nums text-[#7b7f88]">
                    0{idx + 1}
                  </p>
                  <p
                    className="mt-0.5 font-mono text-sm font-semibold tabular-nums"
                    style={{ color: isActive ? currentMood.accentHex : '#3a3e46' }}
                  >
                    {chord.name}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 16-Step Bar Micro-Grid (shows exact beat & subdivision placement) */}
          <div className="mt-4" aria-label="16分グリッド打点表示">
            <div className="grid grid-cols-16 gap-1">
              {Array.from({ length: 16 }, (_, step) => {
                const isBeatStart = step % 4 === 0;
                const isMetronomeStep = clockRunning && metronomeBeat !== null && step === metronomeBeat * 4;
                const isHitStep = hasPlayedOnce && feedback.gridStep16 === step;
                return (
                  <div
                    key={step}
                    className="h-2 rounded-[2px] transition-colors duration-100"
                    style={{
                      backgroundColor: isHitStep
                        ? currentMood.accentHex
                        : isMetronomeStep
                          ? '#14161a'
                          : isBeatStart
                            ? '#d0cdc4'
                            : '#e5e3dc',
                    }}
                  />
                );
              })}
            </div>
          </div>

          {/* Quiet Fine Rhythm & Response Readout */}
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#eae8e1] pt-3.5 text-xs text-[#5d616a] sm:grid-cols-4">
            <div>
              <span className="text-[11px] text-[#7c8089]">音価</span>
              <p className="mt-0.5 font-mono font-medium tabular-nums text-[#17191d]">
                {feedback.subdivision}{' '}
                <span className="font-sans text-[11px] font-normal text-[#5d616a]">
                  ({SUBDIVISION_LABELS[feedback.subdivision]})
                </span>
              </p>
            </div>
            <div>
              <span className="text-[11px] text-[#7c8089]">拍位置</span>
              <p className="mt-0.5 font-medium text-[#17191d]">
                {PLACEMENT_LABELS[feedback.placement]}
                {feedback.syncopationScore >= 0.3 ? (
                  <span className="ml-1 font-mono text-[11px] font-normal tabular-nums text-[#5d616a]">
                    {Math.round(feedback.syncopationScore * 100)}%
                  </span>
                ) : null}
              </p>
            </div>
            <div>
              <span className="text-[11px] text-[#7c8089]">ノリ / タッチ</span>
              <p className="mt-0.5 font-medium text-[#17191d]">
                {POCKET_LABELS[feedback.pocketFeel]} · {ARTICULATION_LABELS[feedback.articulation]}
              </p>
            </div>
            <div>
              <span className="text-[11px] text-[#7c8089]">フィルター</span>
              <p className="mt-0.5 font-mono font-medium tabular-nums text-[#17191d]">
                {feedback.filterCutoffHz.toLocaleString()} Hz
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer Instruction */}
      <footer className="border-t border-[#e4e2dc] px-6 py-4 text-center text-xs text-[#656972]">
        ドラムON時はキック・スネアに合わせてシンセと残響を自動でサイドチェーンダッキングし、ミキサーで各バランスを調整できます
      </footer>
    </div>
  );
}
