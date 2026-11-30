import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';
import { getActiveChapters, useWatchtowerStore } from '../../store/useWatchtowerStore';

function Floor91ObjectiveBeacon({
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
        <meshBasicMaterial color="#818cf8" transparent opacity={0.85} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 2.1, 0]}>
        <cylinderGeometry args={[0.04, 0.35, 4.2, 16]} />
        <meshBasicMaterial color="#c7d2fe" transparent opacity={0.2} />
      </mesh>
      <mesh ref={diamondRef} position={[0, 3.1, 0]}>
        <octahedronGeometry args={[0.24, 0]} />
        <meshStandardMaterial color="#fde68a" emissive="#818cf8" emissiveIntensity={1.5} />
      </mesh>
      <Html position={[0, 3.75, 0]} center zIndexRange={[6, 0]}>
        <div className="rounded-full bg-indigo-600 text-white border border-indigo-200 px-3 py-1 text-[10.5px] font-extrabold tracking-wide whitespace-nowrap shadow-lg animate-bounce">
          ✦ D4 STEP {stepNumber}: WALK HERE · {label}
        </div>
      </Html>
    </group>
  );
}

/** 5 Brand-New Interactive 3D Domain IV Starlight Observatory Stations on Floor 91 */
export function DomainFourStations() {
  const orreryOuterRef = useRef<THREE.Mesh>(null);
  const orreryInnerRef = useRef<THREE.Mesh>(null);
  const incidentHandRef = useRef<THREE.Mesh>(null);
  const auditSealRef = useRef<THREE.Group>(null);
  const changeRingsRef = useRef<THREE.Group>(null);
  const gateArmRef = useRef<THREE.Group>(null);
  const scanBeamRef = useRef<THREE.Mesh>(null);

  const currentChapterIndex = useWatchtowerStore((s) => s.currentChapterIndex);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);
  const highestUnlockedIndex = useWatchtowerStore((s) => s.highestUnlockedIndex);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);

  const postMarketActive = useWatchtowerStore((s) => s.postMarketActive);
  const incidentReady = useWatchtowerStore((s) => s.incidentReady);
  const auditCertified = useWatchtowerStore((s) => s.auditCertified);
  const changeControlled = useWatchtowerStore((s) => s.changeControlled);
  const decommissionLocked = useWatchtowerStore((s) => s.decommissionLocked);

  const walkToChapter = useWatchtowerStore((s) => s.walkToChapter);
  const walkToZane = useWatchtowerStore((s) => s.walkToZane);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const setActiveMissionModal = useWatchtowerStore((s) => s.setActiveMissionModal);

  const chapters = getActiveChapters(4, difficultyMode, userRole);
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

    if (orreryOuterRef.current) {
      orreryOuterRef.current.rotation.y += delta * 0.55;
      orreryOuterRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.8) * 0.14;
    }
    if (orreryInnerRef.current) {
      orreryInnerRef.current.rotation.z -= delta * 0.9;
    }
    if (incidentHandRef.current) {
      incidentHandRef.current.rotation.z -= delta * (incidentReady ? 0.5 : 2.8);
    }
    if (auditSealRef.current) {
      auditSealRef.current.rotation.y += delta * 0.65;
    }
    if (changeRingsRef.current) {
      changeRingsRef.current.rotation.y -= delta * 0.72;
      changeRingsRef.current.rotation.x = Math.sin(t * 1.1) * 0.25;
    }
    if (gateArmRef.current) {
      const targetAngle = decommissionLocked ? 0 : 1.15;
      gateArmRef.current.rotation.z = THREE.MathUtils.lerp(gateArmRef.current.rotation.z, targetAngle, 0.1);
    }
    if (scanBeamRef.current) {
      scanBeamRef.current.position.y = Math.sin(t * 2.4) * 0.95;
    }
  });

  return (
    <group>
      {activeChapter && (
        <Floor91ObjectiveBeacon
          position={activeChapter.beaconPos}
          stepNumber={activeChapter.stepNumber}
          label={activeChapter.zoneName}
        />
      )}

      {/* ===================================================================== */}
      {/* ZONE 1: POST-MARKET TELEMETRY CELESTIAL ORRERY (Domain IV Case 1)     */}
      {/* ===================================================================== */}
      <group
        position={[0, 0.38, -3.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(0);
        }}
      >
        <Float speed={1.5} floatIntensity={0.16}>
          {/* Central Luminous Star Core */}
          <mesh>
            <sphereGeometry args={[0.38, 24, 24]} />
            <meshPhysicalMaterial
              color={postMarketActive ? '#10b981' : '#818cf8'}
              emissive={postMarketActive ? '#059669' : '#6366f1'}
              emissiveIntensity={0.95}
              roughness={0.12}
              clearcoat={1}
            />
          </mesh>
          {/* Astrolabe Champagne-Gold Telemetry Rings */}
          <mesh ref={orreryOuterRef}>
            <torusGeometry args={[1.08, 0.04, 14, 52]} />
            <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.18} />
          </mesh>
          <mesh ref={orreryInnerRef} rotation={[Math.PI / 2, 0.4, 0]}>
            <torusGeometry args={[0.76, 0.032, 12, 42]} />
            <meshStandardMaterial
              color={postMarketActive ? '#34d399' : '#fde68a'}
              emissive={postMarketActive ? '#10b981' : '#f59e0b'}
              emissiveIntensity={0.9}
            />
          </mesh>
        </Float>
        <Html position={[0, 1.52, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(0);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              postMarketActive
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : 'bg-indigo-600/95 text-white border-indigo-200 animate-pulse'
            }`}
          >
            {postMarketActive ? '✓ 01 POST-MARKET TELEMETRY LIVE' : '⚠ 01 TELEMETRY DOME SHUTOFF'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 2: INCIDENT COMMAND & STATUTORY CLOCK DIAL (Domain IV Case 2)    */}
      {/* ===================================================================== */}
      <group
        position={[-10.8, 0.15, 2.4]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(1);
        }}
      >
        {/* Holographic Art. 73 / 72-Hr Incident Clock Ring */}
        <mesh>
          <torusGeometry args={[0.62, 0.055, 14, 42]} />
          <meshStandardMaterial
            color={incidentReady ? '#10b981' : '#ef4444'}
            emissive={incidentReady ? '#059669' : '#dc2626'}
            emissiveIntensity={1.0}
          />
        </mesh>
        <mesh>
          <circleGeometry args={[0.56, 32]} />
          <meshPhysicalMaterial
            color={incidentReady ? '#064e3b' : '#450a0a'}
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* Spinning Clock Hand */}
        <mesh ref={incidentHandRef} position={[0, 0, 0.04]}>
          <boxGeometry args={[0.055, 0.46, 0.03]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive={incidentReady ? '#34d399' : '#fbbf24'}
            emissiveIntensity={1.4}
          />
        </mesh>
        <Html position={[0, 1.18, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(1);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              incidentReady
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 1
                ? 'bg-rose-600/95 text-white border-rose-300 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {incidentReady
              ? '✓ 02 ART. 73 & 72H CLOCKS FILED'
              : highestUnlockedIndex >= 1
              ? '⚠ 02 DUAL-CLOCK INCIDENT ALERT'
              : '🔒 02 INCIDENT COMMAND ROOM'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 3: INDEPENDENT AUDIT & 6-MO LOG VAULT (Domain IV Case 3)         */}
      {/* ===================================================================== */}
      <group
        position={[10.4, 0.15, 4.2]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(2);
        }}
      >
        <Float speed={1.7} floatIntensity={0.18}>
          <group ref={auditSealRef}>
            {/* Crystal Evidence Pillar */}
            <mesh>
              <cylinderGeometry args={[0.38, 0.38, 0.88, 6]} />
              <meshPhysicalMaterial
                color={auditCertified ? '#10b981' : '#818cf8'}
                emissive={auditCertified ? '#059669' : '#4f46e5'}
                emissiveIntensity={0.75}
                roughness={0.14}
                clearcoat={1}
              />
            </mesh>
            {/* Champagne-Gold ISO 42001 Certification Halo */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.68, 0.04, 12, 36]} />
              <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.18} />
            </mesh>
          </group>
        </Float>
        <Html position={[0, 1.38, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(2);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              auditCertified
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 2
                ? 'bg-indigo-600/95 text-white border-indigo-200 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {auditCertified
              ? '✓ 03 AUDIT & 6-MO LOGS CERTIFIED'
              : highestUnlockedIndex >= 2
              ? '⚠ 03 SELF-AUDIT & LOG GAP'
              : '🔒 03 INDEPENDENT AUDIT VAULT'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 4: CHANGE CONTROL & ART. 25 MODIFICATION HUB (Domain IV Case 4)  */}
      {/* ===================================================================== */}
      <group
        position={[10.4, 0.28, -4.6]}
        onClick={(e) => {
          e.stopPropagation();
          handleZoneClick(3);
        }}
      >
        <group ref={changeRingsRef}>
          <mesh>
            <torusGeometry args={[0.62, 0.048, 12, 36]} />
            <meshStandardMaterial
              color={changeControlled ? '#10b981' : '#f59e0b'}
              emissive={changeControlled ? '#059669' : '#d97706'}
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.62, 0.048, 12, 36]} />
            <meshStandardMaterial
              color={changeControlled ? '#34d399' : '#818cf8'}
              emissive={changeControlled ? '#10b981' : '#6366f1'}
              emissiveIntensity={0.85}
            />
          </mesh>
          <mesh>
            <octahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={1.1} />
          </mesh>
        </group>
        <Html position={[0, 1.38, 0]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleZoneClick(3);
            }}
            className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold whitespace-nowrap shadow-md border ${
              changeControlled
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 3
                ? 'bg-amber-600/95 text-white border-amber-200 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {changeControlled
              ? '✓ 04 ART. 25 CHANGE CONTROL LOCKED'
              : highestUnlockedIndex >= 3
              ? '⚠ 04 UNAPPROVED PURPOSE SHIFT'
              : '🔒 04 CHANGE CONTROL HUB'}
          </button>
        </Html>
      </group>

      {/* ===================================================================== */}
      {/* ZONE 5: DECOMMISSIONING & MASTER SUMMIT GATE (Domain IV Case 5)       */}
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
            <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.22} />
          </mesh>
        ))}
        <mesh position={[0, 3.05, 0]} castShadow>
          <boxGeometry args={[2.9, 0.28, 0.42]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.18} />
        </mesh>
        <mesh ref={scanBeamRef} position={[0, 1.5, 0]}>
          <boxGeometry args={[2.22, 0.06, 0.08]} />
          <meshStandardMaterial
            color={decommissionLocked ? '#34d399' : '#c7d2fe'}
            emissive={decommissionLocked ? '#10b981' : '#818cf8'}
            emissiveIntensity={1.65}
          />
        </mesh>
        <group ref={gateArmRef} position={[-1.1, 1.15, 0.22]}>
          <mesh position={[1.1, 0, 0]}>
            <boxGeometry args={[2.2, 0.14, 0.09]} />
            <meshStandardMaterial
              color={decommissionLocked ? '#10b981' : '#818cf8'}
              emissive={decommissionLocked ? '#059669' : '#6366f1'}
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
              decommissionLocked
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : highestUnlockedIndex >= 4
                ? 'bg-indigo-600/95 text-white border-indigo-200 animate-pulse'
                : 'bg-slate-800/90 text-slate-300 border-slate-600'
            }`}
          >
            {decommissionLocked
              ? '✦ 05 WATCHTOWER AI MASTER CERTIFIED!'
              : highestUnlockedIndex >= 4
              ? '⚠ 05 DECOMMISSIONING SUMMIT GATE'
              : '🔒 05 DECOMMISSIONING SUMMIT GATE'}
          </button>
        </Html>
      </group>
    </group>
  );
}
