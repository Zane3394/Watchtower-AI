import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { getActiveChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

function Floor90ObjectiveBeacon({
  position,
  stepNumber,
  label,
}: {
  position: [number, number, number];
  stepNumber: number;
  label: string;
}) {
  const ringRef = useRef<THREE.Mesh>(null);
  const diamondRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 1.45;
      ringRef.current.scale.setScalar(1 + Math.sin(t * 3.4) * 0.09);
    }
    if (diamondRef.current) {
      diamondRef.current.rotation.y += delta * 2.1;
      diamondRef.current.position.y = 3.1 + Math.sin(t * 3.6) * 0.2;
    }
  });

  return (
    <group position={[position[0], -1.62, position[2]]}>
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]}>
        <ringGeometry args={[1.55, 1.82, 48]} />
        <meshBasicMaterial color="#d97706" transparent opacity={0.82} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.04, 0.35, 4.2, 16]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.18} />
      </mesh>
      <mesh ref={diamondRef} position={[0, 3.1, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#fde68a" emissive="#d97706" emissiveIntensity={1.5} />
      </mesh>
      <Html position={[0, 3.75, 0]} center zIndexRange={[6, 0]}>
        <div className="rounded-full bg-amber-600 text-white border border-amber-200 px-3 py-1 text-[10.5px] font-extrabold tracking-wide whitespace-nowrap shadow-lg animate-bounce">
          ★ D3 STEP {stepNumber}: WALK HERE · {label}
        </div>
      </Html>
    </group>
  );
}

/** 5 Brand-New Interactive 3D Domain III AI Safety & Testing Foundry Stations on Floor 90 */
export function DomainThreeStations() {
  const foundryCoreRef = useRef<THREE.Group>(null);
  const fairnessBarsRef = useRef<THREE.Group>(null);
  const shieldMeshRef = useRef<THREE.Mesh>(null);
  const xaiNodesRef = useRef<THREE.Group>(null);
  const gateArmRef = useRef<THREE.Group>(null);
  const scanBeamRef = useRef<THREE.Mesh>(null);

  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);

  const architectureVerified = useWatchtowerStore((s) => s.architectureVerified);
  const fairnessAudited = useWatchtowerStore((s) => s.fairnessAudited);
  const redTeamHardened = useWatchtowerStore((s) => s.redTeamHardened);
  const xaiOversightReady = useWatchtowerStore((s) => s.xaiOversightReady);
  const deployGateLocked = useWatchtowerStore((s) => s.deployGateLocked);

  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);
  const walkToZane = useWatchtowerStore((s) => s.walkToZane);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const setActiveMissionModal = useWatchtowerStore((s) => s.setActiveMissionModal);

  const chapters = getActiveChapters(3, difficultyMode, userRole);
  const activeChapter =
    zaneBriefed && !domainComplete ? chapters[Math.min(currentChapterIndex, highestUnlockedIndex)] : null;

  const handleZoneClick = (idx: number) => {
    if (!zaneBriefed) {
      walkToZane();
      setZaneIntroOpen(true);
      return;
    }
    if (idx > highestUnlockedIndex) {
      return;
    }
    useWatchtowerStore.setState({ currentChapterIndex: idx });
    walkToChapter(idx);
    setTimeout(() => setActiveMissionModal(true), 280);
  };

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (foundryCoreRef.current) {
      foundryCoreRef.current.rotation.y += delta * 0.65;
    }

    // Fairness Prism Bars: skewed red/amber when biased -> balanced emerald parity bars once audited!
    if (fairnessBarsRef.current) {
      const targetHeights = fairnessAudited ? [1.05, 1.02, 1.06, 1.0] : [1.32, 0.58, 1.24, 0.52];
      fairnessBarsRef.current.children.forEach((child, idx) => {
        const targetH = targetHeights[idx] + Math.sin(t * 2.4 + idx) * 0.04;
        child.scale.y = THREE.MathUtils.lerp(child.scale.y, targetH, 0.08);
        child.position.y = (child.scale.y * 0.9) / 2;
      });
    }

    if (shieldMeshRef.current) {
      shieldMeshRef.current.rotation.y -= delta * 0.9;
      shieldMeshRef.current.rotation.x = Math.sin(t * 1.4) * 0.16;
    }

    if (xaiNodesRef.current) {
      xaiNodesRef.current.rotation.y += delta * 0.52;
    }

    if (gateArmRef.current) {
      const targetAngle = deployGateLocked ? 0 : 1.15;
      gateArmRef.current.rotation.z = THREE.MathUtils.lerp(gateArmRef.current.rotation.z, targetAngle, 0.1);
    }

    if (scanBeamRef.current) {
      scanBeamRef.current.position.y = Math.sin(t * 2.6) * 0.95;
    }
  });

  return (
    <group>
      {activeChapter && (
        <Floor90ObjectiveBeacon
          position={activeChapter.beaconPos}
          stepNumber={activeChapter.stepNumber}
          label={activeChapter.zoneName}
        />
      )}

      {/* ===================================================================== */}
      {/* ZONE 1: MODEL FOUNDRY & ANNEX IV BLUEPRINT CORE (Domain III Case 1)   */}
      {/* ===================================================================== */}
      <group
        position={[0, 0.32, -3.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(0);
        }}
      >
        <Float speed={1.6} floatIntensity={0.18}>
          <group ref={foundryCoreRef}>
            {/* Multi-layer Neural Architecture Core */}
            <mesh>
              <dodecahedronGeometry args={[0.52, 0]} />
              <meshPhysicalMaterial
                color={architectureVerified ? '#10b981' : '#f59e0b'}
                emissive={architectureVerified ? '#10b981' : '#ea580c'}
                emissiveIntensity={0.75}
                roughness={0.18}
                clearcoat={1}
              />
            </mesh>
            {/* Outer Orbital Gyroscope Rings representing 10^25 FLOPs Compute Tier */}
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[0.96, 0.042, 12, 42]} />
              <meshStandardMaterial
                color={architectureVerified ? '#34d399' : '#fbbf24'}
                emissive={architectureVerified ? '#059669' : '#d97706'}
                emissiveIntensity={0.95}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[1.14, 0.032, 12, 42]} />
              <meshStandardMaterial color="#c2743b" metalness={0.86} roughness={0.2} />
            </mesh>
          </group>
        </Float>
        <Html position={[0, 1.48, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(0);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              architectureVerified
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : 'bg-amber-600/95 text-white border-amber-200 animate-pulse'
            }`}
          >
            {architectureVerified ? '✓ 01 ANNEX IV & GPAI VERIFIED' : '⚠ 01 MODEL FOUNDRY BLUEPRINT'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 2: BIAS & FAIRNESS PRISM BAR ANALYZER (Domain III Case 2)        */}
      {/* ===================================================================== */}
      <group
        position={[-10.8, -0.68, 2.4]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(1);
        }}
      >
        {/* 4 Animated Subgroup Fairness Bars (Skewed Red/Amber -> Balanced Emerald 80%+ Rule!) */}
        <group ref={fairnessBarsRef}>
          {[-0.6, -0.2, 0.2, 0.6].map((bx, idx) => (
            <mesh key={idx} position={[bx, 0.45, 0]}>
              <boxGeometry args={[0.24, 0.9, 0.24]} />
              <meshPhysicalMaterial
                color={fairnessAudited ? '#10b981' : idx % 2 === 0 ? '#f59e0b' : '#ef4444'}
                emissive={fairnessAudited ? '#059669' : idx % 2 === 0 ? '#d97706' : '#dc2626'}
                emissiveIntensity={0.75}
                roughness={0.16}
                clearcoat={0.8}
              />
            </mesh>
          ))}
        </group>
        {/* Horizontal 80% (4/5ths) Parity Reference Laser Bar */}
        <mesh position={[0, 0.92, 0]}>
          <boxGeometry args={[1.65, 0.035, 0.035]} />
          <meshStandardMaterial
            color={fairnessAudited ? '#34d399' : '#fca5a5'}
            emissive={fairnessAudited ? '#10b981' : '#ef4444'}
            emissiveIntensity={1.4}
          />
        </mesh>
        <Html position={[0, 1.85, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(1);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              fairnessAudited
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 1
                ? 'bg-rose-600/95 text-white border-rose-300 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {fairnessAudited
              ? '✓ 02 FAIRNESS PARITY RESTORED'
              : highestUnlockedIndex >= 1
              ? '⚠ 02 PROXY BIAS DETECTED (65%)'
              : '🔒 02 FAIRNESS PRISM LAB'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 3: RED-TEAMING & ADVERSARIAL SHIELD SANDBOX (Domain III Case 3)  */}
      {/* ===================================================================== */}
      <group
        position={[10.4, 0.15, 4.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(2);
        }}
      >
        <Float speed={1.9} floatIntensity={0.2}>
          <mesh ref={shieldMeshRef}>
            <icosahedronGeometry args={[0.58, 1]} />
            <meshStandardMaterial
              color={redTeamHardened ? '#10b981' : '#ef4444'}
              emissive={redTeamHardened ? '#059669' : '#dc2626'}
              emissiveIntensity={0.85}
              wireframe
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.32, 0]} />
            <meshPhysicalMaterial
              color={redTeamHardened ? '#34d399' : '#f97316'}
              emissive={redTeamHardened ? '#10b981' : '#ea580c'}
              emissiveIntensity={0.9}
              roughness={0.14}
            />
          </mesh>
        </Float>
        <Html position={[0, 1.38, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(2);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              redTeamHardened
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 2
                ? 'bg-rose-600/95 text-white border-rose-300 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {redTeamHardened
              ? '✓ 03 RED-TEAM SANDBOX HARDENED'
              : highestUnlockedIndex >= 2
              ? '⚠ 03 PROMPT INJECTION BREACH'
              : '🔒 03 RED-TEAM SECURITY CHAMBER'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 4: EXPLAINABILITY (SHAP/LIME) & HUMAN OVERSIGHT (Domain III C4)  */}
      {/* ===================================================================== */}
      <group
        position={[10.4, 0.25, -4.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(3);
        }}
      >
        {/* Floating Transparent Glass XAI Decision-Tree Constellation */}
        <group ref={xaiNodesRef}>
          {/* Root Prediction Sphere */}
          <mesh position={[0, 0.45, 0]}>
            <sphereGeometry args={[0.24, 18, 18]} />
            <meshPhysicalMaterial
              color={xaiOversightReady ? '#10b981' : '#fbbf24'}
              emissive={xaiOversightReady ? '#059669' : '#d97706'}
              emissiveIntensity={0.85}
              roughness={0.15}
            />
          </mesh>
          {/* 3 Local Feature-Importance Nodes (SHAP/LIME Factors) */}
          {[
            [-0.55, -0.18, 0.35],
            [0.55, -0.18, 0.35],
            [0, -0.22, -0.58],
          ].map(([nx, ny, nz], i) => (
            <group key={i}>
              <mesh position={[nx, ny, nz]}>
                <sphereGeometry args={[0.14, 14, 14]} />
                <meshStandardMaterial
                  color={xaiOversightReady ? '#34d399' : '#94a3b8'}
                  emissive={xaiOversightReady ? '#10b981' : '#f59e0b'}
                  emissiveIntensity={xaiOversightReady ? 1.1 : 0.35}
                />
              </mesh>
              <mesh position={[nx / 2, (ny + 0.45) / 2, nz / 2]} rotation={[0.45, i * 2.1, 0.45]}>
                <cylinderGeometry args={[0.02, 0.02, 0.72, 8]} />
                <meshStandardMaterial
                  color={xaiOversightReady ? '#6ee7b7' : '#fbbf24'}
                  emissive={xaiOversightReady ? '#10b981' : '#d97706'}
                  emissiveIntensity={0.65}
                />
              </mesh>
            </group>
          ))}
        </group>
        <Html position={[0, 1.38, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(3);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              xaiOversightReady
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 3
                ? 'bg-amber-600/95 text-white border-amber-200 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {xaiOversightReady
              ? '✓ 04 XAI & ART. 14 OVERSIGHT ACTIVE'
              : highestUnlockedIndex >= 3
              ? '⚠ 04 AUTOMATION BIAS ALERT'
              : '🔒 04 EXPLAINABILITY & XAI DESK'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 5: PRE-DEPLOYMENT SAFETY GATE & KILL SWITCH (Domain III Case 5)  */}
      {/* ===================================================================== */}
      <group
        position={[-4.2, -1.66, -7.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(4);
        }}
      >
        {[-1.25, 1.25].map((px) => (
          <mesh key={px} position={[px, 1.55, 0]} castShadow>
            <boxGeometry args={[0.32, 3.1, 0.36]} />
            <meshStandardMaterial color="#27272a" metalness={0.75} roughness={0.24} />
          </mesh>
        ))}
        <mesh position={[0, 3.05, 0]} castShadow>
          <boxGeometry args={[2.9, 0.28, 0.42]} />
          <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
        </mesh>
        <mesh ref={scanBeamRef} position={[0, 1.5, 0]}>
          <boxGeometry args={[2.22, 0.06, 0.08]} />
          <meshStandardMaterial
            color={deployGateLocked ? '#34d399' : '#f97316'}
            emissive={deployGateLocked ? '#10b981' : '#ea580c'}
            emissiveIntensity={1.65}
          />
        </mesh>
        <group ref={gateArmRef} position={[-1.1, 1.15, 0.22]}>
          <mesh position={[1.1, 0, 0]}>
            <boxGeometry args={[2.2, 0.14, 0.09]} />
            <meshStandardMaterial
              color={deployGateLocked ? '#10b981' : '#ef4444'}
              emissive={deployGateLocked ? '#059669' : '#dc2626'}
              emissiveIntensity={0.85}
            />
          </mesh>
        </group>

        <Html position={[0, 3.65, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(4);
            }}
            className={`rounded-full px-3 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              deployGateLocked
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 4
                ? 'bg-amber-600/95 text-white border-amber-200 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {deployGateLocked
              ? '✓ 05 SHADOW MODE & KILL SWITCH LOCKED'
              : highestUnlockedIndex >= 4
              ? '⚠ 05 PRE-DEPLOY SAFETY GATE OPEN'
              : '🔒 05 PRE-DEPLOY SAFETY GATE'}
          </button>
        </Html>
      </group>
    </group>
  );
}
