import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { getActiveChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

function Floor89ObjectiveBeacon({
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
      ringRef.current.rotation.z += delta * 1.4;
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
        <meshBasicMaterial color="#0d9488" transparent opacity={0.8} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.04, 0.35, 4.2, 16]} />
        <meshBasicMaterial color="#2dd4bf" transparent opacity={0.18} />
      </mesh>
      <mesh ref={diamondRef} position={[0, 3.1, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#5eead4" emissive="#0d9488" emissiveIntensity={1.45} />
      </mesh>
      <Html position={[0, 3.75, 0]} center zIndexRange={[6, 0]}>
        <div className="rounded-full bg-teal-600 text-white border border-teal-200 px-3 py-1 text-[10.5px] font-extrabold tracking-wide whitespace-nowrap shadow-lg animate-bounce">
          ★ D2 STEP {stepNumber}: WALK HERE · {label}
        </div>
      </Html>
    </group>
  );
}

/** 5 Brand-New Interactive 3D Domain II Data Governance & Privacy Stations on Floor 89 */
export function DomainTwoStations() {
  const vaultCoreRef = useRef<THREE.Mesh>(null);
  const vaultRingRef = useRef<THREE.Mesh>(null);
  const scrubberDotsRef = useRef<THREE.Group>(null);
  const lineagePrismRef = useRef<THREE.Group>(null);
  const globeRef = useRef<THREE.Group>(null);
  const gateArmRef = useRef<THREE.Group>(null);
  const scanBarRef = useRef<THREE.Mesh>(null);

  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const solvedChapters = useWatchtowerStore((s) => s.solvedChapters);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);

  const vaultLawful = useWatchtowerStore((s) => s.vaultLawful);
  const piiScrubbed = useWatchtowerStore((s) => s.piiScrubbed);
  const lineageVerified = useWatchtowerStore((s) => s.lineageVerified);
  const transfersCompliant = useWatchtowerStore((s) => s.transfersCompliant);
  const dataGateLocked = useWatchtowerStore((s) => s.dataGateLocked);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);

  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);
  const walkToZane = useWatchtowerStore((s) => s.walkToZane);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const setActiveMissionModal = useWatchtowerStore((s) => s.setActiveMissionModal);

  const chapters = getActiveChapters(2, difficultyMode, userRole);
  const activeChapter = zaneBriefed && !domainComplete ? chapters[currentChapterIndex] : null;

  const handleZoneClick = (chapterIndex: number) => {
    if (!zaneBriefed) {
      walkToZane();
      setZaneIntroOpen(true);
      return;
    }
    if (chapterIndex > highestUnlockedIndex) return;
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
    if (vaultCoreRef.current) {
      vaultCoreRef.current.rotation.y += delta * (vaultLawful ? 0.55 : 1.5);
    }
    if (vaultRingRef.current) {
      vaultRingRef.current.rotation.z += delta * 0.9;
      vaultRingRef.current.rotation.x = vaultLawful ? Math.PI / 2 : Math.sin(t) * 0.65;
    }
    if (scrubberDotsRef.current) {
      scrubberDotsRef.current.children.forEach((dot, idx) => {
        const cyc = (t * 0.75 + idx * 0.24) % 1;
        dot.position.y = -0.45 + cyc * 1.15;
      });
    }
    if (lineagePrismRef.current) {
      lineagePrismRef.current.rotation.y += delta * 0.7;
    }
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.45;
    }
    if (gateArmRef.current) {
      const targetAngle = dataGateLocked ? 0 : 1.15;
      gateArmRef.current.rotation.z = THREE.MathUtils.lerp(gateArmRef.current.rotation.z, targetAngle, 0.1);
    }
    if (scanBarRef.current) {
      scanBarRef.current.position.y = Math.sin(t * 2.5) * 0.95;
    }
  });

  return (
    <group>
      {activeChapter && (
        <Floor89ObjectiveBeacon
          position={activeChapter.beaconPos}
          stepNumber={activeChapter.stepNumber}
          label={activeChapter.zoneName}
        />
      )}

      {/* ===================================================================== */}
      {/* ZONE 1: DATA VAULT & CONSENT ROTUNDA CORE (Domain II Case 1)          */}
      {/* ===================================================================== */}
      <group
        position={[0, 0.28, -3.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(0);
        }}
      >
        <Float speed={1.5} floatIntensity={0.16}>
          <mesh ref={vaultCoreRef}>
            <cylinderGeometry args={[0.45, 0.45, 0.95, 8]} />
            <meshPhysicalMaterial
              color={vaultLawful ? '#10b981' : '#f59e0b'}
              emissive={vaultLawful ? '#10b981' : '#f59e0b'}
              emissiveIntensity={0.65}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh ref={vaultRingRef}>
            <torusGeometry args={[0.98, 0.055, 14, 44]} />
            <meshStandardMaterial
              color={vaultLawful ? '#2dd4bf' : '#fb923c'}
              emissive={vaultLawful ? '#14b8a6' : '#f97316'}
              emissiveIntensity={0.95}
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
              vaultLawful
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : 'bg-amber-600/95 text-white border-amber-200 animate-pulse'
            }`}
          >
            {vaultLawful ? '✓ 01 LAWFUL BASIS & CONSENT VERIFIED' : '⚠ 01 DATA VAULT CONSENT CHECK'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 2: PII & HIPAA GLASS SCRUBBER TUBES (Domain II Case 2)           */}
      {/* ===================================================================== */}
      <group
        position={[-10.8, -0.35, 2.4]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(1);
        }}
      >
        {[-0.55, 0, 0.55].map((tx, idx) => (
          <group key={idx} position={[tx, 0.2, 0]}>
            <mesh>
              <cylinderGeometry args={[0.16, 0.16, 1.25, 18]} />
              <meshPhysicalMaterial
                color={piiScrubbed ? '#a7f3d0' : '#fecdd3'}
                transparent
                opacity={0.34}
                roughness={0.08}
              />
            </mesh>
            <mesh position={[0, -0.64, 0]}>
              <cylinderGeometry args={[0.2, 0.22, 0.1, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.7} />
            </mesh>
            <mesh position={[0, 0.64, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.1, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.7} />
            </mesh>
          </group>
        ))}
        {/* Rising PII / Clean Data Particles inside the 3 Scrubber Columns */}
        <group ref={scrubberDotsRef} position={[0, 0.2, 0]}>
          {[-0.55, 0, 0.55, -0.55, 0, 0.55].map((tx, idx) => (
            <mesh key={idx} position={[tx, 0, 0]}>
              <sphereGeometry args={[0.075, 10, 10]} />
              <meshStandardMaterial
                color={piiScrubbed ? '#10b981' : '#f43f5e'}
                emissive={piiScrubbed ? '#34d399' : '#f43f5e'}
                emissiveIntensity={1.4}
              />
            </mesh>
          ))}
        </group>

        <Html position={[0, 1.48, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(1);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              piiScrubbed
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 1
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-rose-600/95 text-white border-rose-300 animate-pulse'
            }`}
          >
            {piiScrubbed
              ? '✓ 02 HIPAA 18-ID & DICOM SCRUBBED'
              : highestUnlockedIndex < 1
              ? '🔒 02 LOCKED · SOLVE STEP 1 FIRST'
              : '⚠ 02 RAW PII / PHI IN SCRUBBER'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 3: DATA LINEAGE & COPYRIGHT PRISM (Domain II Case 3)             */}
      {/* ===================================================================== */}
      <group
        position={[8.4, 0.18, 2.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(2);
        }}
      >
        <Float speed={1.5} floatIntensity={0.16}>
          <group ref={lineagePrismRef}>
            <mesh>
              <octahedronGeometry args={[0.62, 0]} />
              <meshPhysicalMaterial
                color={lineageVerified ? '#14b8a6' : '#0284c7'}
                emissive={lineageVerified ? '#2dd4bf' : '#38bdf8'}
                emissiveIntensity={0.65}
                roughness={0.12}
                transparent
                opacity={0.86}
              />
            </mesh>
            <mesh>
              <octahedronGeometry args={[0.78, 0]} />
              <meshStandardMaterial
                color={lineageVerified ? '#5eead4' : '#7dd3fc'}
                emissive={lineageVerified ? '#2dd4bf' : '#38bdf8'}
                emissiveIntensity={0.75}
                wireframe
              />
            </mesh>
          </group>
        </Float>
        <Html position={[0, 1.15, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(2);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              lineageVerified
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 2
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-sky-600/95 text-white border-sky-200 animate-pulse'
            }`}
          >
            {lineageVerified
              ? '✓ 03 PROVENANCE & SYNTHETIC VERIFIED'
              : highestUnlockedIndex < 2
              ? '🔒 03 LOCKED · SOLVE STEP 2 FIRST'
              : '📜 03 SCRAPING & LINEAGE AUDIT'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 4: HOLOGRAPHIC CROSS-BORDER EARTH GLOBE (Domain II Case 4)       */}
      {/* ===================================================================== */}
      <group
        position={[10.4, 0.32, -4.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(3);
        }}
      >
        <Float speed={1.4} floatIntensity={0.15}>
          <group ref={globeRef}>
            <mesh>
              <sphereGeometry args={[0.68, 22, 18]} />
              <meshStandardMaterial
                color={transfersCompliant ? '#0f766e' : '#1e3a5f'}
                emissive={transfersCompliant ? '#14b8a6' : '#0284c7'}
                emissiveIntensity={0.45}
                roughness={0.35}
              />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.71, 14, 12]} />
              <meshStandardMaterial
                color={transfersCompliant ? '#5eead4' : '#38bdf8'}
                emissive={transfersCompliant ? '#2dd4bf' : '#38bdf8'}
                emissiveIntensity={0.6}
                wireframe
              />
            </mesh>
            {/* Cross-Border Transfer Orbit Arcs */}
            <mesh rotation={[0.6, 0.4, 0]}>
              <torusGeometry args={[0.92, 0.025, 10, 42]} />
              <meshStandardMaterial
                color={transfersCompliant ? '#10b981' : '#f59e0b'}
                emissive={transfersCompliant ? '#34d399' : '#f59e0b'}
                emissiveIntensity={1.4}
              />
            </mesh>
            <mesh rotation={[-0.7, -0.5, 0.4]}>
              <torusGeometry args={[0.88, 0.022, 10, 42]} />
              <meshStandardMaterial
                color={transfersCompliant ? '#2dd4bf' : '#fb923c'}
                emissive={transfersCompliant ? '#5eead4' : '#f97316'}
                emissiveIntensity={1.2}
              />
            </mesh>
          </group>
        </Float>
        <Html position={[0, 1.55, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(3);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              transfersCompliant
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 3
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-amber-600/95 text-white border-amber-200 animate-pulse'
            }`}
          >
            {transfersCompliant
              ? '✓ 04 CROSS-BORDER & ART. 22 COMPLIANT'
              : highestUnlockedIndex < 3
              ? '🔒 04 LOCKED · SOLVE STEP 3 FIRST'
              : '🌍 04 UNVETTED GLOBAL DATA BRIDGE'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 5: EU AI ACT ART. 10 DATA QUALITY & RETENTION GATE (Case 5)      */}
      {/* ===================================================================== */}
      <group
        position={[-4.2, 0.2, -7.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(4);
        }}
      >
        <mesh position={[-1.25, -0.35, 0]} castShadow>
          <boxGeometry args={[0.32, 3.0, 0.48]} />
          <meshStandardMaterial color="#f0fdfa" metalness={0.3} roughness={0.22} />
        </mesh>
        <mesh position={[1.25, -0.35, 0]} castShadow>
          <boxGeometry args={[0.32, 3.0, 0.48]} />
          <meshStandardMaterial color="#f0fdfa" metalness={0.3} roughness={0.22} />
        </mesh>
        <mesh position={[0, 1.25, 0]} castShadow>
          <boxGeometry args={[2.86, 0.34, 0.52]} />
          <meshStandardMaterial
            color={dataGateLocked ? '#0d9488' : '#f59e0b'}
            emissive={dataGateLocked ? '#14b8a6' : '#f59e0b'}
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh position={[0, 1.56, 0]}>
          <sphereGeometry args={[0.18, 16, 16]} />
          <meshStandardMaterial
            color={dataGateLocked ? '#10b981' : '#f59e0b'}
            emissive={dataGateLocked ? '#10b981' : '#f59e0b'}
            emissiveIntensity={1.5}
          />
        </mesh>
        <group ref={gateArmRef} position={[-1.06, -0.65, 0.28]}>
          <mesh position={[1.06, 0, 0]}>
            <boxGeometry args={[2.12, 0.14, 0.1]} />
            <meshStandardMaterial
              color={dataGateLocked ? '#14b8a6' : '#f59e0b'}
              emissive={dataGateLocked ? '#2dd4bf' : '#f59e0b'}
              emissiveIntensity={0.75}
            />
          </mesh>
        </group>
        {dataGateLocked && (
          <group>
            <mesh position={[0, -0.25, 0]}>
              <planeGeometry args={[2.18, 2.65]} />
              <meshPhysicalMaterial
                color="#14b8a6"
                emissive="#0d9488"
                emissiveIntensity={0.5}
                transparent
                opacity={0.3}
                side={THREE.DoubleSide}
              />
            </mesh>
            <mesh ref={scanBarRef} position={[0, 0, 0.04]}>
              <boxGeometry args={[2.15, 0.06, 0.06]} />
              <meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={1.8} />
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
              dataGateLocked
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex < 4
                ? 'bg-slate-800/90 text-slate-300 border-slate-600 cursor-not-allowed'
                : 'bg-amber-500/95 text-white border-amber-200 animate-pulse'
            }`}
          >
            {dataGateLocked
              ? '✓ 05 ART. 10 DATA GATE LOCKED'
              : highestUnlockedIndex < 4
              ? '🔒 05 LOCKED · SOLVE STEP 4 FIRST'
              : '⚠ 05 DATA QUALITY GATE OPEN'}
          </button>
        </Html>
      </group>
    </group>
  );
}
