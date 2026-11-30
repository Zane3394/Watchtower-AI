import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  makeBirchFloorTexture,
  makeDomainTwoWallTexture,
  makeFloor89PlaqueTexture,
  makeIceMarbleTexture,
  makeWovenRugTexture,
} from '../../engine/proceduralTextures';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';
import { NordicFjordWorld } from './NordicFjordWorld';
import { NordicVillageAndBoats } from './NordicVillageAndBoats';

/** Sculpted Nordic Silver-Birch Corner Planter (Distinct pale bark & sage foliage for Floor 89) */
function BirchCornerTree({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.32, 0.72, 20]} />
        <meshStandardMaterial color={isStudio ? '#f1f5f9' : '#334155'} roughness={0.48} />
      </mesh>
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.405, 0.032, 10, 24]} />
        <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#475569'} roughness={0.45} />
      </mesh>
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.37, 0.37, 0.05, 18]} />
        <meshStandardMaterial color="#334155" roughness={0.92} />
      </mesh>
      {/* Twin Slender White Silver-Birch Trunks */}
      <mesh position={[-0.06, 1.32, 0]} rotation={[0.04, 0, 0.08]} castShadow>
        <cylinderGeometry args={[0.038, 0.058, 1.32, 10]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.78} />
      </mesh>
      <mesh position={[0.08, 1.44, 0.04]} rotation={[-0.05, 0, -0.1]} castShadow>
        <cylinderGeometry args={[0.032, 0.05, 1.52, 10]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.78} />
      </mesh>
      {/* Airy Sage-Green Nordic Birch Leaves */}
      {[
        { pos: [0, 2.22, 0] as [number, number, number], r: 0.45, c: isStudio ? '#4d947c' : '#266152' },
        { pos: [0.34, 2.0, 0.2] as [number, number, number], r: 0.34, c: isStudio ? '#5ea68d' : '#2f7361' },
        { pos: [-0.32, 2.08, -0.18] as [number, number, number], r: 0.36, c: isStudio ? '#3f806a' : '#1f5245' },
        { pos: [0.16, 2.48, -0.18] as [number, number, number], r: 0.29, c: isStudio ? '#6bb59b' : '#37826e' },
      ].map((leaf, idx) => (
        <mesh key={idx} position={leaf.pos} scale={[1.1, 0.8, 1.05]} castShadow>
          <icosahedronGeometry args={[leaf.r, 1]} />
          <meshStandardMaterial color={leaf.c} roughness={0.76} />
        </mesh>
      ))}
    </group>
  );
}

/** Floor 89 Crystal Mist Reflecting Basin & Slender Silver-Birch Alcove (below Barn Owl window perch) */
function CrystalMistBasin({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  const waterRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (waterRef.current) {
      waterRef.current.position.y = 0.34 + Math.sin(state.clock.getElapsedTime() * 1.5) * 0.008;
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.75, 0.4, 1.75]} />
        <meshStandardMaterial color={isStudio ? '#f1f5f9' : '#26384a'} roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.27, 0]}>
        <boxGeometry args={[2.42, 0.14, 1.42]} />
        <meshStandardMaterial color="#0f2933" roughness={0.8} />
      </mesh>
      <mesh ref={waterRef} position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.4, 1.4]} />
        <meshStandardMaterial
          color={isStudio ? '#2dd4bf' : '#14b8a6'}
          emissive="#2dd4bf"
          emissiveIntensity={isStudio ? 0.24 : 0.72}
          roughness={0.08}
          metalness={0.35}
          transparent
          opacity={0.8}
        />
      </mesh>
      {/* Smooth Pale Quartz Stones & Slender White Birch Stems */}
      {[
        [-0.72, 0.37, 0.22],
        [0.72, 0.37, -0.22],
        [-0.36, 0.36, -0.18],
      ].map(([sx, sy, sz], i) => (
        <mesh key={i} position={[sx, sy, sz]} scale={[1.25, 0.55, 1.0]}>
          <sphereGeometry args={[0.16, 12, 10]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
        </mesh>
      ))}
      {[-0.86, -0.68, 0.68, 0.86].map((bx, idx) => (
        <group key={idx} position={[bx, 0.36, -0.45]}>
          <mesh position={[0, 0.95, 0]} castShadow>
            <cylinderGeometry args={[0.026, 0.032, 1.9, 8]} />
            <meshStandardMaterial color="#f1f5f9" roughness={0.65} />
          </mesh>
          <mesh position={[0.06, 1.8, 0.04]}>
            <dodecahedronGeometry args={[0.16, 0]} />
            <meshStandardMaterial color="#2dd4bf" roughness={0.7} />
          </mesh>
        </group>
      ))}
      <pointLight position={[0, 0.65, 0]} color="#5eead4" intensity={isStudio ? 0.35 : 1.25} distance={4.8} decay={2} />
    </group>
  );
}

/** Live Real-Time 3D Domain II Data Governance Wall Display in Floor 89 North-West Gallery */
function LiveDomainTwoTelemetryWall({
  position,
  rotationY = 0,
  isStudio,
}: {
  position: [number, number, number];
  rotationY?: number;
  isStudio: boolean;
}) {
  const solvedCount = useWatchtowerStore((s) => Object.keys(s.solvedChapters).length);
  const vault = useWatchtowerStore((s) => s.vaultLawful);
  const pii = useWatchtowerStore((s) => s.piiScrubbed);
  const lineage = useWatchtowerStore((s) => s.lineageVerified);
  const transfers = useWatchtowerStore((s) => s.transfersCompliant);
  const dataGate = useWatchtowerStore((s) => s.dataGateLocked);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);

  const wallTex = useMemo(
    () =>
      makeDomainTwoWallTexture({
        solvedCount,
        vault,
        pii,
        lineage,
        transfers,
        dataGate,
        mode: difficultyMode,
      }),
    [solvedCount, vault, pii, lineage, transfers, dataGate, difficultyMode]
  );

  useEffect(() => () => wallTex.dispose(), [wallTex]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.12, 0.62]} />
        <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1e293b'} metalness={0.5} roughness={0.32} />
      </mesh>
      {[-1.15, 1.15].map((sx) => (
        <mesh key={sx} position={[sx, 1.55, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 3.0, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.78} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[0, 1.98, 0]} castShadow>
        <boxGeometry args={[3.26, 1.9, 0.1]} />
        <meshStandardMaterial color="#0f1f2e" metalness={0.6} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.98, 0.056]}>
        <planeGeometry args={[3.1, 1.74]} />
        <meshStandardMaterial
          map={wallTex}
          emissiveMap={wallTex}
          emissive="#ffffff"
          emissiveIntensity={isStudio ? 0.44 : 0.78}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

/** Sleek Cleanroom Birch Lab Bench for Floor 89 Data Scientists */
function PrivacyLabBench({
  position,
  rotationY = 0,
  isStudio,
}: {
  position: [number, number, number];
  rotationY?: number;
  isStudio: boolean;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.07, 0.96]} />
        <meshStandardMaterial color={isStudio ? '#f1ebe0' : '#334155'} roughness={0.38} />
      </mesh>
      {[-0.96, 0.96].map((lx) => (
        <mesh key={lx} position={[lx, 0.39, 0]}>
          <boxGeometry args={[0.06, 0.78, 0.82]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
      {/* Dual Privacy-Analytics Curved Monitors */}
      {[-0.38, 0.38].map((mx, i) => (
        <group key={i} position={[mx, 1.08, -0.24]} rotation={[0, i === 0 ? 0.12 : -0.12, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.64, 0.38, 0.04]} />
            <meshStandardMaterial color="#1e293b" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[0.58, 0.32]} />
            <meshStandardMaterial
              color={i === 0 ? '#0d9488' : '#0284c7'}
              emissive={i === 0 ? '#2dd4bf' : '#38bdf8'}
              emissiveIntensity={isStudio ? 0.65 : 1.1}
            />
          </mesh>
        </group>
      ))}
      {/* Matcha ceramic teacup */}
      <mesh position={[0.72, 0.87, 0.14]}>
        <cylinderGeometry args={[0.048, 0.042, 0.11, 12]} />
        <meshStandardMaterial color="#a7f3d0" roughness={0.4} />
      </mesh>
    </group>
  );
}

/**
 * FLOOR 89 — DOMAIN II: AI DATA GOVERNANCE & PRIVACY STUDIO
 * Cohesive sister floor directly above Floor 88: same Nordic Fjord Observatory DNA,
 * completely distinct pale blonde-birch, frosted sea-glass, living moss wall, circular Data Vault Rotunda,
 * PII Scrubbing Lab, Nordic Tea Bar, and elevated fjord vista!
 */
export function Floor89Studio() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const walkToPoint = useWatchtowerStore((s) => s.walkToPoint);

  const isStudio = atmosphere === 'studio';

  const birchTex = useMemo(() => makeBirchFloorTexture(!isStudio), [isStudio]);
  const iceMarbleTex = useMemo(() => makeIceMarbleTexture(!isStudio), [isStudio]);
  const sageRugTex = useMemo(() => makeWovenRugTexture(!isStudio, 'sage'), [isStudio]);
  const oatmealRugTex = useMemo(() => makeWovenRugTexture(!isStudio, 'oatmeal'), [isStudio]);
  const plaqueTex = useMemo(() => makeFloor89PlaqueTexture(), []);

  useEffect(() => {
    return () => {
      birchTex.dispose();
      iceMarbleTex.dispose();
      sageRugTex.dispose();
      oatmealRugTex.dispose();
      plaqueTex.dispose();
    };
  }, [birchTex, iceMarbleTex, sageRugTex, oatmealRugTex, plaqueTex]);

  const floorY = -1.66;
  const mullionPositionsX = [-17.8, -13.3, -8.9, -4.4, 0, 4.4, 8.9, 13.3, 17.8];
  const mullionPositionsZ = [-11.8, -6.8, -1.8, 3.2, 8.2, 13.8];
  const mullionColor = isStudio ? '#334155' : '#1e3348';
  const floorTrimColor = isStudio ? '#cbd5e1' : '#334155';

  return (
    <group>
      {/* 1. PALE BLONDE-BIRCH FLOOR 89 PENTHOUSE SLAB */}
      <mesh position={[0, floorY - 0.25, 1.0]} receiveShadow>
        <boxGeometry args={[36, 0.5, 26]} />
        <meshStandardMaterial map={birchTex} roughness={0.5} metalness={0.05} />
      </mesh>

      {/* Frosted Ice-Marble & Sea-Glass Central Lab Concourse */}
      <mesh position={[0, floorY + 0.006, 1.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20.5, 15.5]} />
        <meshStandardMaterial map={iceMarbleTex} roughness={0.32} metalness={0.16} />
      </mesh>

      {/* Sleek Brushed-Silver Architectural Inlay Framing the Ice-Marble Lab Deck */}
      {[
        { pos: [0, floorY + 0.011, -6.75] as [number, number, number], size: [20.6, 0.012, 0.06] as [number, number, number] },
        { pos: [0, floorY + 0.011, 8.75] as [number, number, number], size: [20.6, 0.012, 0.06] as [number, number, number] },
        { pos: [-10.25, floorY + 0.011, 1.0] as [number, number, number], size: [0.06, 0.012, 15.55] as [number, number, number] },
        { pos: [10.25, floorY + 0.011, 1.0] as [number, number, number], size: [0.06, 0.012, 15.55] as [number, number, number] },
      ].map((inlay, i) => (
        <mesh key={`silver-inlay-${i}`} position={inlay.pos}>
          <boxGeometry args={inlay.size} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
        </mesh>
      ))}

      {/* Perimeter floor curb */}
      {[
        { pos: [0, floorY + 0.05, -11.85] as [number, number, number], size: [36.1, 0.12, 0.3] as [number, number, number] },
        { pos: [0, floorY + 0.05, 13.85] as [number, number, number], size: [36.1, 0.12, 0.3] as [number, number, number] },
        { pos: [-17.85, floorY + 0.05, 1.0] as [number, number, number], size: [0.3, 0.12, 26.0] as [number, number, number] },
        { pos: [17.85, floorY + 0.05, 1.0] as [number, number, number], size: [0.3, 0.12, 26.0] as [number, number, number] },
      ].map((curb, i) => (
        <mesh key={i} position={curb.pos}>
          <boxGeometry args={curb.size} />
          <meshStandardMaterial color={floorTrimColor} metalness={0.35} roughness={0.3} />
        </mesh>
      ))}

      {/* 2. 360° PANORAMIC FJORD OBSERVATORY WINDOWS */}
      {mullionPositionsX.map((x) => (
        <group key={`mullion-x-${x}`}>
          <mesh position={[x, 1.9, -11.85]} castShadow>
            <boxGeometry args={[0.2, 7.1, 0.22]} />
            <meshStandardMaterial color={mullionColor} metalness={0.58} roughness={0.28} />
          </mesh>
          {/* Keep the South stairwell opening (x = 8.9) completely clear of mullions! */}
          {Math.abs(x - 8.9) > 0.5 && (
            <mesh position={[x, 1.9, 13.85]} castShadow>
              <boxGeometry args={[0.2, 7.1, 0.22]} />
              <meshStandardMaterial color={mullionColor} metalness={0.58} roughness={0.28} />
            </mesh>
          )}
        </group>
      ))}
      {mullionPositionsZ.map((z) => (
        <group key={`mullion-z-${z}`}>
          <mesh position={[-17.85, 1.9, z]} castShadow>
            <boxGeometry args={[0.22, 7.1, 0.2]} />
            <meshStandardMaterial color={mullionColor} metalness={0.58} roughness={0.28} />
          </mesh>
          <mesh position={[17.85, 1.9, z]} castShadow>
            <boxGeometry args={[0.22, 7.1, 0.2]} />
            <meshStandardMaterial color={mullionColor} metalness={0.58} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Floor 89 Blonde-Birch Acoustic Ceiling & Luminous Halo Ring Chandeliers (Walk Mode) */}
      {cameraMode === 'walk' && (
        <group>
          <mesh position={[0, 5.56, -1.3]} receiveShadow>
            <boxGeometry args={[36.2, 0.28, 21.4]} />
            <meshStandardMaterial color={isStudio ? '#f8fafc' : '#142233'} roughness={0.62} />
          </mesh>
          <mesh position={[-5.4, 5.56, 11.7]} receiveShadow>
            <boxGeometry args={[25.2, 0.28, 4.6]} />
            <meshStandardMaterial color={isStudio ? '#f8fafc' : '#142233'} roughness={0.62} />
          </mesh>
          <mesh position={[14.6, 5.56, 11.7]} receiveShadow>
            <boxGeometry args={[6.8, 0.28, 4.6]} />
            <meshStandardMaterial color={isStudio ? '#f8fafc' : '#142233'} roughness={0.62} />
          </mesh>

          {/* Pale Birch Cross-Baffles (Distinct East-West acoustic rhythm vs Floor 88's North-South slats!) */}
          {[-9, -5.5, -2, 1.5, 5, 8.5].map((sz) => (
            <mesh key={`baffle-${sz}`} position={[0, 5.36, sz]}>
              <boxGeometry args={[30.5, 0.14, 0.2]} />
              <meshStandardMaterial color={isStudio ? '#d8c9b4' : '#324254'} roughness={0.48} />
            </mesh>
          ))}

          {/* Signature Floor 89 Suspended Luminous Halo Ring Chandelier over the Circular Data Vault Rotunda! */}
          <group position={[0, 3.85, -3.6]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.35, 0.065, 14, 48]} />
              <meshStandardMaterial
                color="#f0fdfa"
                emissive={isStudio ? '#ccfbf1' : '#5eead4'}
                emissiveIntensity={isStudio ? 1.15 : 1.45}
              />
            </mesh>
            {[-2.1, 2.1].map((rx) => (
              <mesh key={rx} position={[rx, 0.85, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 1.7, 8]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.75} />
              </mesh>
            ))}
          </group>

          {/* West Scrubbing Lab Crisp Linear Halo */}
          <group position={[-10.8, 3.92, 2.2]}>
            <mesh>
              <boxGeometry args={[0.18, 0.08, 4.4]} />
              <meshStandardMaterial color="#f0fdfa" emissive="#99f6e4" emissiveIntensity={1.35} />
            </mesh>
          </group>
        </group>
      )}

      {/* Perimeter Top Rim & Low-Iron Glass Safety Balustrades */}
      {[
        { pos: [0, 5.48, -11.85] as [number, number, number], size: [36.0, 0.22, 0.26] as [number, number, number] },
        { pos: [0, 5.48, 13.85] as [number, number, number], size: [36.0, 0.22, 0.26] as [number, number, number] },
        { pos: [-17.85, 5.48, 1.0] as [number, number, number], size: [0.26, 0.22, 26.0] as [number, number, number] },
        { pos: [17.85, 5.48, 1.0] as [number, number, number], size: [0.26, 0.22, 26.0] as [number, number, number] },
      ].map((rim, i) => (
        <mesh key={`rim-${i}`} position={rim.pos}>
          <boxGeometry args={rim.size} />
          <meshStandardMaterial color={mullionColor} metalness={0.62} roughness={0.26} />
        </mesh>
      ))}
      {[
        { pos: [0, floorY + 0.65, -11.85] as [number, number, number], size: [35.5, 1.18, 0.05] as [number, number, number] },
        { pos: [0, floorY + 0.65, 13.85] as [number, number, number], size: [35.5, 1.18, 0.05] as [number, number, number] },
        { pos: [-17.85, floorY + 0.65, 1.0] as [number, number, number], size: [0.05, 1.18, 25.5] as [number, number, number] },
        { pos: [17.85, floorY + 0.65, 1.0] as [number, number, number], size: [0.05, 1.18, 25.5] as [number, number, number] },
      ].map((pane, idx) => (
        <group key={`rail-${idx}`}>
          <mesh position={pane.pos}>
            <boxGeometry args={pane.size} />
            <meshPhysicalMaterial
              color={isStudio ? '#ccfbf1' : '#2dd4bf'}
              transparent
              opacity={isStudio ? 0.18 : 0.14}
              roughness={0.05}
            />
          </mesh>
          <mesh position={[pane.pos[0], floorY + 1.26, pane.pos[2]]}>
            <boxGeometry
              args={[
                pane.size[0] > 1 ? pane.size[0] : 0.09,
                0.055,
                pane.size[2] > 1 ? pane.size[2] : 0.09,
              ]}
            />
            <meshStandardMaterial color="#cbd5e1" metalness={0.82} roughness={0.18} />
          </mesh>
        </group>
      ))}

      {/* 3. FLOOR 89 LIVING NORDIC MOSS & BIRCH RECEPTION FEATURE WALL */}
      <group position={[-4.8, floorY, 10.6]}>
        {/* Sculpted Living Moss Backdrop framed in Pale Birch */}
        <group position={[0, 1.65, -0.95]}>
          <mesh castShadow>
            <boxGeometry args={[3.4, 3.25, 0.16]} />
            <meshStandardMaterial color={isStudio ? '#d8c9b4' : '#334155'} roughness={0.48} />
          </mesh>
          <mesh position={[0, 0, 0.09]}>
            <boxGeometry args={[3.05, 2.9, 0.06]} />
            <meshStandardMaterial color={isStudio ? '#3f7d58' : '#1f4d36'} roughness={0.95} />
          </mesh>
          {/* Engraved Silver Floor 89 Data & Privacy Plaque */}
          <mesh position={[0, 0.65, 0.15]}>
            <boxGeometry args={[2.28, 0.58, 0.06]} />
            <meshStandardMaterial color="#0f1f2e" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.65, 0.185]}>
            <planeGeometry args={[2.2, 0.54]} />
            <meshStandardMaterial
              map={plaqueTex}
              emissiveMap={plaqueTex}
              emissive="#ffffff"
              emissiveIntensity={isStudio ? 0.25 : 0.62}
              roughness={0.25}
            />
          </mesh>
        </group>
        {/* Frosted Ice-Glass & White Birch Reception Desk */}
        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.12, 0.92]} />
          <meshStandardMaterial color={isStudio ? '#f8fafc' : '#243547'} roughness={0.24} />
        </mesh>
        <mesh position={[0, 0.58, 0.48]}>
          <boxGeometry args={[2.3, 0.12, 0.04]} />
          <meshStandardMaterial color="#2dd4bf" emissive="#14b8a6" emissiveIntensity={1.2} />
        </mesh>
      </group>

      {/* 4. ZONE 1 — CIRCULAR GLASS-WALLED DATA VAULT ROTUNDA (Replaces rectangular Boardroom!) */}
      <group position={[0, floorY, -3.6]}>
        {/* Plush Woven Sage-Wool Architectural Carpet */}
        <mesh position={[0, 0.016, 0]} receiveShadow>
          <boxGeometry args={[9.0, 0.024, 5.8]} />
          <meshStandardMaterial map={sageRugTex} roughness={0.95} />
        </mesh>
        {/* Curved Sea-Glass Privacy Partitions flanking the Rotunda */}
        {[-4.4, 4.4].map((gx) => (
          <group key={gx} position={[gx, 1.55, 0]}>
            <mesh>
              <boxGeometry args={[0.06, 3.1, 4.6]} />
              <meshPhysicalMaterial
                color={isStudio ? '#ccfbf1' : '#2dd4bf'}
                transparent
                opacity={0.22}
                roughness={0.1}
              />
            </mesh>
            <mesh position={[0, 1.56, 0]}>
              <boxGeometry args={[0.1, 0.08, 4.68]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.7} />
            </mesh>
          </group>
        ))}
        {/* Sleek Circular Frosted-Stone & Birch Data Vault Ring Table */}
        <mesh position={[0, 0.78, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.45, 2.45, 0.1, 32]} />
          <meshStandardMaterial color={isStudio ? '#f1ebe0' : '#293b4d'} roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.39, 0]} castShadow>
          <cylinderGeometry args={[1.35, 1.55, 0.76, 24]} />
          <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1b2b3b'} roughness={0.4} metalness={0.25} />
        </mesh>
        {/* Glowing Recessed Sea-Glass Center Ring on Table */}
        <mesh position={[0, 0.835, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.15, 1.28, 36]} />
          <meshStandardMaterial color="#2dd4bf" emissive="#14b8a6" emissiveIntensity={isStudio ? 0.55 : 1.2} />
        </mesh>
      </group>

      {/* 5. ZONE 2 — WEST WING PII & HIPAA CLEANROOM SCRUBBING LAB */}
      <group position={[-12.2, floorY, -3.5]}>
        <PrivacyLabBench position={[0, 0, 0]} rotationY={Math.PI / 2} isStudio={isStudio} />
        <PrivacyLabBench position={[0, 0, 2.7]} rotationY={Math.PI / 2} isStudio={isStudio} />
      </group>
      <group position={[-11.2, floorY, 3.2]}>
        <mesh position={[0, 0.016, 0]} receiveShadow>
          <boxGeometry args={[6.4, 0.024, 5.2]} />
          <meshStandardMaterial map={oatmealRugTex} roughness={0.95} />
        </mesh>
        {/* Cleanroom White-Birch Scrubbing Lab Table & Glass Console */}
        <mesh position={[0.4, 0.76, -0.8]} castShadow receiveShadow>
          <boxGeometry args={[2.1, 0.09, 1.25]} />
          <meshStandardMaterial color={isStudio ? '#f8fafc' : '#2b3e50'} roughness={0.32} />
        </mesh>
        {[-0.55, 1.35].map((lx) => (
          <mesh key={lx} position={[lx, 0.38, -0.8]}>
            <boxGeometry args={[0.08, 0.76, 1.05]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.7} />
          </mesh>
        ))}
        {/* Cozy Pale-Sage Minimalist Reading Sofa along West Wall */}
        <mesh position={[-2.2, 0.4, 0.2]} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.46, 3.5]} />
          <meshStandardMaterial color={isStudio ? '#5c7c73' : '#2d4a44'} roughness={0.85} />
        </mesh>
        <mesh position={[-2.62, 0.78, 0.2]} castShadow>
          <boxGeometry args={[0.24, 0.6, 3.5]} />
          <meshStandardMaterial color={isStudio ? '#4a665e' : '#223833'} roughness={0.85} />
        </mesh>
      </group>

      {/* 6. SOUTH-WEST NORDIC MATCHA & TEA BAR (Floor 89's fresh twist on the Espresso Bar!) */}
      <group position={[-13.4, floorY, 9.2]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.0, 0.9]} />
          <meshStandardMaterial color={isStudio ? '#f1ebe0' : '#243547'} roughness={0.34} />
        </mesh>
        <mesh position={[0, 1.03, 0]}>
          <boxGeometry args={[3.48, 0.07, 0.98]} />
          <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#334155'} roughness={0.28} />
        </mesh>
        {/* Ceramic Nordic Teapot & Matcha Bowls */}
        <mesh position={[-0.65, 1.2, 0]} castShadow>
          <sphereGeometry args={[0.17, 16, 14]} />
          <meshStandardMaterial color="#0f766e" roughness={0.32} />
        </mesh>
        {[0.1, 0.4, 0.7].map((mx, i) => (
          <mesh key={i} position={[mx, 1.12, 0.08]}>
            <cylinderGeometry args={[0.065, 0.048, 0.1, 14]} />
            <meshStandardMaterial color={i === 1 ? '#a7f3d0' : '#f8fafc'} />
          </mesh>
        ))}
        {/* 3 Pale Birch Barstools */}
        {[-0.95, 0, 0.95].map((sx, i) => (
          <group key={i} position={[sx, 0, -0.82]}>
            <mesh position={[0, 0.72, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.18, 0.07, 16]} />
              <meshStandardMaterial color="#e5dac8" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.36, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.72, 8]} />
              <meshStandardMaterial color="#64748b" metalness={0.75} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 7. SOUTH-EAST PALE BIRCH DATA-ARCHIVE CREDENZA & EAST-NORTH CROSS-BORDER GLOBE PEDESTAL */}
      <group position={[14.2, floorY, 4.6]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh position={[0, 1.45, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 2.9, 0.14]} />
          <meshStandardMaterial color={isStudio ? '#d8c9b4' : '#243445'} roughness={0.48} />
        </mesh>
        {[-1.7, 0, 1.7].map((vx) => (
          <mesh key={vx} position={[vx, 1.45, 0.02]} castShadow>
            <boxGeometry args={[0.1, 2.9, 0.56]} />
            <meshStandardMaterial color={isStudio ? '#e2d6c3' : '#2d4054'} roughness={0.44} />
          </mesh>
        ))}
        {[0.08, 0.76, 1.44, 2.12, 2.84].map((sy, idx) => (
          <group key={idx} position={[0, sy, 0.02]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.5, 0.07, 0.56]} />
              <meshStandardMaterial color={isStudio ? '#e8dfd0' : '#314559'} roughness={0.42} />
            </mesh>
            {idx > 0 && idx < 4 && (
              <mesh position={[0, -0.045, -0.14]}>
                <boxGeometry args={[3.2, 0.015, 0.03]} />
                <meshStandardMaterial color="#ccfbf1" emissive="#5eead4" emissiveIntensity={isStudio ? 0.35 : 1.15} />
              </mesh>
            )}
          </group>
        ))}
      </group>

      <group position={[12.8, floorY, -0.5]}>
        <PrivacyLabBench position={[0, 0, 0]} rotationY={-Math.PI / 2} isStudio={isStudio} />
      </group>
      <group position={[10.4, floorY, -4.6]}>
        <mesh position={[0, 0.016, 0]} receiveShadow>
          <boxGeometry args={[5.4, 0.024, 4.6]} />
          <meshStandardMaterial map={sageRugTex} roughness={0.95} />
        </mesh>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.32, 0.96, 24]} />
          <meshStandardMaterial color={isStudio ? '#f8fafc' : '#243547'} roughness={0.28} metalness={0.25} />
        </mesh>
      </group>

      {/* 8. FLOOR 89 SILVER-BIRCH TREES, LIVE DOMAIN II TELEMETRY WALL & CRYSTAL MIST BASIN */}
      <BirchCornerTree position={[-16.2, floorY, -10.2]} isStudio={isStudio} />
      <BirchCornerTree position={[16.2, floorY, -10.2]} isStudio={isStudio} />
      <BirchCornerTree position={[-16.2, floorY, 12.2]} isStudio={isStudio} />
      <BirchCornerTree position={[16.2, floorY, 12.2]} isStudio={isStudio} />
      <BirchCornerTree position={[-16.2, floorY, 1.2]} isStudio={isStudio} />
      <BirchCornerTree position={[16.2, floorY, 1.2]} isStudio={isStudio} />

      <LiveDomainTwoTelemetryWall position={[-8.8, floorY, -8.8]} rotationY={0.42} isStudio={isStudio} />
      <CrystalMistBasin position={[6.4, floorY, -9.6]} isStudio={isStudio} />

      {/* Warm Oatmeal Welcome Rug in South Atrium */}
      <mesh position={[-3.2, floorY + 0.016, 8.8]} receiveShadow>
        <boxGeometry args={[6.2, 0.024, 4.4]} />
        <meshStandardMaterial map={oatmealRugTex} roughness={0.95} />
      </mesh>

      {/* 9. SAME COHESIVE 360° NORDIC FJORD WORLD — SHIFTED ONE STORY HIGHER (-5.2m) FOR AN ELEVATED FLOOR 89 VISTA! */}
      <group position={[0, -5.2, 0]}>
        <NordicFjordWorld />
        <NordicVillageAndBoats />
      </group>
    </group>
  );
}
