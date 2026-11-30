import { BookOpen, CheckCircle2, Footprints, GraduationCap, Shield, X } from 'lucide-react';
import { CONTROLS } from '../../data/controls';
import { LAW_BOOK_LIST, LAW_BOOKS } from '../../data/lawBooks';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

export function LawBookModal() {
  const activeBook = useWatchtowerStore((s) => s.activeBook);
  const setActiveBook = useWatchtowerStore((s) => s.setActiveBook);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const controls = useWatchtowerStore((s) => s.controls);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const toggleControlFromBook = useWatchtowerStore((s) => s.toggleControlFromBook);
  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);

  if (!activeBook) return null;

  const book = LAW_BOOKS[activeBook];
  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';

  const stationToChapterIdx = (station: string): number => {
    if (station === 'data-vault') return 1; // Shadow AI & Inventory
    if (station === 'training-foundry') return 0; // Accountability / Charter
    if (station === 'conformity-gate') return 4; // Conformity Gate
    if (station === 'inference-core') return 2; // EU Risk Classification
    return 3; // Vendor Model Card
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className={`flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl shadow-2xl ${glass}`}>
        {/* Top Book Spine Shelf Switcher */}
        <div className="flex items-center justify-between gap-2 border-b border-current/10 px-5 py-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {LAW_BOOK_LIST.map((b) => {
              const selected = b.id === activeBook;
              return (
                <button
                  key={b.id}
                  onClick={() => setActiveBook(b.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                    selected
                      ? 'text-white shadow-sm'
                      : isStudio
                      ? 'bg-slate-900/6 text-slate-700 hover:bg-slate-900/12'
                      : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                  style={selected ? { backgroundColor: b.spineColor } : undefined}
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{b.shortTitle}</span>
                </button>
              );
            })}
          </div>
          <button
            onClick={() => setActiveBook(null)}
            className="rounded-xl p-1.5 opacity-60 hover:opacity-100 transition"
            title="Close reference book"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Open-Book Content Body */}
        <div className="wt-scroll flex-1 space-y-5 overflow-y-auto p-6">
          <div
            className="rounded-2xl p-4 text-white shadow-md"
            style={{
              background: `linear-gradient(135deg, ${book.spineColor}, ${book.accentColor})`,
            }}
          >
            <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider">
              {book.badge}
            </span>
            <h2 className="mt-1.5 text-xl font-extrabold tracking-tight">{book.title}</h2>
            <p className="text-xs text-white/90">{book.subtitle}</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-current/10 bg-current/5 p-3.5">
              <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-60">
                Plain-English Summary
              </div>
              <p className="mt-1 text-xs leading-relaxed">{book.overview}</p>
            </div>
            <div className="rounded-2xl border border-amber-500/25 bg-amber-500/8 p-3.5">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                Why It Matters Across Watchtower AI
              </div>
              <p className="mt-1 text-xs leading-relaxed">{book.whyItMatters}</p>
            </div>
          </div>

          {/* High-Yield IAPP AIGP Exam Traps & Must-Know Thresholds */}
          <div className="rounded-2xl border border-purple-500/30 bg-purple-500/8 p-4">
            <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-purple-700 dark:text-purple-300">
              <GraduationCap className="h-4 w-4" />
              <span>AIGP Exam Traps &amp; Must-Know Numbers</span>
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {book.examTraps.map((trap, tIdx) => (
                <div
                  key={tIdx}
                  className="rounded-xl border border-purple-500/20 bg-current/5 p-2.5 text-xs leading-relaxed"
                >
                  <div className="font-extrabold text-purple-700 dark:text-purple-300">{trap.label}</div>
                  <p className="mt-0.5 text-[11px] opacity-90">{trap.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-70">
              Operational Clauses (Click Walk There to See It Live)
            </div>
            <div className="mt-2.5 space-y-2.5">
              {book.sections.map((sec, idx) => {
                const ctrl = CONTROLS[sec.operationalControl];
                const isDeployed = controls[sec.operationalControl];

                return (
                  <div
                    key={idx}
                    className="flex flex-col gap-2.5 rounded-2xl border border-current/10 bg-current/5 p-3.5 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="rounded-md px-2 py-0.5 font-mono text-[10px] font-bold text-white"
                          style={{ backgroundColor: book.accentColor }}
                        >
                          {sec.articleRef}
                        </span>
                        <h3 className="text-xs font-extrabold">{sec.heading}</h3>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed opacity-85">{sec.plainEnglish}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        onClick={() => toggleControlFromBook(sec.operationalControl)}
                        className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                          isDeployed
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {isDeployed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Shield className="h-3.5 w-3.5" />}
                        <span>{isDeployed ? `${ctrl.shortName} Active` : ctrl.shortName}</span>
                      </button>

                      <button
                        disabled={stationToChapterIdx(sec.linkedStation) > highestUnlockedIndex}
                        onClick={() => walkToChapter(stationToChapterIdx(sec.linkedStation))}
                        className={`flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition ${
                          stationToChapterIdx(sec.linkedStation) > highestUnlockedIndex
                            ? 'bg-slate-600/40 text-slate-400 cursor-not-allowed'
                            : 'bg-slate-900 text-white dark:bg-sky-600 hover:opacity-90'
                        }`}
                      >
                        <Footprints className="h-3.5 w-3.5" />
                        <span>
                          {stationToChapterIdx(sec.linkedStation) > highestUnlockedIndex ? 'Locked' : 'Walk There'}
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
