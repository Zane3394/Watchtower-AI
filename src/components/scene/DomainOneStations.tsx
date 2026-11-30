import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import { getActiveDomainOneChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

function ActiveObjectiveBeacon({ position, stepNumber, label }: { position: [number, number, number]; stepNumber: number; label: string }) {
  const ringRef = useRef<THREE.Mesh>(null);
  const diamondRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.4;
      const pulse = 1 + Math.sin(t * 3.5) * 0.1;
      ringRef.current.scale.setScalar(pulse);
    }
    if (diamondRef.current) {
      diamondRef.current.rotation.y += delta * 2.2;
      diamondRef.current.position.y = 3.1 + Math.sin(t * 3.8) * 0.22;
    }
  });

  return (
    <group position={[position[0], -1.62, position[2]]}>
      {/* Floor glowing objective ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[1.55, 1.82, 48]} />
        <meshBasicMaterial color="#2563eb" transparent opacity={0.78} side={THREE.DoubleSide} />
      </mesh>
      {/* Subtle vertical light beam guiding you across Floor 88 */}
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.04, 0.35, 4.2, 16]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.18} />
      </mesh>
      {/* Floating objective diamond */}
      <mesh ref={diamondRef} position={[0, 3.1, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#38bdf8" emissive="#2563eb" emissiveIntensity={1.4} />
      </mesh>
      <Html position={[0, 3.75, 0]} center zIndexRange={[6, 0]}>
        <div className="rounded-full bg-blue-600 text-white border border-sky-300 px-3 py-1 text-[10.5px] font-extrabold tracking-wide whitespace-nowrap shadow-lg animate-bounce">
          ★ STEP {stepNumber}: WALK HERE · {label}
        </div>
      </Html>
    </group>
  );
}

export function DomainOneStations() {
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const blackBoxRef = useRef<THREE.Mesh>(null);
  const vendorCoreRef = useRef<THREE.Mesh>(null);
  const gateArmRef = useRef<THREE.Group>(null);
  const scanBarRef = useRef<THREE.Mesh>(null);
  const pyramidRef = useRef<THREE.Group>(null);

  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);
  const charterEstablished = useWatchtowerStore((s) => s.charterEstablished);
  const shadowContained = useWatchtowerStore((s) => s.shadowContained);
  const euClassified = useWatchtowerStore((s) => s.euClassified);
  const vendorTransparent = useWatchtowerStore((s) => s.vendorTransparent);
  const gateLocked = useWatchtowerStore((s) => s.gateLocked);
  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);
  const walkToZane = useWatchtowerStore((s) => s.walkToZane);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const setActiveMissionModal = useWatchtowerStore((s) => s.setActiveMissionModal);

  const chapters = getActiveDomainOneChapters(difficultyMode, userRole);
  const activeChapter = zaneBriefed && !domainComplete ? chapters[currentChapterIndex] : null;

  const handleZoneClick = (chapterIndex: number) => {
    if (!zaneBriefed) {
      walkToZane();
      setZaneIntroOpen(true);
      return;
    }
    if (chapterIndex > highestUnlockedIndex) {
      return; // Strictly locked until previous scenario is solved!
    }
    const targetChapter = chapters[chapterIndex];
    const isCurrent = currentChapterIndex === chapterIndex && !domainComplete;
    walkToChapter(chapterIndex);
    if (isCurrent || solvedChapters[targetChapter.id]) {
      setTimeout(() => {
        if (useWatchtowerStore.getState().currentChapterIndex === chapterIndex) {
          setActiveMissionModal(true);
        }
      }, 450);
    }
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Chapter 1: Boardroom Accountability Hologram (chaotic red/amber rings -> aligned cobalt crest!)
    if (ring1Ref.current && ring2Ref.current && ring3Ref.current) {
      if (charterEstablished) {
        ring1Ref.current.rotation.set(Math.PI / 2, 0, t * 0.6);
        ring2Ref.current.rotation.set(Math.PI / 2, 0, -t * 0.8);
        ring3Ref.current.rotation.set(Math.PI / 2, 0, t * 1.0);
      } else {
        ring1Ref.current.rotation.x += delta * 1.6;
        ring1Ref.current.rotation.y += delta * 1.1;
        ring2Ref.current.rotation.y -= delta * 1.9;
        ring2Ref.current.rotation.z += delta * 1.3;
        ring3Ref.current.rotation.x -= delta * 1.4;
        ring3Ref.current.rotation.z -= delta * 1.7;
      }
    }

    // Chapter 3: EU AI Act Risk Pyramid gentle rotation
    if (pyramidRef.current) {
      pyramidRef.current.rotation.y += delta * 0.55;
    }

    // Chapter 4: Vendor Black Box dissolves into glass wireframe when transparent!
    if (blackBoxRef.current) {
      const mat = blackBoxRef.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, vendorTransparent ? 0.14 : 0.9, 0.08);
      blackBoxRef.current.rotation.y += delta * (vendorTransparent ? 0.25 : 0.7);
    }
    if (vendorCoreRef.current) {
      vendorCoreRef.current.rotation.y -= delta * 0.8;
      vendorCoreRef.current.rotation.x += delta * 0.4;
    }

    // Chapter 5: Conformity Gate security barrier lowers flat & locks when gated!
    if (gateArmRef.current) {
      const targetAngle = gateLocked ? 0 : 1.15;
      gateArmRef.current.rotation.z = THREE.MathUtils.lerp(gateArmRef.current.rotation.z, targetAngle, 0.1);
    }
    if (scanBarRef.current) {
      scanBarRef.current.position.y = Math.sin(t * 2.5) * 0.95;
    }
  });

  return (
    <group>
      {/* ACTIVE OBJECTIVE BEACON — guides hands-on learners straight to the next problem */}
      {activeChapter && (
        <ActiveObjectiveBeacon
          position={activeChapter.beaconPos}
          stepNumber={activeChapter.stepNumber}
          label={activeChapter.zoneName}
        />
      )}

      {/* ===================================================================== */}
      {/* ZONE 1: BOARDROOM ACCOUNTABILITY & RACI HOLOGRAM (Chapter 1)          */}
      {/* ===================================================================== */}
      <group
        position={[0, 0.2, -3.8]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(0);
        }}
      >
        <Float speed={1.6} floatIntensity={0.18}>
          <mesh ref={ring1Ref}>
            <torusGeometry args={[0.92, 0.055, 14, 42]} />
            <meshStandardMaterial
              color={charterEstablished ? '#2563eb' : '#ef4444'}
              emissive={charterEstablished ? '#2563eb' : '#ef4444'}
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh ref={ring2Ref}>
            <torusGeometry args={[0.66, 0.045, 14, 36]} />
            <meshStandardMaterial
              color={charterEstablished ? '#0ea5e9' : '#f59e0b'}
              emissive={charterEstablished ? '#0ea5e9' : '#f59e0b'}
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh ref={ring3Ref}>
            <torusGeometry args={[0.4, 0.04, 12, 32]} />
            <meshStandardMaterial
              color={charterEstablished ? '#10b981' : '#f43f5e'}
              emissive={charterEstablished ? '#10b981' : '#f43f5e'}
              emissiveIntensity={0.95}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.24, 0]} />
            <meshStandardMaterial
              color={charterEstablished ? '#38bdf8' : '#ef4444'}
              emissive={charterEstablished ? '#38bdf8' : '#ef4444'}
              emissiveIntensity={1.1}
            />
          </mesh>
        </Float>

        <Html position={[0, 1.38, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(0);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              charterEstablished
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : 'bg-rose-600/95 text-white border-rose-300 animate-pulse'
            }`}
          >
            {charterEstablished ? '✓ 01 RACI CHARTER LIVE' : '⚠ 01 NO RACI ACCOUNTABILITY'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 2: WEST WING ROGUE SHADOW AI LAPTOP TERMINAL (Chapter 2)         */}
      {/* ===================================================================== */}
      <group
        position={[-10.8, -0.92, 2.4]}
        rotation={[0, 0.65, 0]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(1);
        }}
      >
        {/* Laptop base */}
        <mesh position={[0, 0.04, 0.1]} castShadow>
          <boxGeometry args={[0.76, 0.06, 0.52]} />
          <meshStandardMaterial color={shadowContained ? '#334155' : '#3b0764'} metalness={0.5} />
        </mesh>
        {/* Glowing laptop screen */}
        <mesh position={[0, 0.32, -0.14]} rotation={[-0.22, 0, 0]} castShadow>
          <boxGeometry args={[0.74, 0.48, 0.05]} />
          <meshStandardMaterial color={shadowContained ? '#1e293b' : '#4c1d95'} />
        </mesh>
        <mesh position={[0, 0.32, -0.11]} rotation={[-0.22, 0, 0]}>
          <planeGeometry args={[0.66, 0.4]} />
          <meshStandardMaterial
            color={shadowContained ? '#0ea5e9' : '#d946ef'}
            emissive={shadowContained ? '#0ea5e9' : '#d946ef'}
            emissiveIntensity={0.95}
          />
        </mesh>

        {/* Warning Triangle OR Emerald Sandbox Padlock Cage */}
        {!shadowContained ? (
          <Float speed={3} floatIntensity={0.2}>
            <mesh position={[0, 0.85, -0.05]}>
              <coneGeometry args={[0.18, 0.32, 3]} />
              <meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={1.3} />
            </mesh>
          </Float>
        ) : (
          <mesh position={[0, 0.34, 0]}>
            <boxGeometry args={[1.18, 0.96, 0.96]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.7} wireframe />
          </mesh>
        )}

        <Html position={[0, 1.48, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(1);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              shadowContained
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 1
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-fuchsia-600/95 text-white border-fuchsia-300 animate-pulse'
            }`}
          >
            {shadowContained
              ? '✓ 02 SHADOW AI SANDBOXED'
              : highestUnlockedIndex < 1
              ? '🔒 02 LOCKED · SOLVE STEP 1 FIRST'
              : '⚠ 02 ROGUE SHADOW AI LAPTOP'}
          </button>
        </Html>
      </group>

      {/* Siphon data beam flying out the West window when Shadow AI is uncontained! */}
      {!shadowContained && (
        <Line
          points={[
            new THREE.Vector3(-10.8, -0.5, 2.4),
            new THREE.Vector3(-14.2, 1.2, 2.2),
            new THREE.Vector3(-17.8, 2.4, 2.0),
          ]}
          color="#d946ef"
          lineWidth={2.8}
          dashed
          dashSize={0.4}
          gapSize={0.22}
        />
      )}

      {/* ===================================================================== */}
      {/* ZONE 3: EU AI ACT 4-TIER RISK PYRAMID HOLOGRAM BESIDE LAW DESK (Ch 3) */}
      {/* ===================================================================== */}
      <group
        position={[8.4, 0.1, 2.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(2);
        }}
      >
        <Float speed={1.4} floatIntensity={0.16}>
          <group ref={pyramidRef}>
            {/* Minimal Risk Base (Green) */}
            <mesh position={[0, -0.45, 0]}>
              <cylinderGeometry args={[0.62, 0.82, 0.24, 4]} />
              <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={0.45} />
            </mesh>
            {/* Limited Risk Tier (Blue) */}
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.42, 0.6, 0.24, 4]} />
              <meshStandardMaterial color="#0ea5e9" emissive="#0ea5e9" emissiveIntensity={0.5} />
            </mesh>
            {/* High-Risk Tier (Amber) */}
            <mesh position={[0, 0.09, 0]}>
              <cylinderGeometry args={[0.22, 0.4, 0.24, 4]} />
              <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.65} />
            </mesh>
            {/* Prohibited Apex (Crimson) */}
            <mesh position={[0, 0.36, 0]}>
              <coneGeometry args={[0.2, 0.28, 4]} />
              <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.95} />
            </mesh>
          </group>
        </Float>

        <Html position={[0, 1.05, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(2);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              euClassified
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 2
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-amber-500/95 text-white border-amber-200 animate-pulse'
            }`}
          >
            {euClassified
              ? '✓ 03 EU RISK TIERS CLASSIFIED'
              : highestUnlockedIndex < 2
              ? '🔒 03 LOCKED · SOLVE STEP 2 FIRST'
              : '⚖ 03 CLASSIFY EU AI ACT RISK'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 4: THIRD-PARTY VENDOR "BLACK BOX" MODEL (Chapter 4)              */}
      {/* ===================================================================== */}
      <group
        position={[10.4, 0.25, -4.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(3);
        }}
      >
        <Float speed={1.5} floatIntensity={0.18}>
          {/* Inner AI Model Core (revealed once Black Box becomes transparent!) */}
          <mesh ref={vendorCoreRef}>
            <icosahedronGeometry args={[0.58, 0]} />
            <meshPhysicalMaterial
              color={vendorTransparent ? '#0ea5e9' : '#6366f1'}
              emissive={vendorTransparent ? '#0ea5e9' : '#4f46e5'}
              emissiveIntensity={vendorTransparent ? 0.8 : 0.3}
              roughness={0.15}
              clearcoat={1}
            />
          </mesh>
          {/* Opaque Dark Black Box Cube that turns transparent on procurement sign-off! */}
          <mesh ref={blackBoxRef} castShadow>
            <boxGeometry args={[1.48, 1.48, 1.48]} />
            <meshPhysicalMaterial
              color={vendorTransparent ? '#38bdf8' : '#0f172a'}
              emissive={vendorTransparent ? '#0ea5e9' : '#312e81'}
              emissiveIntensity={vendorTransparent ? 0.3 : 0.25}
              transparent
              opacity={0.9}
              wireframe={vendorTransparent}
              roughness={0.3}
              metalness={0.45}
            />
          </mesh>
        </Float>

        <Html position={[0, 1.55, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(3);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              vendorTransparent
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 3
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-indigo-600/95 text-white border-indigo-300 animate-pulse'
            }`}
          >
            {vendorTransparent
              ? '✓ 04 VENDOR MODEL CARD VERIFIED'
              : highestUnlockedIndex < 3
              ? '🔒 04 LOCKED · SOLVE STEP 3 FIRST'
              : '■ 04 OPAQUE VENDOR BLACK BOX'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 5: TOWERING EU AI ACT CONFORMITY GATE ARCHWAY (Chapter 5)        */}
      {/* ===================================================================== */}
      <group
        position={[-4.2, 0.2, -7.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(4);
        }}
      >
        {/* Twin checkpoint towers */}
        <mesh position={[-1.25, -0.35, 0]} castShadow>
          <boxGeometry args={[0.32, 3.0, 0.48]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.35} roughness={0.22} />
        </mesh>
        <mesh position={[1.25, -0.35, 0]} castShadow>
          <boxGeometry args={[0.32, 3.0, 0.48]} />
          <meshStandardMaterial color="#f8fafc" metalness={0.35} roughness={0.22} />
        </mesh>
        {/* Regulatory Overhead Crown */}
        <mesh position={[0, 1.25, 0]} castShadow>
          <boxGeometry args={[2.86, 0.34, 0.52]} />
          <meshStandardMaterial
            color={gateLocked ? '#2563eb' : '#f59e0b'}
            emissive={gateLocked ? '#2563eb' : '#f59e0b'}
            emissiveIntensity={0.65}
          />
        </mesh>
        {/* Status Beacon Dome */}
        <mesh position={[0, 1.56, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color={gateLocked ? '#10b981' : '#f59e0b'}
            emissive={gateLocked ? '#10b981' : '#f59e0b'}
            emissiveIntensity={1.5}
          />
        </mesh>

        {/* Physical Security Barrier Arm */}
        <group ref={gateArmRef} position={[-1.06, -0.65, 0.28]}>
          <mesh position={[1.06, 0, 0]}>
            <boxGeometry args={[2.12, 0.14, 0.1]} />
            <meshStandardMaterial
              color={gateLocked ? '#2563eb' : '#f59e0b'}
              emissive={gateLocked ? '#3b82f6' : '#f59e0b'}
              emissiveIntensity={0.75}
            />
          </mesh>
        </group>

        {/* Holographic Inspection Shield when locked */}
        {gateLocked && (
          <group>
            <mesh position={[0, -0.25, 0]}>
              <planeGeometry args={[2.18, 2.65]} />
              <meshPhysicalMaterial
                color="#3b82f6"
                emissive="#2563eb"
                emissiveIntensity={0.5}
                transparent
                opacity={0.3}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh ref={scanBarRef} position={[0, 0, 0.04]}>
              <boxGeometry args={[2.15, 0.06, 0.06]} />
              <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.8} />
            </mesh>
          </group>
        )}

        <Html position={[0, 2.15, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(4);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              gateLocked
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 4
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-amber-500/95 text-white border-amber-200 animate-pulse'
            }`}
          >
            {gateLocked
              ? '✓ 05 CONFORMITY GATE LOCKED'
              : highestUnlockedIndex < 4
              ? '🔒 05 LOCKED · SOLVE STEP 4 FIRST'
              : '⚠ 05 RELEASE GATE OPEN'}
          </button>
        </Html>
      </group>
    </group>
  );
}
