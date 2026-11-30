import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Sparkles } from '@react-three/drei';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';
import { CameraRig } from './CameraRig';
import { DomainFourStations } from './DomainFourStations';
import { DomainOneStations } from './DomainOneStations';
import { DomainThreeStations } from './DomainThreeStations';
import { DomainTwoStations } from './DomainTwoStations';
import { ElevatorAndStairs } from './ElevatorAndStairs';
import { Floor89Studio } from './Floor89Studio';
import { Floor90Foundry } from './Floor90Foundry';
import { Floor91StarlightPenthouse } from './Floor91StarlightPenthouse';
import { LegalLibraryDesk } from './LegalLibraryDesk';
import { OfficeCompanions } from './OfficeCompanions';
import { OfficePeople } from './OfficePeople';
import { SkyscraperOffice } from './SkyscraperOffice';
import { WeatherAndSky } from './WeatherAndSky';

export function WatchtowerCanvas() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const weather = useWatchtowerStore((s) => s.weather);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);

  const isStudio = atmosphere === 'studio';

  // Dynamic Nordic Fjord sky & mist palette adapting to BOTH Day/Night AND Weather
  const bgHex = isStudio
    ? weather === 'storm'
      ? '#5b7087'
      : weather === 'rain'
      ? '#7e99b5'
      : weather === 'snow'
      ? '#cfe2f5'
      : '#b6d8f2'
    : weather === 'storm'
    ? '#0a1426'
    : weather === 'rain'
    ? '#0e1d36'
    : weather === 'snow'
    ? '#112240'
    : '#0b1830';

  const accentHex = domainComplete ? '#10b981' : '#38bdf8';

  const keyIntensity = isStudio
    ? weather === 'storm'
      ? 1.0
      : weather === 'rain'
      ? 1.25
      : 1.68
    : weather === 'storm'
    ? 1.15
    : 1.48;

  return (
    <div className="fixed inset-0 z-0 isolate h-full w-full">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.26, 10.6], fov: 52, near: 0.1, far: 540 }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
          });
        }}
      >
        <color attach="background" args={[bgHex]} />
        <fog
          attach="fog"
          args={[
            bgHex,
            weather === 'clear' ? 105 : weather === 'snow' ? 80 : 62,
            weather === 'clear' ? 360 : weather === 'snow' ? 275 : 225,
          ]}
        />

        {/* Skyscraper Daylight OR Bright Luminous Moonlight + Warm Penthouse Lighting */}
        <hemisphereLight
          args={[
            isStudio ? '#f0f9ff' : '#bae6fd',
            isStudio ? '#d6d3d1' : '#475569',
            isStudio ? (weather === 'storm' ? 0.95 : 1.28) : 1.5,
          ]}
        />
        <directionalLight
          position={[18, 28, 16]}
          intensity={keyIntensity}
          color={isStudio ? (weather === 'clear' ? '#fffbeb' : '#e2e8f0') : '#e0f2fe'}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
          shadow-camera-far={72}
          shadow-camera-left={-22}
          shadow-camera-right={22}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        {!isStudio && <directionalLight position={[-24, 18, -28]} intensity={0.95} color="#93c5fd" />}

        {/* Warm Architectural Penthouse Interior Pool Lights */}
        <pointLight
          position={[0, 4.2, -3.5]}
          intensity={isStudio && weather === 'clear' ? 0.3 : 1.35}
          distance={18}
          color="#fef3c7"
        />
        <pointLight
          position={[-10.5, 3.8, 2.5]}
          intensity={isStudio && weather === 'clear' ? 0.25 : 1.2}
          distance={16}
          color="#e0f2fe"
        />
        <pointLight
          position={[10.2, 3.8, 3.8]}
          intensity={isStudio && weather === 'clear' ? 0.3 : 1.35}
          distance={16}
          color="#fde68a"
        />
        <pointLight
          position={[10.0, 3.8, -4.6]}
          intensity={isStudio && weather === 'clear' ? 0.25 : 1.15}
          distance={16}
          color="#c7d2fe"
        />
        <pointLight
          position={[-4.2, 4.0, -7.2]}
          intensity={isStudio && weather === 'clear' ? 0.25 : 1.2}
          distance={16}
          color={accentHex}
        />

        <Suspense fallback={null}>
          <WeatherAndSky />
          {activeDomain === 4 ? (
            <Floor91StarlightPenthouse />
          ) : activeDomain === 3 ? (
            <Floor90Foundry />
          ) : activeDomain === 2 ? (
            <Floor89Studio />
          ) : (
            <SkyscraperOffice />
          )}

          <ContactShadows
            position={[0, -1.64, 1.0]}
            opacity={isStudio ? 0.25 : 0.35}
            scale={36}
            blur={2.2}
            far={7}
            color={isStudio ? '#334155' : '#020617'}
          />

          <Sparkles
            count={activeDomain === 4 ? 72 : 36}
            scale={activeDomain === 4 ? [32, 9, 24] : [30, 5, 22]}
            size={activeDomain === 4 ? 2.4 : isStudio ? 1.7 : 2.2}
            speed={0.22}
            opacity={activeDomain === 4 ? 0.65 : isStudio ? 0.28 : 0.45}
            color={
              activeDomain === 4
                ? '#fde68a'
                : activeDomain === 3
                ? '#fbbf24'
                : activeDomain === 2
                ? '#2dd4bf'
                : accentHex
            }
          />

          {activeDomain === 4 ? (
            <DomainFourStations />
          ) : activeDomain === 3 ? (
            <DomainThreeStations />
          ) : activeDomain === 2 ? (
            <DomainTwoStations />
          ) : (
            <DomainOneStations />
          )}
          <ElevatorAndStairs />
          <LegalLibraryDesk />
          <OfficePeople />
          <OfficeCompanions />
          <CameraRig />
        </Suspense>
      </Canvas>
    </div>
  );
}
