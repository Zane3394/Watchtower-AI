import { useEffect } from 'react';
import { DomainMissionHud } from './components/hud/DomainMissionHud';
import { DomainTopBar } from './components/hud/DomainTopBar';
import { FloorMapModal } from './components/hud/FloorMapModal';
import { LawBookModal } from './components/hud/LawBookModal';
import { SwitchRoleModal } from './components/hud/SwitchRoleModal';
import { WalkControlsOverlay } from './components/hud/WalkControlsOverlay';
import { WelcomeRoleModal } from './components/hud/WelcomeRoleModal';
import { ZaneIntroDialogue } from './components/hud/ZaneIntroDialogue';
import { WatchtowerCanvas } from './components/scene/WatchtowerCanvas';
import { useWatchtowerStore } from './store/useWatchtowerStore';

export default function App() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);

  useEffect(() => {
    const root = document.documentElement;
    if (atmosphere === 'ops') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [atmosphere]);

  return (
    <main
      className={`relative h-screen w-screen overflow-hidden transition-colors duration-500 ${
        atmosphere === 'studio' ? 'bg-[#cde3fc] text-slate-900' : 'bg-[#050b1a] text-slate-100'
      }`}
    >
      {/* Full-viewport Grand Floor 88 Skyscraper Corporate HQ */}
      <WatchtowerCanvas />

      {/* Domain I Guided Experience HUD */}
      <WelcomeRoleModal />
      <DomainTopBar />
      <DomainMissionHud />
      <ZaneIntroDialogue />
      <WalkControlsOverlay />
      <FloorMapModal />
      <LawBookModal />
      <SwitchRoleModal />
    </main>
  );
}
