import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  CloudLightning,
  CloudRain,
  CloudSun,
  Eye,
  Footprints,
  GraduationCap,
  HelpCircle,
  KeyRound,
  Lock,
  Map,
  Moon,
  Music2,
  ShieldCheck,
  Sliders,
  Snowflake,
  Sparkles,
  Sun,
  UserCircle2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ROLES } from '../../data/domainOne';
import { getActiveChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

export function DomainTopBar() {
  const [mixerOpen, setMixerOpen] = useState(false);
  const mixerWrapRef = useRef<HTMLDivElement | null>(null);

  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const maxUnlockedFloor = useWatchtowerStore((s) => s.maxUnlockedFloor);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);
  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const weather = useWatchtowerStore((s) => s.weather);
  const audioEnabled = useWatchtowerStore((s) => s.audioEnabled);
  const musicVolume = useWatchtowerStore((s) => s.musicVolume);
  const sfxVolume = useWatchtowerStore((s) => s.sfxVolume);
  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const coachOpen = useWatchtowerStore((s) => s.coachOpen);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);

  const setRoleSwitchOpen = useWatchtowerStore((s) => s.setRoleSwitchOpen);
  const setDifficultyMode = useWatchtowerStore((s) => s.setDifficultyMode);
  const enterFloor = useWatchtowerStore((s) => s.enterFloor);
  const setElevatorModalOpen = useWatchtowerStore((s) => s.setElevatorModalOpen);
  const toggleAtmosphere = useWatchtowerStore((s) => s.toggleAtmosphere);
  const cycleWeather = useWatchtowerStore((s) => s.cycleWeather);
  const toggleAudio = useWatchtowerStore((s) => s.toggleAudio);
  const setMusicVolume = useWatchtowerStore((s) => s.setMusicVolume);
  const setSfxVolume = useWatchtowerStore((s) => s.setSfxVolume);
  const setCameraMode = useWatchtowerStore((s) => s.setCameraMode);
  const setActiveBook = useWatchtowerStore((s) => s.setActiveBook);
  const toggleCoach = useWatchtowerStore((s) => s.toggleCoach);
  const setMapOpen = useWatchtowerStore((s) => s.setMapOpen);
  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);
  const walkToElevator = useWatchtowerStore((s) => s.walkToElevator);

  useEffect(() => {
    if (!mixerOpen) return;
    const onDocDown = (e: MouseEvent) => {
      if (mixerWrapRef.current && !mixerWrapRef.current.contains(e.target as Node)) {
        setMixerOpen(false);
      }
    };
    window.addEventListener('mousedown', onDocDown);
    return () => window.removeEventListener('mousedown', onDocDown);
  }, [mixerOpen]);

  if (!hasStarted) return null;

  // MixAmp balance value (-100 = 100% Music / 0% SFX, 0 = Balanced, +100 = 0% Music / 100% SFX)
  const totalVol = musicVolume + sfxVolume;
  const balanceVal = totalVol > 0.01 ? Math.round(((sfxVolume - musicVolume) / Math.max(musicVolume, sfxVolume, 0.01)) * 100) : 0;

  const applyMixBalance = (val: number) => {
    // val in [-100, +100]: smoothly crossfades Music <-> SFX just like a hardware MixAmp dial!
    const clamped = Math.max(-100, Math.min(100, val));
    if (clamped <= 0) {
      setMusicVolume(1.0);
      setSfxVolume(Number(((100 + clamped) / 100).toFixed(2)));
    } else {
      setMusicVolume(Number(((100 - clamped) / 100).toFixed(2)));
      setSfxVolume(1.0);
    }
  };

  const role = ROLES[userRole];
  const isFloor89 = activeDomain === 2;
  const isFloor90 = activeDomain === 3;
  const isFloor91 = activeDomain === 4;
  const chapters = getActiveChapters(activeDomain, difficultyMode, userRole);
  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';
  const solvedCount = Object.keys(solvedChapters).length;

  const stepLabels = isFloor91
    ? ['Monitor', 'Incident', 'Audit', 'Change', 'Sunset']
    : isFloor90
    ? ['Blueprint', 'Fairness', 'Red-Team', 'XAI', 'Deploy']
    : isFloor89
    ? ['Consent', 'HIPAA/PII', 'Lineage', 'Global', 'Art. 10']
    : ['Charter', 'Shadow AI', 'EU Risk', 'Vendor', 'Gate'];

  return (
    <header
      data-hud="true"
      className="pointer-events-none fixed top-3 left-3 right-3 z-40 flex flex-nowrap items-center justify-between gap-2"
    >
      {/* Left: Active Floor Brand + Clearance Keys + Active Role */}
      <div className={`pointer-events-auto flex shrink-0 items-center gap-2.5 rounded-2xl px-3 py-1.5 ${glass}`}>
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-md ${
            isFloor91
              ? 'bg-gradient-to-br from-indigo-600 to-violet-500'
              : isFloor90
              ? 'bg-gradient-to-br from-amber-600 to-orange-500'
              : isFloor89
              ? 'bg-gradient-to-br from-teal-600 to-emerald-500'
              : 'bg-gradient-to-br from-blue-600 to-cyan-500'
          }`}
        >
          <ShieldCheck className="h-4.5 w-4.5" />
        </div>
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-extrabold tracking-wider uppercase whitespace-nowrap">
              {isFloor91
                ? 'Floor 91 · Domain IV'
                : isFloor90
                ? 'Floor 90 · Domain III'
                : isFloor89
                ? 'Floor 89 · Domain II'
                : 'Floor 88 · Domain I'}
            </span>
            <button
              onClick={() => setElevatorModalOpen(true)}
              title="Open Executive Elevator & Clearance Keys"
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-extrabold transition ${
                domainComplete
                  ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                  : 'bg-amber-500/15 text-amber-700 dark:text-amber-300'
              }`}
            >
              <KeyRound className="h-2.5 w-2.5" />
              {solvedCount}/5 Keys
            </button>
          </div>
          <button
            onClick={() => setRoleSwitchOpen(true)}
            title="Switch Role (Restart Current Floor or Full Domain I Reset)"
            className="flex items-center gap-1 text-[10.5px] font-semibold opacity-80 hover:opacity-100 transition"
          >
            <UserCircle2 className="h-3 w-3 text-blue-500" />
            <span>{role.shortTitle}</span>
            <span className="rounded bg-blue-500/12 px-1.5 py-0.2 text-[9.5px] font-bold text-blue-600 dark:text-sky-400">
              Switch Role
            </span>
          </button>
        </div>
      </div>

      {/* Center: Strictly Sequential 5-Step Progress Stepper + Locked Floor 89 Pill */}
      <div className={`pointer-events-auto hidden lg:flex shrink-0 items-center gap-0.5 rounded-2xl p-1 ${glass}`}>
        {chapters.map((ch, idx) => {
          const solved = Boolean(solvedChapters[ch.id]);
          const locked = !zaneBriefed || idx > highestUnlockedIndex;
          const current = zaneBriefed && idx === currentChapterIndex && !domainComplete;

          return (
            <button
              key={ch.id}
              onClick={() => !locked && walkToChapter(idx)}
              disabled={locked}
              title={
                !zaneBriefed
                  ? 'Talk to Zane first to receive your floor briefing'
                  : locked
                  ? `Solve Step ${highestUnlockedIndex + 1} first to unlock`
                  : ch.title
              }
              className={`flex items-center gap-1 rounded-xl px-2 py-1 text-[10.5px] font-bold whitespace-nowrap transition ${
                solved
                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                  : current
                  ? 'bg-blue-600 text-white shadow-sm'
                  : locked
                  ? 'opacity-40 cursor-not-allowed'
                  : 'opacity-75 hover:opacity-100'
              }`}
            >
              {solved ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
              ) : locked ? (
                <Lock className="h-3 w-3" />
              ) : (
                <span className="font-mono text-[10px]">{ch.stepNumber}</span>
              )}
              <span>{stepLabels[idx] ?? `Step ${ch.stepNumber}`}</span>
            </button>
          );
        })}

        <div className="mx-0.5 h-4 w-px bg-current opacity-15" />

        {/* Compact 4-Floor Elevator Selector (88 · 89 · 90 · 91) — strictly gated by scenario completion! */}
        <div className="flex items-center gap-0.5">
          {([1, 2, 3, 4] as const).map((dom) => {
            const flNum = 87 + dom;
            const active = activeDomain === dom;
            const floorLocked = dom > maxUnlockedFloor;
            return (
              <button
                key={dom}
                disabled={floorLocked}
                onClick={() =>
                  floorLocked
                    ? undefined
                    : active
                    ? (walkToElevator(), setElevatorModalOpen(true))
                    : enterFloor(dom, 'elevator')
                }
                title={
                  floorLocked
                    ? `Locked — Complete all 5 scenarios on Floor ${flNum - 1} to unlock Floor ${flNum}`
                    : active
                    ? `Currently on Floor ${flNum} — click to open Lift Panel`
                    : `Ride Glass Elevator to Floor ${flNum} (Domain ${dom === 1 ? 'I' : dom === 2 ? 'II' : dom === 3 ? 'III' : 'IV · Starlight Dome'})`
                }
                className={`flex items-center gap-0.5 rounded-lg px-1.5 py-1 font-mono text-[10px] font-extrabold transition ${
                  active
                    ? dom === 4
                      ? 'bg-indigo-600 text-white shadow-sm'
                      : dom === 3
                      ? 'bg-amber-600 text-white shadow-sm'
                      : dom === 2
                      ? 'bg-teal-600 text-white shadow-sm'
                      : 'bg-blue-600 text-white shadow-sm'
                    : floorLocked
                    ? 'opacity-35 cursor-not-allowed'
                    : 'opacity-75 hover:opacity-100 hover:bg-current/10'
                }`}
              >
                {floorLocked && <Lock className="h-2.5 w-2.5" />}
                <span>{flNum}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Walk/Overview, Floor Map, Story/Exam, Law Books, Coach, Weather, Day/Night & Audio */}
      <div className={`pointer-events-auto flex shrink-0 items-center gap-1 rounded-2xl px-1.5 py-1 ${glass}`}>
        <button
          onClick={() => setCameraMode(cameraMode === 'walk' ? 'overview' : 'walk')}
          title={
            cameraMode === 'walk'
              ? `Switch to Floor ${87 + activeDomain} Dollhouse Overview`
              : 'Return to First-Person Walk'
          }
          className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-bold transition ${
            cameraMode === 'walk'
              ? 'bg-emerald-600 text-white shadow-sm'
              : isStudio
              ? 'bg-slate-900/8 text-slate-700 hover:bg-slate-900/15'
              : 'bg-white/10 text-slate-200 hover:bg-white/20'
          }`}
        >
          {cameraMode === 'walk' ? <Footprints className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
          <span>{cameraMode === 'walk' ? 'Walk' : 'Overview'}</span>
        </button>

        <button
          onClick={() => setMapOpen(true)}
          title={`Open Floor ${87 + activeDomain} Architectural Layout Map`}
          className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-semibold transition ${
            isStudio ? 'hover:bg-slate-900/8' : 'hover:bg-white/10'
          }`}
        >
          <Map className="h-3.5 w-3.5 text-cyan-500" />
          <span className="hidden 2xl:inline">Map</span>
        </button>

        <button
          onClick={() => setDifficultyMode(difficultyMode === 'story' ? 'exam' : 'story')}
          title={
            difficultyMode === 'exam'
              ? 'AIGP Exam Mode Active (4-option real exam rigor) — click to switch to Story Mode'
              : 'Story Mode Active — click to switch to rigorous IAPP AIGP Exam Mode'
          }
          className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-extrabold transition ${
            difficultyMode === 'exam'
              ? 'bg-purple-600 text-white shadow-sm'
              : isStudio
              ? 'bg-purple-600/12 text-purple-700 hover:bg-purple-600/20'
              : 'bg-purple-500/20 text-purple-200 hover:bg-purple-500/30'
          }`}
        >
          <GraduationCap className="h-3.5 w-3.5" />
          <span>{difficultyMode === 'exam' ? 'Exam' : 'Story'}</span>
        </button>

        <button
          onClick={() => setActiveBook('eu-ai-act')}
          title="Open Physical Law Books"
          className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-semibold transition ${
            isStudio
              ? 'bg-amber-500/15 text-amber-800 hover:bg-amber-500/25'
              : 'bg-amber-500/20 text-amber-200 hover:bg-amber-500/30'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>Laws</span>
        </button>

        <button
          onClick={toggleCoach}
          title="Toggle AIGP Coach & Hints"
          className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-bold transition ${
            coachOpen
              ? 'bg-blue-600 text-white'
              : isStudio
              ? 'bg-blue-600/12 text-blue-700 hover:bg-blue-600/20'
              : 'bg-sky-500/20 text-sky-300 hover:bg-sky-500/30'
          }`}
        >
          <HelpCircle className="h-3.5 w-3.5" />
          <span>Coach</span>
        </button>

        <div className="mx-0.5 h-5 w-px bg-current opacity-15" />

        <button
          onClick={cycleWeather}
          title={`Weather: ${weather.toUpperCase()} (click to cycle Clear · Rain · Storm · Snow)`}
          className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-bold transition ${
            weather === 'clear'
              ? isStudio
                ? 'hover:bg-slate-900/8 text-amber-600'
                : 'hover:bg-white/10 text-amber-300'
              : weather === 'storm'
              ? 'bg-indigo-600/20 text-indigo-500 dark:text-indigo-300'
              : weather === 'snow'
              ? 'bg-sky-500/20 text-sky-600 dark:text-sky-200'
              : 'bg-blue-500/20 text-blue-600 dark:text-sky-300'
          }`}
        >
          {weather === 'clear' ? (
            <CloudSun className="h-3.5 w-3.5" />
          ) : weather === 'rain' ? (
            <CloudRain className="h-3.5 w-3.5" />
          ) : weather === 'storm' ? (
            <CloudLightning className="h-3.5 w-3.5" />
          ) : (
            <Snowflake className="h-3.5 w-3.5" />
          )}
          <span className="hidden 2xl:inline capitalize">{weather}</span>
        </button>

        <button
          onClick={toggleAtmosphere}
          title={isStudio ? 'Switch to Arctic Night & Aurora Borealis' : 'Switch to Daylight Nordic Fjord'}
          className={`flex h-8 w-8 items-center justify-center rounded-xl transition ${
            isStudio ? 'hover:bg-slate-900/8' : 'hover:bg-white/10'
          }`}
        >
          {isStudio ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4 text-amber-300" />}
        </button>

        {/* Studio Mix Amp Popover Trigger & Dropdown */}
        <div ref={mixerWrapRef} className="relative">
          <button
            onClick={() => setMixerOpen((v) => !v)}
            title="Open Audio Mix Amp (Music & Sounds Volume)"
            className={`flex items-center gap-1 rounded-xl px-2 py-1.5 text-[11px] font-bold transition ${
              mixerOpen
                ? 'bg-blue-600 text-white shadow-sm'
                : !audioEnabled || (musicVolume === 0 && sfxVolume === 0)
                ? 'opacity-50 hover:opacity-80'
                : isStudio
                ? 'hover:bg-slate-900/8'
                : 'hover:bg-white/10'
            }`}
          >
            {audioEnabled && (musicVolume > 0 || sfxVolume > 0) ? (
              <Volume2 className="h-4 w-4 text-blue-500" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
            <Sliders className="h-3 w-3 opacity-70" />
          </button>

          {mixerOpen && (
            <div
              className={`absolute right-0 top-11 z-50 w-72 rounded-2xl border border-current/15 p-4 shadow-2xl ${glass}`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-current/10 pb-2.5">
                <div className="flex items-center gap-1.5">
                  <Sliders className="h-3.5 w-3.5 text-blue-500" />
                  <span className="text-xs font-extrabold tracking-wide uppercase">Audio Mix Amp</span>
                </div>
                <button
                  onClick={toggleAudio}
                  className={`rounded-lg px-2 py-0.5 text-[10px] font-bold transition ${
                    audioEnabled
                      ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25'
                      : 'bg-red-500/15 text-red-600 dark:text-red-400 hover:bg-red-500/25'
                  }`}
                >
                  {audioEnabled ? 'Audio On' : 'Muted'}
                </button>
              </div>

              {/* Hardware-Style MixAmp Balance Crossfader (Music <-> SFX) */}
              <div className="mt-3 rounded-xl border border-current/10 bg-current/5 p-2.5">
                <div className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                  <span className="flex items-center gap-1 text-blue-600 dark:text-sky-400">
                    <Music2 className="h-3 w-3" /> Music
                  </span>
                  <span className="font-mono text-[9.5px] opacity-65">Mix Balance</span>
                  <span className="flex items-center gap-1 text-teal-600 dark:text-teal-300">
                    Sounds <Sparkles className="h-3 w-3" />
                  </span>
                </div>
                <input
                  type="range"
                  min={-100}
                  max={100}
                  step={5}
                  value={balanceVal}
                  onChange={(e) => applyMixBalance(Number(e.target.value))}
                  aria-label="Music to Sounds Mix Balance"
                  className="mt-2 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gradient-to-r from-blue-500 via-slate-400 to-teal-500 accent-blue-600"
                />
              </div>

              {/* Independent Channel Faders */}
              <div className="mt-3.5 space-y-3">
                {/* Music Fader */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <button
                      onClick={() => setMusicVolume(musicVolume > 0 ? 0 : 0.75)}
                      className="flex items-center gap-1.5 hover:text-blue-500 transition"
                      title="Click to mute/unmute piano music"
                    >
                      <Music2 className={`h-3.5 w-3.5 ${musicVolume > 0 && audioEnabled ? 'text-blue-500' : 'opacity-40'}`} />
                      <span>Piano Music</span>
                    </button>
                    <span className="font-mono text-[10.5px] opacity-75">
                      {audioEnabled ? Math.round(musicVolume * 100) : 0}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={audioEnabled ? Math.round(musicVolume * 100) : 0}
                    onChange={(e) => setMusicVolume(Number(e.target.value) / 100)}
                    aria-label="Piano Music Volume"
                    className="mt-1 h-1.5 w-full cursor-pointer accent-blue-600"
                  />
                </div>

                {/* Other Sounds (SFX & Weather Ambience) Fader */}
                <div>
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <button
                      onClick={() => setSfxVolume(sfxVolume > 0 ? 0 : 0.85)}
                      className="flex items-center gap-1.5 hover:text-teal-500 transition"
                      title="Click to mute/unmute footsteps, chimes, weather & pets"
                    >
                      <Volume2 className={`h-3.5 w-3.5 ${sfxVolume > 0 && audioEnabled ? 'text-teal-500' : 'opacity-40'}`} />
                      <span>Sounds &amp; Ambience</span>
                    </button>
                    <span className="font-mono text-[10.5px] opacity-75">
                      {audioEnabled ? Math.round(sfxVolume * 100) : 0}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={audioEnabled ? Math.round(sfxVolume * 100) : 0}
                    onChange={(e) => setSfxVolume(Number(e.target.value) / 100)}
                    aria-label="Sounds and Ambience Volume"
                    className="mt-1 h-1.5 w-full cursor-pointer accent-teal-600"
                  />
                  <div className="mt-0.5 text-[9.5px] opacity-60">
                    Footsteps, weather, Miles, owl, chimes &amp; elevator
                  </div>
                </div>
              </div>

              {/* Quick Mix Presets */}
              <div className="mt-3.5 grid grid-cols-3 gap-1.5 border-t border-current/10 pt-2.5 text-[10px] font-bold">
                <button
                  onClick={() => {
                    setMusicVolume(1.0);
                    setSfxVolume(0.3);
                  }}
                  className="rounded-lg bg-current/8 py-1.5 hover:bg-blue-500/20 hover:text-blue-600 dark:hover:text-sky-300 transition"
                >
                  Music Focus
                </button>
                <button
                  onClick={() => {
                    setMusicVolume(0.75);
                    setSfxVolume(0.85);
                  }}
                  className="rounded-lg bg-current/8 py-1.5 hover:bg-current/15 transition"
                >
                  Balanced
                </button>
                <button
                  onClick={() => {
                    setMusicVolume(0.25);
                    setSfxVolume(1.0);
                  }}
                  className="rounded-lg bg-current/8 py-1.5 hover:bg-teal-500/20 hover:text-teal-600 dark:hover:text-teal-300 transition"
                >
                  SFX Focus
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
