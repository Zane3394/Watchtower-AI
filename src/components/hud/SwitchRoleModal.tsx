import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  RotateCcw,
  Scale,
  ShieldCheck,
  UserCog,
  X,
} from 'lucide-react';
import { ROLE_LIST, ROLES, UserRoleId } from '../../data/domainOne';
import { PlayableFloor, useWatchtowerStore } from '../../store/useWatchtowerStore';

type ResetScope = 'current-floor' | 'full-reset';

const FLOOR_TITLES: Record<PlayableFloor, { floorNum: number; domain: string; name: string }> = {
  1: { floorNum: 88, domain: 'Domain I', name: 'Executive Governance Wing' },
  2: { floorNum: 89, domain: 'Domain II', name: 'Data & Privacy Studio' },
  3: { floorNum: 90, domain: 'Domain III', name: 'AI Safety & Testing Foundry' },
  4: { floorNum: 91, domain: 'Domain IV', name: 'Starlight Glass Observatory' },
};

export function SwitchRoleModal() {
  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const roleSwitchOpen = useWatchtowerStore((s) => s.roleSwitchOpen);
  const currentRole = useWatchtowerStore((s) => s.userRole);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const maxUnlockedFloor = useWatchtowerStore((s) => s.maxUnlockedFloor);
  const floorProgress = useWatchtowerStore((s) => s.floorProgress);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);

  const setRoleSwitchOpen = useWatchtowerStore((s) => s.setRoleSwitchOpen);
  const switchRole = useWatchtowerStore((s) => s.switchRole);

  const [selectedRole, setSelectedRole] = useState<UserRoleId>(currentRole);
  const [scope, setScope] = useState<ResetScope>('current-floor');
  const [confirmFullWipe, setConfirmFullWipe] = useState(false);

  useEffect(() => {
    if (roleSwitchOpen) {
      setSelectedRole(currentRole);
      setScope('current-floor');
      setConfirmFullWipe(false);
    }
  }, [roleSwitchOpen, currentRole]);

  if (!hasStarted || !roleSwitchOpen) return null;

  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';
  const activeFloorMeta = FLOOR_TITLES[activeDomain];

  // Count total solved cases across all 4 floors (combining live active floor + saved floor snapshots)
  const floors: PlayableFloor[] = [1, 2, 3, 4];
  const totalSolvedAllFloors = floors.reduce((sum, f) => {
    if (f === activeDomain) return sum + Object.keys(solvedChapters).length;
    return sum + Object.keys(floorProgress[f]?.solvedChapters ?? {}).length;
  }, 0);
  const activeFloorSolved = Object.keys(solvedChapters).length;
  const maxFloorNum = 87 + maxUnlockedFloor;

  const isFullReset = scope === 'full-reset';
  const canConfirm = !isFullReset || confirmFullWipe;
  const chosenRoleObj = ROLES[selectedRole];

  return (
    <div
      data-hud="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      onClick={() => setRoleSwitchOpen(false)}
    >
      <div
        className={`flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-current/15 shadow-2xl ${glass}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-current/10 bg-gradient-to-r from-blue-600/12 via-teal-500/8 to-indigo-500/12 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-teal-500 text-white shadow-md">
              <UserCog className="h-5 w-5" />
            </div>
            <div>
              <div className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-blue-600 dark:text-sky-400">
                Role Switcher · Floor {activeFloorMeta.floorNum} ({activeFloorMeta.domain})
              </div>
              <h2 className="text-lg font-extrabold tracking-tight">Switch Your AI Governance Role</h2>
            </div>
          </div>

          <button
            onClick={() => setRoleSwitchOpen(false)}
            className="rounded-xl p-1.5 opacity-60 hover:bg-current/10 hover:opacity-100 transition"
            title="Cancel and return to simulation"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="wt-scroll flex-1 space-y-5 overflow-y-auto px-6 py-5">
          {/* Step 1: Choose Role */}
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-70">
              1 · Pick Your New Role Lens
            </div>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
              {ROLE_LIST.map((role) => {
                const isSelected = role.id === selectedRole;
                const isCurrent = role.id === currentRole;
                const Icon = role.id === 'caio' ? Briefcase : role.id === 'legal-counsel' ? Scale : ShieldCheck;
                return (
                  <button
                    key={role.id}
                    onClick={() => setSelectedRole(role.id)}
                    className={`flex flex-col rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-500/12 shadow-sm ring-2 ring-blue-500/35'
                        : isStudio
                        ? 'border-slate-200/90 bg-white/65 hover:bg-white'
                        : 'border-slate-700/70 bg-slate-900/45 hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-xl text-white shadow-sm"
                        style={{ backgroundColor: role.badgeColor }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      {isCurrent && (
                        <span className="rounded-full bg-current/10 px-2 py-0.5 text-[9.5px] font-bold uppercase opacity-75">
                          Current
                        </span>
                      )}
                      {isSelected && !isCurrent && (
                        <CheckCircle2 className="h-4 w-4 text-blue-500" />
                      )}
                    </div>
                    <div className="mt-2 text-xs font-extrabold leading-snug">{role.shortTitle}</div>
                    <div className="mt-0.5 text-[10.5px] leading-snug opacity-75">{role.tagline}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Choose Restart Scope */}
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider opacity-70">
              2 · Choose Restart Scope
            </div>
            <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
              {/* Option A: Restart Current Floor Only */}
              <button
                onClick={() => {
                  setScope('current-floor');
                  setConfirmFullWipe(false);
                }}
                className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                  scope === 'current-floor'
                    ? 'border-blue-500 bg-blue-500/12 ring-2 ring-blue-500/30'
                    : 'border-current/12 bg-current/5 hover:bg-current/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold">
                    Restart Floor {activeFloorMeta.floorNum} Only
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-bold text-emerald-700 dark:text-emerald-300">
                    Keeps Other Floors
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed opacity-80">
                  Restarts only <strong>Floor {activeFloorMeta.floorNum} ({activeFloorMeta.domain})</strong> from
                  Zane&apos;s {chosenRoleObj.shortTitle} briefing ({activeFloorSolved}/5 keys on this floor reset). All
                  other unlocked floors &amp; solved cases stay saved.
                </p>
              </button>

              {/* Option B: Full Restart from Domain I */}
              <button
                onClick={() => setScope('full-reset')}
                className={`flex flex-col rounded-2xl border p-4 text-left transition ${
                  scope === 'full-reset'
                    ? 'border-amber-500 bg-amber-500/12 ring-2 ring-amber-500/35'
                    : 'border-current/12 bg-current/5 hover:bg-current/10'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold">Full Restart from Domain I</span>
                  <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[9.5px] font-bold text-amber-700 dark:text-amber-300">
                    Resets All 4 Floors
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed opacity-80">
                  Starts fresh from the very beginning of <strong>Floor 88 (Domain I)</strong> as{' '}
                  <strong>{chosenRoleObj.shortTitle}</strong> so you can play the entire 4-floor storyline from Case 1.
                </p>
              </button>
            </div>
          </div>

          {/* Explicit Progress Loss Warning when Full Restart is selected */}
          {isFullReset && (
            <div className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-xs">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
                <div className="space-y-2">
                  <div className="font-extrabold text-red-600 dark:text-red-400">
                    Progress Loss Warning — Full 4-Floor Reset
                  </div>
                  <p className="text-[11.5px] leading-relaxed opacity-90">
                    Restarting from the beginning of Domain I will permanently erase all current progress across{' '}
                    <strong>Floors 88–91</strong> (currently{' '}
                    <strong>
                      {totalSolvedAllFloors} solved {totalSolvedAllFloors === 1 ? 'case' : 'cases'}
                    </strong>{' '}
                    and unlocked access up to <strong>Floor {maxFloorNum}</strong>). This action cannot be undone.
                  </p>
                  <label className="mt-1 flex cursor-pointer items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/8 px-3 py-2 text-[11px] font-bold select-none">
                    <input
                      type="checkbox"
                      checked={confirmFullWipe}
                      onChange={(e) => setConfirmFullWipe(e.target.checked)}
                      className="h-4 w-4 accent-red-600"
                    />
                    <span>I understand all progress across Floors 88–91 will be lost</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-current/10 px-6 py-4">
          <button
            onClick={() => setRoleSwitchOpen(false)}
            className="rounded-xl bg-current/10 px-4 py-2 text-xs font-bold hover:bg-current/15 transition"
          >
            Cancel
          </button>

          <button
            disabled={!canConfirm}
            onClick={() => switchRole(selectedRole, scope)}
            className={`flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-extrabold text-white shadow-md transition ${
              !canConfirm
                ? 'bg-slate-500/60 cursor-not-allowed opacity-60'
                : isFullReset
                ? 'bg-gradient-to-r from-red-600 to-amber-600 hover:brightness-110'
                : 'bg-gradient-to-r from-blue-600 to-teal-500 hover:brightness-110'
            }`}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>
              {isFullReset
                ? `Reset All Floors & Start Floor 88 as ${chosenRoleObj.shortTitle}`
                : `Restart Floor ${activeFloorMeta.floorNum} as ${chosenRoleObj.shortTitle}`}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
