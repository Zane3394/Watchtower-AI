import { ArrowUpCircle, BookOpen, Crosshair, Footprints, Gauge, Keyboard, Lock, MousePointer2 } from 'lucide-react';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

export function WalkControlsOverlay() {
  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const zaneIntroOpen = useWatchtowerStore((s) => s.zaneIntroOpen);
  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const nearbyTarget = useWatchtowerStore((s) => s.nearbyTarget);
  const activeMissionModal = useWatchtowerStore((s) => s.activeMissionModal);
  const activeBook = useWatchtowerStore((s) => s.activeBook);
  const elevatorModalOpen = useWatchtowerStore((s) => s.elevatorModalOpen);
  const roleSwitchOpen = useWatchtowerStore((s) => s.roleSwitchOpen);
  const elevatorRide = useWatchtowerStore((s) => s.elevatorRide);
  const mouseSensitivity = useWatchtowerStore((s) => s.mouseSensitivity);
  const pointerLocked = useWatchtowerStore((s) => s.pointerLocked);

  const setActiveMissionModal = useWatchtowerStore((s) => s.setActiveMissionModal);
  const setActiveBook = useWatchtowerStore((s) => s.setActiveBook);
  const setElevatorModalOpen = useWatchtowerStore((s) => s.setElevatorModalOpen);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const cycleMouseSensitivity = useWatchtowerStore((s) => s.cycleMouseSensitivity);

  if (!hasStarted || zaneIntroOpen || cameraMode !== 'walk') return null;

  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';

  const triggerFpsLock = () => {
    window.dispatchEvent(new Event('watchtower-toggle-fps-lock'));
  };

  return (
    <>
      {/* Subtle minimal center aiming dot when in 360° FPS Pointer Lock */}
      {pointerLocked && (
        <div className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
          <div className="h-2 w-2 rounded-full bg-white/90 ring-2 ring-blue-500/80 shadow" />
        </div>
      )}

      <div
        data-hud="true"
        className="pointer-events-none fixed bottom-4 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        {/* Contextual Hands-On Proximity Prompt */}
        {nearbyTarget && !activeMissionModal && !activeBook && !elevatorModalOpen && !roleSwitchOpen && !elevatorRide && (
          <button
            disabled={Boolean(nearbyTarget.locked)}
            onClick={() => {
              if (nearbyTarget.locked) return;
              if (nearbyTarget.type === 'zone') {
                if (typeof nearbyTarget.chapterIndex === 'number') {
                  useWatchtowerStore.setState({ currentChapterIndex: nearbyTarget.chapterIndex });
                }
                setActiveMissionModal(true);
              } else if (nearbyTarget.type === 'book' && nearbyTarget.bookId) {
                setActiveBook(nearbyTarget.bookId);
              } else if (nearbyTarget.type === 'desk') {
                setActiveBook('eu-ai-act');
              } else if (nearbyTarget.type === 'miles') {
                window.dispatchEvent(new Event('watchtower-pet-miles'));
              } else if (nearbyTarget.type === 'elevator') {
                setElevatorModalOpen(true);
              } else if (nearbyTarget.type === 'zane') {
                setZaneIntroOpen(true);
              }
            }}
            className={`pointer-events-auto flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow-xl transition ${
              nearbyTarget.locked
                ? 'bg-slate-800/90 border border-slate-600 cursor-not-allowed'
                : nearbyTarget.type === 'elevator' || nearbyTarget.type === 'miles'
                ? 'bg-emerald-600 shadow-emerald-600/35 hover:bg-emerald-700 animate-bounce'
                : nearbyTarget.type === 'book' || nearbyTarget.type === 'desk'
                ? 'bg-amber-600 shadow-amber-600/35 hover:bg-amber-700 animate-bounce'
                : 'bg-blue-600 shadow-blue-600/35 hover:bg-blue-700 animate-bounce'
            }`}
          >
            {nearbyTarget.locked ? (
              <Lock className="h-3.5 w-3.5 text-amber-400" />
            ) : nearbyTarget.type === 'desk' || nearbyTarget.type === 'book' ? (
              <BookOpen className="h-4 w-4" />
            ) : nearbyTarget.type === 'elevator' ? (
              <ArrowUpCircle className="h-4 w-4" />
            ) : (
              <Footprints className="h-4 w-4" />
            )}
            <span>
              {nearbyTarget.locked ? (
                <>
                  {nearbyTarget.label} · {nearbyTarget.actionHint}
                </>
              ) : (
                <>
                  {nearbyTarget.label} · Press{' '}
                  <kbd className="rounded bg-white/25 px-1.5 py-0.5 font-mono text-[10px]">E</kbd> or Click to{' '}
                  {nearbyTarget.actionHint}
                </>
              )}
            </span>
          </button>
        )}

        {/* Walk & Mouse-Look Controls Bar */}
        <div
          className={`pointer-events-auto flex flex-wrap items-center justify-center gap-2.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium shadow-md ${glass}`}
        >
          <span className="flex items-center gap-1 opacity-85">
            <Keyboard className="h-3.5 w-3.5 text-blue-500" />
            <kbd className="font-mono font-bold">WASD</kbd> Walk · <kbd className="font-mono font-bold">←→</kbd> Turn
          </span>

          <div className="h-3.5 w-px bg-current opacity-20" />

          <button
            onClick={triggerFpsLock}
            title="Lock mouse to center of screen for zero-edge 360° look (press Esc to free cursor)"
            className={`flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold transition ${
              pointerLocked
                ? 'bg-emerald-600 text-white'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <Crosshair className="h-3 w-3" />
            <span>{pointerLocked ? 'Mouse Locked (Esc to Free Cursor)' : 'Click Floor to Lock Mouse'}</span>
          </button>

          <button
            onClick={cycleMouseSensitivity}
            title="Adjust mouse look sensitivity"
            className="flex items-center gap-1 rounded-full bg-current/8 px-2 py-0.5 font-mono text-[10px] font-bold uppercase hover:bg-current/15 transition"
          >
            <Gauge className="h-3 w-3 opacity-70" />
            <span>Sens: {mouseSensitivity}</span>
          </button>

          {!pointerLocked && (
            <span className="hidden md:flex items-center gap-1 text-[10.5px] opacity-75">
              <MousePointer2 className="h-3 w-3" />
              Press Esc anytime to click menus
            </span>
          )}
        </div>
      </div>
    </>
  );
}
