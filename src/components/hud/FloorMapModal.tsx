import { ArrowUpCircle, BookOpen, CheckCircle2, Footprints, Lock, Map, X } from 'lucide-react';
import { getActiveChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

export function FloorMapModal() {
  const open = useWatchtowerStore((s) => s.mapOpen);
  const setOpen = useWatchtowerStore((s) => s.setMapOpen);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);
  const walkToLawDesk = useWatchtowerStore((s) => s.walkToLawDesk);
  const walkToElevator = useWatchtowerStore((s) => s.walkToElevator);

  if (!open) return null;

  const isFloor89 = activeDomain === 2;
  const isFloor90 = activeDomain === 3;
  const isFloor91 = activeDomain === 4;
  const chapters = getActiveChapters(activeDomain, difficultyMode, userRole);

  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';

  const pins = isFloor91
    ? [
        { idx: 4, left: '34%', top: '20%', short: '05 Decommission Gate' },
        { idx: 0, left: '50%', top: '34%', short: '01 Telemetry Dome' },
        { idx: 3, left: '78%', top: '30%', short: '04 Change Control Hub' },
        { idx: 1, left: '20%', top: '56%', short: '02 Incident Room' },
        { idx: 2, left: '78%', top: '62%', short: '03 Audit & Log Vault' },
      ]
    : isFloor90
    ? [
        { idx: 4, left: '34%', top: '20%', short: '05 Pre-Deploy Gate' },
        { idx: 0, left: '50%', top: '34%', short: '01 Model Foundry' },
        { idx: 3, left: '78%', top: '30%', short: '04 XAI & Art. 14' },
        { idx: 1, left: '20%', top: '56%', short: '02 Fairness Prism' },
        { idx: 2, left: '78%', top: '62%', short: '03 Red-Team Lab' },
      ]
    : isFloor89
    ? [
        { idx: 4, left: '34%', top: '20%', short: '05 Art. 10 Data Gate' },
        { idx: 0, left: '50%', top: '34%', short: '01 Data Vault Rotunda' },
        { idx: 3, left: '78%', top: '30%', short: '04 Cross-Border Globe' },
        { idx: 1, left: '20%', top: '56%', short: '02 PII & HIPAA Lab' },
        { idx: 2, left: '78%', top: '62%', short: '03 IP & Synthetic Studio' },
      ]
    : [
        { idx: 4, left: '34%', top: '20%', short: '05 Conformity Gate' },
        { idx: 0, left: '50%', top: '34%', short: '01 Boardroom (RACI)' },
        { idx: 3, left: '78%', top: '30%', short: '04 Vendor Black Box' },
        { idx: 1, left: '20%', top: '56%', short: '02 Shadow AI Lounge' },
        { idx: 2, left: '78%', top: '62%', short: '03 Legal Library & EU Risk' },
      ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <div className={`w-full max-w-2xl rounded-3xl p-6 shadow-2xl ${glass}`}>
        <div className="flex items-center justify-between border-b border-current/10 pb-3">
          <div className="flex items-center gap-2">
            <Map className="h-5 w-5 text-blue-500" />
            <div>
              <h2 className="text-base font-extrabold">
                {isFloor91
                  ? 'Floor 91 Starlight Observatory — Domain IV Ops, Incidents & Lifecycle'
                  : isFloor90
                  ? 'Floor 90 Architectural Layout — Domain III AI Safety & Testing Foundry'
                  : isFloor89
                  ? 'Floor 89 Architectural Layout — Domain II Data & Privacy Studio'
                  : 'Floor 88 Architectural Layout — Domain I Governance Wing'}
              </h2>
              <p className="text-xs opacity-70">
                {isFloor91
                  ? 'Complete Steps 1 → 5 under the Open-Glass Star Dome to achieve 4-Domain Watchtower AIGP Mastery!'
                  : isFloor90
                  ? 'Complete Steps 1 → 5 or climb the connected stairs / lift up to Floor 91 (Starlight Observatory)'
                  : isFloor89
                  ? 'Complete Steps 1 → 5 in sequence or climb the connected stairs / lift to Floor 90 (Domain III)'
                  : 'Complete Steps 1 → 5 in sequence or ride the connected lift / stairs up to Floors 89–91'}
              </p>
            </div>
          </div>
          <button onClick={() => setOpen(false)} className="rounded-xl p-1.5 opacity-60 hover:opacity-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          className={`relative mt-4 h-[310px] w-full overflow-hidden rounded-2xl border-2 border-dashed ${
            isStudio ? 'border-slate-300 bg-sky-50/70' : 'border-slate-700 bg-slate-900/70'
          }`}
        >
          <span className="absolute top-1.5 left-1/2 -translate-x-1/2 font-mono text-[9px] font-bold uppercase tracking-widest opacity-45">
            North Panoramic Glass · Nordic Fjord &amp; Northern Lights
          </span>
          <span className="absolute bottom-1.5 left-4 font-mono text-[9px] font-bold uppercase tracking-widest opacity-45">
            South Reception Atrium (Start)
          </span>

          <div className="absolute left-1/2 top-[20%] bottom-[16%] w-1 -translate-x-1/2 bg-blue-500/20 rounded-full" />
          <div className="absolute top-[55%] left-[18%] right-[18%] h-1 bg-blue-500/20 rounded-full" />

          {pins.map((p) => {
            const ch = chapters[p.idx];
            const solved = Boolean(solvedChapters[ch.id]);
            const locked = !zaneBriefed || p.idx > highestUnlockedIndex;
            const isCurrent = zaneBriefed && p.idx === currentChapterIndex && !domainComplete;
            return (
              <button
                key={ch.id}
                disabled={locked}
                onClick={() => {
                  if (locked) return;
                  setOpen(false);
                  walkToChapter(p.idx);
                }}
                style={{ left: p.left, top: p.top }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold shadow-md transition ${
                  solved
                    ? 'bg-emerald-600 text-white hover:scale-105'
                    : isCurrent
                    ? 'bg-blue-600 text-white ring-4 ring-blue-500/35 animate-pulse hover:scale-105'
                    : locked
                    ? 'bg-slate-700/75 text-slate-300 opacity-65 cursor-not-allowed'
                    : isStudio
                    ? 'bg-white text-slate-800 border border-slate-300 hover:scale-105'
                    : 'bg-slate-800 text-slate-100 border border-slate-600 hover:scale-105'
                }`}
              >
                {solved ? (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                ) : locked ? (
                  <Lock className="h-3 w-3" />
                ) : (
                  <Footprints className="h-3.5 w-3.5" />
                )}
                <span>{p.short}</span>
              </button>
            );
          })}

          {/* Elevator & Glass Staircase Pin */}
          <button
            onClick={() => {
              setOpen(false);
              walkToElevator();
            }}
            style={{ left: '66%', top: '86%' }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold shadow-md transition hover:scale-105 ${
              domainComplete
                ? 'bg-emerald-600 text-white ring-4 ring-emerald-500/35 animate-pulse'
                : 'bg-amber-600/90 text-white'
            }`}
          >
            {domainComplete ? <ArrowUpCircle className="h-3.5 w-3.5" /> : <Lock className="h-3 w-3" />}
            <span>Elevator &amp; Stairs (Fl. 88 · 89 · 90 · 91)</span>
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={() => {
              setOpen(false);
              walkToLawDesk();
            }}
            className="flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-800 dark:text-amber-300 hover:bg-amber-500/25 transition"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span>Walk to Law Books Desk</span>
          </button>
          <button
            onClick={() => setOpen(false)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white dark:bg-blue-600"
          >
            Close Map
          </button>
        </div>
      </div>
    </div>
  );
}
