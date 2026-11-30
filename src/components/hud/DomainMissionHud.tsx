import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpCircle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Download,
  Footprints,
  GraduationCap,
  KeyRound,
  Lightbulb,
  Lock,
  MessageSquareQuote,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react';
import { ROLES } from '../../data/domainOne';
import { getActiveChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

export function DomainMissionHud() {
  const [trackerCollapsed, setTrackerCollapsed] = useState(false);
  const [examHintRevealed, setExamHintRevealed] = useState(false);
  const [shuffleSeed] = useState(() => Math.floor(Math.random() * 10000));

  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const zaneIntroOpen = useWatchtowerStore((s) => s.zaneIntroOpen);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const maxUnlockedFloor = useWatchtowerStore((s) => s.maxUnlockedFloor);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const floorProgress = useWatchtowerStore((s) => s.floorProgress);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const attemptsCount = useWatchtowerStore((s) => s.attemptsCount);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const domainScore = useWatchtowerStore((s) => s.domainScore);
  const activeMissionModal = useWatchtowerStore((s) => s.activeMissionModal);
  const lastFeedback = useWatchtowerStore((s) => s.lastFeedback);
  const coachOpen = useWatchtowerStore((s) => s.coachOpen);
  const elevatorModalOpen = useWatchtowerStore((s) => s.elevatorModalOpen);
  const elevatorRide = useWatchtowerStore((s) => s.elevatorRide);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);

  const setDifficultyMode = useWatchtowerStore((s) => s.setDifficultyMode);
  const enterFloor = useWatchtowerStore((s) => s.enterFloor);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const walkToZane = useWatchtowerStore((s) => s.walkToZane);
  const setActiveMissionModal = useWatchtowerStore((s) => s.setActiveMissionModal);
  const submitChapterChoice = useWatchtowerStore((s) => s.submitChapterChoice);
  const dismissFeedback = useWatchtowerStore((s) => s.dismissFeedback);
  const retryCurrentChapter = useWatchtowerStore((s) => s.retryCurrentChapter);
  const toggleCoach = useWatchtowerStore((s) => s.toggleCoach);
  const walkToCurrentObjective = useWatchtowerStore((s) => s.walkToCurrentObjective);
  const walkToElevator = useWatchtowerStore((s) => s.walkToElevator);
  const setActiveBook = useWatchtowerStore((s) => s.setActiveBook);
  const setElevatorModalOpen = useWatchtowerStore((s) => s.setElevatorModalOpen);
  const restartCurrentFloor = useWatchtowerStore((s) => s.restartCurrentFloor);
  const openWelcome = useWatchtowerStore((s) => s.openWelcome);

  const chapters = getActiveChapters(activeDomain, difficultyMode, userRole);
  const chapter = chapters[currentChapterIndex] ?? chapters[0];

  /**
   * Moves the correct answer unpredictably across every slot (A / B / C / D) on every case & floor
   * so learners can never memorize "option 1 is always right" — while keeping clean A/B/C/D order!
   */
  const shuffledChoices = useMemo(() => {
    const list = chapter.choices;
    if (list.length <= 1) return list;

    const optimal = list.find((c) => c.isOptimal);
    const distractors = list.filter((c) => !c.isOptimal);
    if (!optimal) return list;

    let h = shuffleSeed + activeDomain * 97 + chapter.stepNumber * 31 + (difficultyMode === 'exam' ? 53 : 11);
    for (let i = 0; i < userRole.length; i++) h = (h * 33 + userRole.charCodeAt(i)) % 99991;
    const nextRand = () => {
      h = (h * 16807) % 2147483647;
      return (h - 1) / 2147483646;
    };

    const shuffledDist = [...distractors];
    for (let i = shuffledDist.length - 1; i > 0; i--) {
      const j = Math.floor(nextRand() * (i + 1));
      [shuffledDist[i], shuffledDist[j]] = [shuffledDist[j], shuffledDist[i]];
    }

    const pattern3 = [1, 2, 0, 2, 1];
    const pattern4 = [2, 0, 3, 1, 2];
    const pat = list.length === 4 ? pattern4 : pattern3;
    const baseSlot = pat[(chapter.stepNumber - 1) % pat.length];
    const targetSlot = (baseSlot + (shuffleSeed % list.length) + activeDomain) % list.length;

    const result = [...shuffledDist];
    result.splice(targetSlot, 0, optimal);
    return result;
  }, [chapter, shuffleSeed, activeDomain, difficultyMode, userRole]);

  if (!hasStarted || zaneIntroOpen) return null;

  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';
  const role = ROLES[userRole];
  const isFloor89 = activeDomain === 2;
  const isFloor90 = activeDomain === 3;
  const isFloor91 = activeDomain === 4;
  const floorLabel = isFloor91 ? 'Floor 91' : isFloor90 ? 'Floor 90' : isFloor89 ? 'Floor 89' : 'Floor 88';
  const domainRoman = isFloor91 ? 'Domain IV' : isFloor90 ? 'Domain III' : isFloor89 ? 'Domain II' : 'Domain I';
  const nextFloorLabel = isFloor91 ? 'Starlight Summit' : isFloor90 ? 'Floor 91' : isFloor89 ? 'Floor 90' : 'Floor 89';
  const solvedCount = Object.keys(solvedChapters).length;
  const isExam = difficultyMode === 'exam';
  const accuracyPct = attemptsCount > 0 ? Math.min(100, Math.round((solvedCount / attemptsCount) * 100)) : 100;

  /** Generates & downloads a clean executive Markdown Audit Report for the active floor */
  const downloadAuditReport = () => {
    const modeLabel = isExam ? 'AIGP Exam Mode (4-Option Exam Rigor)' : 'Hands-On Story Mode';
    const lines = [
      `# Watchtower AI — ${floorLabel} (${domainRoman}) Governance Decision Audit Report`,
      '',
      `- **Candidate / Role:** ${role.title}`,
      `- **Simulation Mode:** ${modeLabel}`,
      `- **Completion Score:** ${domainScore}/100 (5/5 Clearance Keys Unlocked)`,
      `- **Decision Accuracy:** ${accuracyPct}% (${solvedCount} solved in ${attemptsCount} attempts)`,
      `- **Generated:** ${new Date().toLocaleString()}`,
      '',
      `## Verified AIGP ${domainRoman} Competencies`,
      '',
      ...chapters.map((ch) => {
        const rec = solvedChapters[ch.id];
        return [
          `### Step ${ch.stepNumber}: ${ch.title}`,
          `- **AIGP Topic:** ${ch.aigpTopic}`,
          `- **Frameworks Cited:** ${ch.frameworkBadge}`,
          `- **Selected Decision:** ${rec?.choiceLabel ?? 'Completed'}`,
          `- **Key AIGP Takeaway:** ${rec?.aigpTakeaway ?? ch.coachHint}`,
          '',
        ].join('\n');
      }),
      '---',
      'Generated by Watchtower AI · Interactive 3D AI Governance Command Center & AIGP Training Simulation',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Watchtower-AI-${isFloor91 ? 'Domain-4' : isFloor90 ? 'Domain-3' : isFloor89 ? 'Domain-2' : 'Domain-1'}-Audit-Report-${difficultyMode}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  /** Generates & downloads a complete Master 4-Domain AIGP Portfolio Audit Dossier across Floors 88–91 */
  const downloadMasterDossier = () => {
    const modeLabel = isExam ? 'AIGP Exam Mode (4-Option Exam Rigor)' : 'Hands-On Story Mode';
    const domainMeta = [
      { dom: 1 as const, fl: 'Floor 88', title: 'Domain I — Foundations & Governance Frameworks' },
      { dom: 2 as const, fl: 'Floor 89', title: 'Domain II — AI Data Governance & Privacy' },
      { dom: 3 as const, fl: 'Floor 90', title: 'Domain III — Trustworthy AI Development & Testing' },
      { dom: 4 as const, fl: 'Floor 91', title: 'Domain IV — AI Operations, Incidents & Lifecycle' },
    ];
    let totalKeys = 0;
    const sections = domainMeta.map(({ dom, fl, title }) => {
      const snap = dom === activeDomain ? { solvedChapters, domainScore } : floorProgress[dom];
      const chs = getActiveChapters(dom, difficultyMode, userRole);
      const keys = Object.keys(snap.solvedChapters).length;
      totalKeys += keys;
      return [
        `## ${fl} · ${title} (${keys}/5 Keys · Score ${snap.domainScore}/100)`,
        '',
        ...chs.map((ch) => {
          const rec = snap.solvedChapters[ch.id];
          return `- **Step ${ch.stepNumber} — ${ch.title}** (${ch.frameworkBadge}): ${
            rec ? `✓ Verified — ${rec.aigpTakeaway}` : 'Pending'
          }`;
        }),
        '',
      ].join('\n');
    });

    const lines = [
      '# Watchtower AI — Master 4-Domain AIGP Governance Portfolio Dossier',
      '',
      `- **Candidate / Role:** ${role.title}`,
      `- **Simulation Mode:** ${modeLabel}`,
      `- **Overall Progress:** ${totalKeys}/20 Clearance Keys Across All 4 Official IAPP AIGP Domains`,
      `- **Generated:** ${new Date().toLocaleString()}`,
      '',
      ...sections,
      '---',
      'Generated by Watchtower AI · 4-Floor Interactive 3D Nordic Fjord AI Governance Command Center',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Watchtower-AI-Master-4-Domain-AIGP-Dossier-${difficultyMode}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* 1. COMPACT TOP-LEFT GUIDED OBJECTIVE TRACKER */}
      <aside data-hud="true" className="pointer-events-none fixed left-3 top-[68px] z-20 w-[315px] max-w-[92vw]">
        {trackerCollapsed ? (
          <button
            onClick={() => setTrackerCollapsed(false)}
            className={`pointer-events-auto flex items-center gap-2 rounded-2xl px-3.5 py-2 text-xs font-bold shadow-lg ${glass}`}
          >
            <Compass className="h-4 w-4 text-blue-500" />
            <span>
              {floorLabel} Objective ({solvedCount}/5 Keys)
            </span>
            <ChevronDown className="h-3.5 w-3.5 opacity-60" />
          </button>
        ) : (
          <div className={`pointer-events-auto rounded-2xl p-3.5 shadow-xl ${glass}`}>
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[9.5px] font-extrabold text-white ${
                      !zaneBriefed
                        ? 'bg-emerald-600'
                        : domainComplete
                        ? 'bg-emerald-600'
                        : isFloor91
                        ? 'bg-indigo-600'
                        : isFloor90
                        ? 'bg-amber-600'
                        : isFloor89
                        ? 'bg-teal-600'
                        : 'bg-blue-600'
                    }`}
                  >
                    {!zaneBriefed
                      ? 'FIRST STEP · TALK TO ZANE'
                      : domainComplete
                      ? '5/5 KEYS UNLOCKED'
                      : `STEP ${chapter.stepNumber} OF 5`}
                  </span>
                  <span className="font-mono text-[10px] font-semibold opacity-65">
                    {!zaneBriefed
                      ? 'Welcome Atrium'
                      : domainComplete
                      ? 'South Atrium Elevator'
                      : chapter.zoneName}
                  </span>
                </div>
                <h2 className="mt-1 text-sm font-extrabold leading-snug">
                  {!zaneBriefed
                    ? `Talk to Zane for Your ${floorLabel} Briefing`
                    : domainComplete
                    ? `${nextFloorLabel} Unlocked!`
                    : chapter.title}
                </h2>
              </div>
              <button
                onClick={() => setTrackerCollapsed(true)}
                className="rounded-lg p-1 opacity-55 hover:opacity-100 transition"
                title="Minimize objective card"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
            </div>

            {!zaneBriefed ? (
              <div className="mt-2 space-y-2.5">
                <p className="text-[11.5px] leading-relaxed opacity-85">
                  Before unlocking <strong>{floorLabel} ({domainRoman})</strong> Case 1, talk to <strong>Zane</strong> in
                  the atrium so he can brief you on what’s happening through your <strong>{role.shortTitle}</strong> lens.
                </p>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={walkToZane}
                    className="flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white dark:bg-sky-600 hover:opacity-90 transition"
                  >
                    <Footprints className="h-3.5 w-3.5" />
                    <span>Walk to Zane</span>
                  </button>
                  <button
                    onClick={() => setZaneIntroOpen(true)}
                    className="flex items-center justify-center gap-1 rounded-xl bg-emerald-600 px-2.5 py-1.5 text-[11px] font-extrabold text-white hover:bg-emerald-700 transition"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Talk to Zane</span>
                  </button>
                </div>
              </div>
            ) : !domainComplete ? (
              <>
                {/* Story vs. AIGP Exam Mode Quick Switcher */}
                <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-current/8 p-0.5 text-[10px] font-extrabold">
                  <button
                    onClick={() => {
                      setExamHintRevealed(false);
                      setDifficultyMode('story');
                    }}
                    className={`rounded-lg py-1 transition ${
                      !isExam ? 'bg-blue-600 text-white shadow-sm' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    Story Mode
                  </button>
                  <button
                    onClick={() => {
                      setExamHintRevealed(false);
                      setDifficultyMode('exam');
                    }}
                    className={`flex items-center justify-center gap-1 rounded-lg py-1 transition ${
                      isExam ? 'bg-purple-600 text-white shadow-sm' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    <GraduationCap className="h-3 w-3" />
                    <span>AIGP Exam Mode</span>
                  </button>
                </div>

                <p className="mt-1.5 text-[11px] leading-relaxed opacity-85">
                  {chapter.whatToLookForIn3D}
                </p>

                {/* Role-Specific Lens Callout */}
                <div className="mt-2 rounded-xl border border-blue-500/20 bg-blue-500/8 px-2.5 py-1.5 text-[10.5px] leading-snug">
                  <span className="font-extrabold text-blue-600 dark:text-sky-400">{role.shortTitle} Lens: </span>
                  {chapter.roleLens[userRole]}
                </div>

                {/* Action buttons */}
                <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                  <button
                    onClick={walkToCurrentObjective}
                    className="flex items-center justify-center gap-1 rounded-xl bg-slate-900 px-2.5 py-1.5 text-[11px] font-bold text-white dark:bg-sky-600 hover:opacity-90 transition"
                  >
                    <Footprints className="h-3.5 w-3.5" />
                    <span>Walk Me There</span>
                  </button>
                  <button
                    onClick={() => setActiveMissionModal(true)}
                    className="flex items-center justify-center gap-1 rounded-xl bg-blue-600 px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-blue-700 transition"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Solve Case {chapter.stepNumber}</span>
                  </button>
                </div>

                <div className="mt-1.5 flex items-center justify-between gap-1.5">
                  <button
                    onClick={toggleCoach}
                    className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-current/6 py-1 text-[10.5px] font-bold hover:bg-current/12 transition"
                  >
                    <Lightbulb className="h-3 w-3 text-amber-500" />
                    <span>{coachOpen ? 'Hide Hint' : 'Need a Hint?'}</span>
                  </button>
                  <button
                    onClick={() => setActiveBook(chapter.recommendedBook)}
                    className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-amber-500/15 py-1 text-[10.5px] font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 transition"
                  >
                    <BookOpen className="h-3 w-3" />
                    <span>Read Law Book</span>
                  </button>
                </div>
              </>
            ) : (
              <div className="mt-2 space-y-2">
                <p className="text-xs leading-relaxed opacity-85">
                  All <strong>5 {domainRoman} Clearance Keys</strong> are lit!{' '}
                  {isFloor91
                    ? 'You conquered all 4 Watchtower AI Domains under the Starlight Glass Dome — download your Audit Report or tour any floor!'
                    : isFloor90
                    ? 'Ride the panoramic lift or climb the connected stairs up to Floor 91 (Starlight Observatory Penthouse)!'
                    : isFloor89
                    ? 'Ride the panoramic lift or walk up the connected stairs to Floor 90 (Domain III AI Safety Foundry)!'
                    : 'Ride the panoramic lift or walk up the connected stairs to Floor 89 (Domain II Data & Privacy Studio)!'}
                </p>
                {!isFloor91 ? (
                  <button
                    onClick={() => enterFloor((activeDomain + 1) as 2 | 3 | 4, 'elevator')}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2 text-xs font-extrabold text-white shadow-md hover:bg-emerald-700 transition"
                  >
                    <ArrowUpCircle className="h-4 w-4" />
                    <span>
                      {isFloor90
                        ? 'Ride Elevator Up to Floor 91 (Starlight Dome)'
                        : isFloor89
                        ? 'Ride Elevator Up to Floor 90 (Domain III)'
                        : 'Ride Elevator Up to Floor 89 (Domain II)'}
                    </span>
                  </button>
                ) : (
                  <button
                    onClick={() => setElevatorModalOpen(true)}
                    className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2 text-xs font-extrabold text-white shadow-md hover:bg-indigo-700 transition"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Tour Any Floor (88 · 89 · 90 · 91)</span>
                  </button>
                )}
                <button
                  onClick={downloadAuditReport}
                  className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-1.5 text-[11px] font-extrabold text-white shadow-sm hover:bg-blue-700 transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download {domainRoman} Audit Report</span>
                </button>
                <div className="flex gap-1.5">
                  <button
                    onClick={openWelcome}
                    className="flex-1 rounded-xl bg-current/8 py-1.5 text-[11px] font-bold hover:bg-current/15 transition"
                  >
                    Try Another Role
                  </button>
                  <button
                    onClick={restartCurrentFloor}
                    className="flex items-center justify-center gap-1 rounded-xl bg-current/8 px-3 py-1.5 text-[11px] font-bold hover:bg-current/15 transition"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Replay</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </aside>

      {/* 2. FLOATING AIGP COACH HINT CARD */}
      {coachOpen && !domainComplete && (
        <aside data-hud="true" className="pointer-events-none fixed right-3 top-[68px] z-20 w-[300px] max-w-[92vw]">
          <div className={`pointer-events-auto rounded-2xl border-l-4 border-l-amber-500 p-3.5 shadow-xl ${glass}`}>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-amber-600 dark:text-amber-400">
                <Lightbulb className="h-4 w-4" />
                <span>AIGP {domainRoman} Coach</span>
              </div>
              <button onClick={toggleCoach} className="rounded p-0.5 opacity-60 hover:opacity-100">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1 font-mono text-[10px] font-bold opacity-65">{chapter.frameworkBadge}</div>
            <p className="mt-1.5 text-xs leading-relaxed">{chapter.coachHint}</p>
            <button
              onClick={() => setActiveBook(chapter.recommendedBook)}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-amber-500/15 py-1.5 text-[11px] font-bold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25 transition"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Open Reference Law Book</span>
            </button>
          </div>
        </aside>
      )}

      {/* 3. FUN, INTERACTIVE HANDS-ON CHAPTER DECISION MODAL */}
      {activeMissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
          <div className={`flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl shadow-2xl ${glass}`}>
            <div className="flex items-start justify-between gap-3 border-b border-current/10 px-6 py-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-blue-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white">
                    {chapter.episodeTag}
                  </span>
                  <span className="rounded-lg bg-current/8 px-2 py-0.5 font-mono text-[10px] font-bold">
                    {chapter.frameworkBadge}
                  </span>
                </div>
                <h2 className="mt-1.5 text-lg font-extrabold tracking-tight">{chapter.title}</h2>
                <p className="text-xs font-semibold opacity-65">{chapter.aigpTopic}</p>
              </div>
              <button
                onClick={() => setActiveMissionModal(false)}
                className="rounded-xl p-1.5 opacity-60 hover:opacity-100 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="wt-scroll flex-1 space-y-3 overflow-y-auto px-6 py-4">
              {/* Live Colleague Workplace Quote */}
              <div className="rounded-2xl border border-rose-500/25 bg-rose-500/8 p-3.5">
                <div className="flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  <span>{chapter.colleagueQuote.speaker}</span>
                </div>
                <p className="mt-1 text-xs font-semibold italic leading-relaxed">
                  {chapter.colleagueQuote.quote}
                </p>
              </div>

              <div className="rounded-2xl border border-current/10 bg-current/5 p-3 text-xs leading-relaxed">
                <span className="font-extrabold">What’s Happening: </span>
                {chapter.situationBrief}
              </div>

              <div className="rounded-2xl border border-blue-500/25 bg-blue-500/10 p-3 text-xs leading-relaxed">
                <span className="font-extrabold text-blue-600 dark:text-sky-400">
                  Your Role ({role.shortTitle}):{' '}
                </span>
                {chapter.roleLens[userRole]}
              </div>

              {/* Coach Hint & Law Book Link (Hidden behind click-to-reveal in AIGP Exam Mode so it truly tests you!) */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-amber-500/25 bg-amber-500/8 px-3 py-2 text-[11px]">
                {!isExam || examHintRevealed ? (
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>{chapter.coachHint}</span>
                  </div>
                ) : (
                  <button
                    onClick={() => setExamHintRevealed(true)}
                    className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-300 hover:underline"
                  >
                    <Lightbulb className="h-4 w-4 shrink-0 text-amber-500" />
                    <span>Exam Mode: Hint Hidden — Click to Reveal Study Clue</span>
                  </button>
                )}
                <button
                  onClick={() => setActiveBook(chapter.recommendedBook)}
                  className="shrink-0 rounded-lg bg-amber-600 px-2.5 py-1 text-[10.5px] font-bold text-white hover:bg-amber-700 transition"
                >
                  Read Law Book
                </button>
              </div>

              {/* Interactive Governance Choices (3 in Story Mode, 4 plausible IAPP options in Exam Mode!) */}
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-65">
                  {isExam
                    ? `Select the Most Compliant AIGP Exam Answer (Key ${chapter.stepNumber}/5)`
                    : `Pick Your Move to Earn Clearance Key ${chapter.stepNumber}/5`}
                </div>
                {shuffledChoices.map((choice, idx) => {
                  const letter = String.fromCharCode(65 + idx); // Clean A, B, C, D badge matching shuffled slot!
                  const cleanLabel = choice.label.replace(/^[A-D]\.\s+/, '');
                  return (
                    <button
                      key={choice.id}
                      onClick={() => {
                        setExamHintRevealed(false);
                        submitChapterChoice(chapter.id, choice.id);
                      }}
                      className={`group flex w-full flex-col rounded-2xl border p-3.5 text-left transition hover:border-blue-500 hover:bg-blue-500/10 active:scale-[0.99] ${
                        isStudio ? 'border-slate-200 bg-white/85' : 'border-slate-700 bg-slate-900/65'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2.5 text-xs sm:text-sm font-extrabold">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-600/15 font-mono text-[10.5px] font-black text-blue-600 dark:text-sky-400">
                            {letter}
                          </span>
                          <span>{cleanLabel}</span>
                        </div>
                        <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 opacity-45 group-hover:translate-x-0.5 group-hover:text-blue-500 group-hover:opacity-100 transition" />
                      </div>
                      <p className="mt-1 pl-7.5 text-xs opacity-75">{choice.summary}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. INSTANT FEEDBACK MODAL (Retry if wrong, Unlock Next Step if optimal!) */}
      {lastFeedback && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs">
          <div className={`w-full max-w-xl rounded-3xl p-6 shadow-2xl ${glass}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md ${
                    lastFeedback.isOptimal ? 'bg-emerald-500' : 'bg-rose-500'
                  }`}
                >
                  {lastFeedback.isOptimal ? (
                    <CheckCircle2 className="h-6 w-6" />
                  ) : (
                    <AlertTriangle className="h-6 w-6" />
                  )}
                </div>
                <div>
                  <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-wider opacity-65">
                    {lastFeedback.isOptimal
                      ? `Key ${lastFeedback.stepNumber}/5 Unlocked · +${lastFeedback.scoreDelta} pts`
                      : `Step ${lastFeedback.stepNumber} Not Yet Solved — Try Again!`}
                  </div>
                  <h2 className="text-lg font-extrabold">{lastFeedback.feedbackTitle}</h2>
                </div>
              </div>
              <button onClick={dismissFeedback} className="rounded-xl p-1.5 opacity-60 hover:opacity-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed">{lastFeedback.feedbackBody}</p>

            {/* Colleague Live Reaction */}
            <div className="mt-2.5 rounded-xl border border-current/10 bg-current/5 px-3 py-2 text-xs italic font-medium">
              💬 {lastFeedback.colleagueReaction}
            </div>

            <div className="mt-3 rounded-2xl border border-blue-500/25 bg-blue-500/10 p-3 text-xs leading-relaxed">
              <div className="font-extrabold text-blue-600 dark:text-sky-400">AIGP {domainRoman} Exam Takeaway</div>
              <p className="mt-0.5">{lastFeedback.aigpTakeaway}</p>
            </div>

            <div className="mt-2.5 rounded-2xl border border-emerald-500/25 bg-emerald-500/8 p-3 text-xs leading-relaxed">
              <span className="font-extrabold text-emerald-700 dark:text-emerald-400">
                Impact for {role.shortTitle}:{' '}
              </span>
              {lastFeedback.roleNote}
            </div>

            {/* Footer Actions */}
            {!lastFeedback.isOptimal ? (
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  onClick={dismissFeedback}
                  className="rounded-xl bg-current/10 px-4 py-2 text-xs font-bold hover:bg-current/15 transition"
                >
                  Check Law Books First
                </button>
                <button
                  onClick={retryCurrentChapter}
                  className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-700 transition"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Try Step {lastFeedback.stepNumber} Again</span>
                </button>
              </div>
            ) : domainComplete ? (
              <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 p-3.5">
                <div>
                  <div className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                    ✨ ALL 5 FLOOR 88 KEYS COLLECTED ({domainScore}/100)
                  </div>
                  <div className="text-[11px] opacity-85">
                    The Executive Elevator doors just slid open — head over to Floor 89!
                  </div>
                </div>
                <button
                  onClick={walkToElevator}
                  className="flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-700 transition"
                >
                  <ArrowUpCircle className="h-4 w-4" />
                  <span>Walk to Floor 89 Elevator</span>
                </button>
              </div>
            ) : (
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  onClick={dismissFeedback}
                  className="rounded-xl bg-current/10 px-4 py-2 text-xs font-bold hover:bg-current/15 transition"
                >
                  Walk Myself
                </button>
                <button
                  onClick={walkToCurrentObjective}
                  className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-700 transition"
                >
                  <Footprints className="h-3.5 w-3.5" />
                  <span>Walk to Step {currentChapterIndex + 1} (Unlocked!)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. EXECUTIVE ELEVATOR & STAIRS TO FLOOR 89 (DOMAIN II) MODAL */}
      {elevatorModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className={`w-full max-w-lg rounded-3xl p-6 shadow-2xl ${glass}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-md ${
                    domainComplete
                      ? 'bg-gradient-to-br from-emerald-500 to-teal-600'
                      : 'bg-gradient-to-br from-amber-500 to-orange-600'
                  }`}
                >
                  {domainComplete ? <KeyRound className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
                </div>
                <div>
                  <div className="font-mono text-[10px] font-extrabold uppercase tracking-wider opacity-65">
                    Watchtower Nordic Observatory · Executive Lift &amp; Glass Staircase
                  </div>
                  <h2 className="text-lg font-extrabold">
                    Panoramic Observatory Elevator · {floorLabel} ({domainRoman})
                  </h2>
                </div>
              </div>
              <button onClick={() => setElevatorModalOpen(false)} className="rounded-xl p-1.5 opacity-60 hover:opacity-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* 5 Key Clearance Strip */}
            <div className="mt-4 grid grid-cols-5 gap-1.5">
              {chapters.map((ch) => {
                const done = Boolean(solvedChapters[ch.id]);
                const labels = isFloor91
                  ? ['Monitor', 'Incident', 'Audit', 'Change', 'Sunset']
                  : isFloor90
                  ? ['Blueprint', 'Fairness', 'Red-Team', 'XAI', 'Deploy']
                  : isFloor89
                  ? ['Consent', 'HIPAA', 'Lineage', 'Global', 'Art. 10']
                  : ['Charter', 'Shadow', 'EU Risk', 'Vendor', 'Gate'];
                return (
                  <div
                    key={ch.id}
                    className={`rounded-xl border p-2 text-center text-[10px] font-bold ${
                      done
                        ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                        : 'border-current/15 bg-current/5 opacity-55'
                    }`}
                  >
                    <div className="font-mono text-xs">{done ? '✓' : `🔒 ${ch.stepNumber}`}</div>
                    <div className="truncate">{labels[ch.stepNumber - 1]}</div>
                  </div>
                );
              })}
            </div>

            {/* 4-Floor Illuminated Observatory Lift Floor Buttons (ALL 4 AIGP DOMAINS!) */}
            <div className="mt-4 space-y-2">
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-wider opacity-65">
                Select Destination Floor (Physics-Driven Panoramic Lift · Or Walk Connected Stairs!)
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {(
                  [
                    { dom: 1 as const, fl: '88', title: 'Domain I', sub: 'Governance', accent: 'blue' },
                    { dom: 2 as const, fl: '89', title: 'Domain II', sub: 'Data & Privacy', accent: 'teal' },
                    { dom: 3 as const, fl: '90', title: 'Domain III', sub: 'AI Foundry', accent: 'amber' },
                    { dom: 4 as const, fl: '91', title: 'Domain IV', sub: '✦ Star Dome', accent: 'indigo' },
                  ] as const
                ).map((item) => {
                  const isCurrent = activeDomain === item.dom;
                  const floorLocked = item.dom > maxUnlockedFloor;
                  const floorKeys =
                    item.dom === activeDomain
                      ? solvedCount
                      : Object.keys(floorProgress[item.dom]?.solvedChapters ?? {}).length;
                  const activeBg =
                    item.accent === 'indigo'
                      ? 'border-indigo-500 bg-indigo-500/15 ring-2 ring-indigo-500/35'
                      : item.accent === 'amber'
                      ? 'border-amber-500 bg-amber-500/15 ring-2 ring-amber-500/35'
                      : item.accent === 'teal'
                      ? 'border-teal-500 bg-teal-500/15 ring-2 ring-teal-500/35'
                      : 'border-blue-500 bg-blue-500/15 ring-2 ring-blue-500/35';
                  return (
                    <button
                      key={item.dom}
                      disabled={floorLocked}
                      onClick={() => !floorLocked && enterFloor(item.dom, 'elevator')}
                      title={
                        floorLocked
                          ? `Complete all 5 scenarios on Floor ${Number(item.fl) - 1} to unlock Floor ${item.fl}`
                          : `Ride Panoramic Lift to Floor ${item.fl}`
                      }
                      className={`flex flex-col items-start rounded-2xl border p-2.5 text-left transition ${
                        isCurrent
                          ? activeBg
                          : floorLocked
                          ? 'border-current/10 bg-current/5 opacity-45 cursor-not-allowed'
                          : 'border-current/15 bg-current/5 hover:bg-current/12 hover:scale-[1.02]'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span className="font-mono text-sm font-black">FL. {item.fl}</span>
                        <span className="rounded-full bg-current/10 px-1.5 py-0.5 text-[8.5px] font-extrabold uppercase">
                          {isCurrent ? 'HERE' : floorLocked ? '🔒' : item.dom > activeDomain ? '▲ UP' : '▼ DN'}
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] font-extrabold">{item.title}</div>
                      <div className="text-[9.5px] opacity-75 truncate w-full">{item.sub}</div>
                      <div
                        className={`mt-1 font-mono text-[9px] font-extrabold ${
                          floorKeys >= 5 ? 'text-emerald-500' : 'opacity-65'
                        }`}
                      >
                        {floorLocked ? 'Locked' : floorKeys >= 5 ? '✓ 5/5 Keys' : `${floorKeys}/5 Keys`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {domainComplete ? (
              <div className="mt-4 space-y-3">
                <div className="grid grid-cols-3 gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-center">
                  <div>
                    <div className="font-mono text-[9.5px] font-bold uppercase opacity-70">Readiness Score</div>
                    <div className="text-base font-extrabold text-emerald-600 dark:text-emerald-300">{domainScore}/100</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-bold uppercase opacity-70">Accuracy</div>
                    <div className="text-base font-extrabold text-blue-600 dark:text-sky-300">{accuracyPct}%</div>
                  </div>
                  <div>
                    <div className="font-mono text-[9.5px] font-bold uppercase opacity-70">Mode</div>
                    <div className="text-sm font-extrabold text-purple-600 dark:text-purple-300">
                      {isExam ? 'AIGP Exam' : 'Story'}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={downloadAuditReport}
                      className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-blue-700 transition"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{domainRoman} Report</span>
                    </button>
                    <button
                      onClick={downloadMasterDossier}
                      className="flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-indigo-700 transition"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Master 4-Domain Dossier</span>
                    </button>
                  </div>
                  <button
                    onClick={() => setElevatorModalOpen(false)}
                    className="rounded-xl bg-current/10 px-4 py-2 text-xs font-bold hover:bg-current/15 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                <button
                  onClick={downloadMasterDossier}
                  className="flex items-center gap-1.5 rounded-xl bg-indigo-600/15 px-3 py-2 text-[11px] font-extrabold text-indigo-700 dark:text-indigo-300 hover:bg-indigo-600/25 transition"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export 4-Domain Dossier (.md)</span>
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => setElevatorModalOpen(false)}
                    className="rounded-xl bg-current/10 px-3.5 py-2 text-xs font-bold hover:bg-current/15 transition"
                  >
                    Close
                  </button>
                  <button
                    onClick={walkToCurrentObjective}
                    className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-blue-700 transition"
                  >
                    <Footprints className="h-3.5 w-3.5" />
                    <span>Active Case ({solvedCount + 1}/5)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 6. LIVE PANORAMIC GLASS ELEVATOR TRANSIT TELEMETRY PILL */}
      {elevatorRide && (
        <div className="pointer-events-none fixed bottom-12 left-1/2 z-50 -translate-x-1/2">
          <div className="flex items-center gap-3 rounded-full border border-sky-300/60 bg-slate-950/90 px-5 py-2 text-xs font-extrabold text-white shadow-2xl backdrop-blur-md">
            <span className="animate-pulse text-sky-400">
              {elevatorRide.toFloor > elevatorRide.fromFloor ? '▲ ASCENDING' : '▼ DESCENDING'}
            </span>
            <span className="font-mono text-sm">
              FL. {87 + elevatorRide.fromFloor} → FL. {87 + elevatorRide.toFloor}
            </span>
            <span className="text-[10px] font-semibold text-slate-300">
              {elevatorRide.toFloor === 4
                ? '✦ Domain IV · Starlight Glass Observatory'
                : elevatorRide.toFloor === 3
                ? 'Domain III · AI Safety Foundry'
                : elevatorRide.toFloor === 2
                ? 'Domain II · Data & Privacy Studio'
                : 'Domain I · Governance Wing'}
            </span>
          </div>
        </div>
      )}
    </>
  );
}
