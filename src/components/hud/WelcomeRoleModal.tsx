import { ArrowRight, Briefcase, CheckCircle2, GraduationCap, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import { ROLE_LIST, ROLES } from '../../data/domainOne';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

export function WelcomeRoleModal() {
  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const selectRole = useWatchtowerStore((s) => s.selectRole);
  const setDifficultyMode = useWatchtowerStore((s) => s.setDifficultyMode);
  const startDomainOne = useWatchtowerStore((s) => s.startDomainOne);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);

  if (hasStarted) return null;

  const selected = ROLES[userRole];
  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/38 p-4 backdrop-blur-xs">
      <div className={`flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl shadow-2xl ${glass}`}>
        {/* Top Flagship Portfolio Banner */}
        <div className="border-b border-current/10 bg-gradient-to-r from-blue-600/12 via-teal-500/10 to-indigo-500/12 px-7 py-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-lg shadow-blue-500/30">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <div className="font-mono text-[10.5px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                  Watchtower AI · Floors 88–91 · Nordic Fjord Sanctuary
                </div>
                <h1 className="text-2xl font-extrabold tracking-tight">
                  Interactive 3D AIGP Governance Simulation (All 4 Domains)
                </h1>
              </div>
            </div>

            {/* All 4 Official AIGP Domains Live Roadmap Pill! */}
            <div className="flex items-center gap-1.5 rounded-2xl border border-current/10 bg-white/65 dark:bg-slate-900/65 px-2.5 py-1.5 text-[11px] font-bold">
              <span className="rounded-lg bg-blue-600 px-2 py-0.5 text-white">Fl. 88 · D1</span>
              <span className="rounded-lg bg-teal-600 px-2 py-0.5 text-white">Fl. 89 · D2</span>
              <span className="rounded-lg bg-amber-600 px-2 py-0.5 text-white">Fl. 90 · D3</span>
              <span className="rounded-lg bg-indigo-600 px-2 py-0.5 text-white">✦ Fl. 91 · D4</span>
            </div>
          </div>

          <p className="mt-2.5 max-w-3xl text-xs leading-relaxed opacity-85">
            Explore a 4-floor cantilevered Nordic Fjord glass observatory crowned by an{' '}
            <strong>open-glass Starlight Dome</strong>. Walk with{' '}
            <kbd className="rounded bg-current/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">WASD</kbd>, climb the
            connected stairs or ride the physics-driven panoramic lift across <strong>all 4 official AIGP Domains</strong>{' '}
            (Floors 88–91), press <kbd className="rounded bg-current/10 px-1.5 py-0.5 font-mono text-[10px] font-bold">E</kbd>{' '}
            to read Law Books or pet Miles, and export a <strong>Master 4-Domain Audit Dossier</strong>.
          </p>

          {/* Subtle Portfolio & AIGP Scope Badges */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[10px] font-bold">
            {[
              'All 4 IAPP AIGP Domains (50 Cases)',
              'EU AI Act · GDPR · HIPAA · NIST · ISO 42001',
              'Connected Physics Elevator & Stairs',
              'Open-Glass Star Dome + GLSL Aurora',
              'Exportable Audit Dossier',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-current/12 bg-current/6 px-2.5 py-0.5 opacity-85"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Role & Difficulty Selection Body */}
        <div className="wt-scroll flex-1 space-y-4 overflow-y-auto px-7 py-5">
          {/* Step 1: Role Cards */}
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-70">
              Step 1 · Choose Your AI Governance Role (Each Role Plays Its Own Unique 5-Case Storyline!)
            </div>
            <div className="mt-2.5 grid gap-3 md:grid-cols-3">
              {ROLE_LIST.map((role) => {
                const active = role.id === userRole;
                const Icon = role.id === 'caio' ? Briefcase : role.id === 'legal-counsel' ? Scale : ShieldCheck;
                return (
                  <button
                    key={role.id}
                    onClick={() => selectRole(role.id)}
                    className={`flex flex-col rounded-2xl border p-4 text-left transition-all ${
                      active
                        ? 'border-blue-500 bg-blue-500/12 shadow-md ring-2 ring-blue-500/35'
                        : isStudio
                        ? 'border-slate-200/90 bg-white/65 hover:bg-white'
                        : 'border-slate-700/70 bg-slate-900/45 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: role.badgeColor }}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      {active && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          <CheckCircle2 className="h-3 w-3" /> Selected
                        </span>
                      )}
                    </div>
                    <h2 className="mt-2.5 text-sm font-extrabold leading-snug">{role.title}</h2>
                    <p className="mt-1 text-[11px] leading-snug opacity-75">{role.tagline}</p>

                    <div className="mt-3 space-y-1 border-t border-current/10 pt-2.5 text-[11px]">
                      {role.responsibilities.map((r, i) => (
                        <div key={i} className="flex items-start gap-1.5 leading-snug opacity-85">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                          <span>{r}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Learning Mode Picker (Story Mode vs. Plain-English AIGP Exam Mode) */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            <button
              onClick={() => setDifficultyMode('story')}
              className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                difficultyMode === 'story'
                  ? 'border-blue-500 bg-blue-500/12 ring-2 ring-blue-500/30'
                  : 'border-current/12 bg-current/5 hover:bg-current/10'
              }`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold">Hands-On Story Mode</div>
                <p className="mt-0.5 text-[11px] leading-snug opacity-80">
                  Fun, fast-paced workplace scenarios with open hints to learn Domain I fundamentals intuitively.
                </p>
              </div>
            </button>

            <button
              onClick={() => setDifficultyMode('exam')}
              className={`flex items-start gap-3 rounded-2xl border p-3.5 text-left transition ${
                difficultyMode === 'exam'
                  ? 'border-purple-500 bg-purple-500/12 ring-2 ring-purple-500/30'
                  : 'border-current/12 bg-current/5 hover:bg-current/10'
              }`}
            >
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-purple-600 text-white">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold">AIGP Exam Mode (Plain English)</div>
                <p className="mt-0.5 text-[11px] leading-snug opacity-80">
                  4 plausible choices per case testing real IAPP exam traps (3LoD, RAG, Art. 6(3), Art. 25, FRIA) — zero legalese!
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-current/10 px-7 py-4">
          <div className="text-[11px] opacity-75">
            <strong>Quick Controls:</strong> Click floor for 360° mouse look ·{' '}
            <kbd className="font-mono font-bold">WASD</kbd> walk · <kbd className="font-mono font-bold">E</kbd> interact
            with zones, books &amp; Miles
          </div>
          <button
            onClick={() => startDomainOne(userRole)}
            className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-teal-500 px-6 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-blue-600/30 hover:brightness-110 active:scale-[0.99] transition"
          >
            <span>Enter Floor 88 as {selected.shortTitle}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
