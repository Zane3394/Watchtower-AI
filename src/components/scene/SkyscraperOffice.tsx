import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  makeGovernanceWallTexture,
  makeOakFloorTexture,
  makeReceptionPlaqueTexture,
  makeTerrazzoTexture,
  makeWovenRugTexture,
} from '../../engine/proceduralTextures';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';
import { NordicFjordWorld } from './NordicFjordWorld';
import { NordicVillageAndBoats } from './NordicVillageAndBoats';

/** Sculpted Architectural Indoor Olive / Ficus Tree in Matte Ceramic Planter (Zero Z-Fighting or Mesh Clipping!) */
function PottedTree({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  return (
    <group position={position}>
      {/* Sleek Tapered Matte Stoneware Ceramic Planter */}
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.3, 0.72, 20]} />
        <meshStandardMaterial color={isStudio ? '#ebe5dc' : '#374151'} roughness={0.62} />
      </mesh>
      {/* Raised Ceramic Lip Rim so soil sits cleanly recessed below the rim (zero coplanar flicker!) */}
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.405, 0.035, 10, 24]} />
        <meshStandardMaterial color={isStudio ? '#dfd7cb' : '#4b5563'} roughness={0.55} />
      </mesh>
      {/* Recessed Dark Soil Bed & Smooth Decorative River Pebbles */}
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.37, 0.37, 0.05, 18]} />
        <meshStandardMaterial color="#3b2618" roughness={0.95} />
      </mesh>
      {[
        [-0.16, 0.71, 0.14],
        [0.18, 0.71, -0.1],
        [-0.08, 0.71, -0.18],
        [0.14, 0.71, 0.16],
      ].map(([px, py, pz], idx) => (
        <mesh key={idx} position={[px, py, pz]} scale={[1.2, 0.55, 1.0]}>
          <sphereGeometry args={[0.055, 8, 8]} />
          <meshStandardMaterial color={idx % 2 === 0 ? '#cbd5e1' : '#94a3b8'} roughness={0.7} />
        </mesh>
      ))}
      {/* Sculpted Main Trunk + Forked Secondary Branches */}
      <mesh position={[0, 1.24, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.082, 1.16, 10]} />
        <meshStandardMaterial color="#6b4423" roughness={0.86} />
      </mesh>
      <mesh position={[0.16, 1.72, 0.1]} rotation={[0.25, 0, -0.45]} castShadow>
        <cylinderGeometry args={[0.028, 0.044, 0.68, 8]} />
        <meshStandardMaterial color="#6b4423" roughness={0.86} />
      </mesh>
      <mesh position={[-0.15, 1.78, -0.09]} rotation={[-0.22, 0, 0.42]} castShadow>
        <cylinderGeometry args={[0.026, 0.042, 0.64, 8]} />
        <meshStandardMaterial color="#6b4423" roughness={0.86} />
      </mesh>
      {/* Layered Airy Organic Olive-Ficus Canopy Clusters */}
      {[
        { pos: [0, 2.28, 0] as [number, number, number], r: 0.48, c: isStudio ? '#3b7a57' : '#245940' },
        { pos: [0.36, 1.98, 0.22] as [number, number, number], r: 0.36, c: isStudio ? '#4a8c66' : '#2d6a4c' },
        { pos: [-0.34, 2.06, -0.2] as [number, number, number], r: 0.38, c: isStudio ? '#2f6b4b' : '#1f4f38' },
        { pos: [-0.2, 2.48, 0.24] as [number, number, number], r: 0.31, c: isStudio ? '#529970' : '#327352' },
        { pos: [0.24, 2.42, -0.24] as [number, number, number], r: 0.3, c: isStudio ? '#347050' : '#22543d' },
      ].map((leaf, idx) => (
        <mesh key={idx} position={leaf.pos} scale={[1.1, 0.82, 1.05]} castShadow>
          <icosahedronGeometry args={[leaf.r, 1]} />
          <meshStandardMaterial color={leaf.c} roughness={0.78} />
        </mesh>
      ))}
    </group>
  );
}

/** True Recessed Architectural Walnut Planter Trough with Sculpted Upright Botanical Snake-Plant Fronds */
function BotanicalPlanterTrough({
  position,
  isStudio,
}: {
  position: [number, number, number];
  isStudio: boolean;
}) {
  const wood = isStudio ? '#7c4a27' : '#3b2112';
  const rimWood = isStudio ? '#965d34' : '#4d2b18';
  const fronds = useMemo(
    () =>
      [-0.78, -0.52, -0.26, 0, 0.26, 0.52, 0.78].flatMap((zBase, gIdx) => [
        { x: -0.08, z: zBase - 0.04, h: 0.68 + (gIdx % 3) * 0.14, rotX: 0.08, rotZ: 0.12, c: isStudio ? '#2f7a4f' : '#1e593a' },
        { x: 0.07, z: zBase + 0.05, h: 0.56 + ((gIdx + 1) % 3) * 0.13, rotX: -0.09, rotZ: -0.14, c: isStudio ? '#3d9160' : '#276b47' },
        { x: 0.0, z: zBase, h: 0.82 + ((gIdx + 2) % 2) * 0.12, rotX: 0.04, rotZ: (gIdx % 2 === 0 ? 1 : -1) * 0.06, c: isStudio ? '#256340' : '#184a30' },
      ]),
    [isStudio]
  );

  return (
    <group position={position}>
      {/* True 4-Walled Hollow Architectural Walnut Trough (zero solid-box clipping!) */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <boxGeometry args={[0.56, 0.16, 2.2]} />
        <meshStandardMaterial color={wood} roughness={0.5} />
      </mesh>
      {[-0.25, 0.25].map((wx) => (
        <mesh key={`wall-x-${wx}`} position={[wx, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.06, 0.68, 2.2]} />
          <meshStandardMaterial color={wood} roughness={0.48} />
        </mesh>
      ))}
      {[-1.07, 1.07].map((wz) => (
        <mesh key={`wall-z-${wz}`} position={[0, 0.34, wz]} castShadow receiveShadow>
          <boxGeometry args={[0.56, 0.68, 0.06]} />
          <meshStandardMaterial color={rimWood} roughness={0.48} />
        </mesh>
      ))}
      {/* Recessed Dark Soil Bed safely below top rim */}
      <mesh position={[0, 0.54, 0]}>
        <boxGeometry args={[0.43, 0.06, 2.06]} />
        <meshStandardMaterial color="#362215" roughness={0.95} />
      </mesh>
      {/* Decorative Pale Nordic River Pebbles on top of soil */}
      {[-0.85, -0.45, -0.05, 0.35, 0.75].map((pz, idx) => (
        <mesh key={`peb-${idx}`} position={[idx % 2 === 0 ? -0.12 : 0.12, 0.58, pz]} scale={[1.2, 0.5, 1.0]}>
          <sphereGeometry args={[0.045, 8, 8]} />
          <meshStandardMaterial color={idx % 2 === 0 ? '#cbd5e1' : '#94a3b8'} roughness={0.65} />
        </mesh>
      ))}
      {/* Sculpted Tapered Upright Snake-Plant (Sansevieria) Botanical Blades */}
      {fronds.map((f, idx) => (
        <mesh
          key={`frond-${idx}`}
          position={[f.x, 0.56 + f.h / 2, f.z]}
          rotation={[f.rotX, idx * 0.65, f.rotZ]}
          castShadow
        >
          <coneGeometry args={[0.052, f.h, 4]} />
          <meshStandardMaterial color={f.c} roughness={0.62} />
        </mesh>
      ))}
    </group>
  );
}

/** Live Real-Time 3D Executive Governance Telemetry Wall reacting dynamically as you solve Floor 88 checkpoints! */
function LiveGovernanceTelemetryWall({
  position,
  rotationY = 0,
  isStudio,
}: {
  position: [number, number, number];
  rotationY?: number;
  isStudio: boolean;
}) {
  const solvedCount = useWatchtowerStore((s) => Object.keys(s.solvedChapters).length);
  const charter = useWatchtowerStore((s) => s.charterEstablished);
  const shadow = useWatchtowerStore((s) => s.shadowContained);
  const euRisk = useWatchtowerStore((s) => s.euClassified);
  const vendor = useWatchtowerStore((s) => s.vendorTransparent);
  const gate = useWatchtowerStore((s) => s.gateLocked);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);

  const wallTex = useMemo(
    () =>
      makeGovernanceWallTexture({
        solvedCount,
        charter,
        shadow,
        euRisk,
        vendor,
        gate,
        mode: difficultyMode,
      }),
    [solvedCount, charter, shadow, euRisk, vendor, gate, difficultyMode]
  );

  useEffect(() => {
    return () => wallTex.dispose();
  }, [wallTex]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Sleek Architectural Matte-Titanium & Oak Floor Easel Base */}
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.12, 0.62]} />
        <meshStandardMaterial color={isStudio ? '#334155' : '#1e293b'} metalness={0.55} roughness={0.35} />
      </mesh>
      {[-1.15, 1.15].map((sx) => (
        <mesh key={sx} position={[sx, 1.55, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 3.0, 12]} />
          <meshStandardMaterial color="#475569" metalness={0.75} roughness={0.25} />
        </mesh>
      ))}
      {/* Slim Architectural Display Housing */}
      <mesh position={[0, 1.98, 0]} castShadow>
        <boxGeometry args={[3.26, 1.9, 0.1]} />
        <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.28} />
      </mesh>
      {/* Crisp Glowing Live Telemetry Canvas Screen */}
      <mesh position={[0, 1.98, 0.056]}>
        <planeGeometry args={[3.1, 1.74]} />
        <meshStandardMaterial
          map={wallTex}
          emissiveMap={wallTex}
          emissive="#ffffff"
          emissiveIntensity={isStudio ? 0.42 : 0.72}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function WorkstationDesk({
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
      <mesh position={[0, 0.76, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.07, 0.92]} />
        <meshStandardMaterial color={isStudio ? '#d6c3a5' : '#475569'} roughness={0.45} />
      </mesh>
      {[-0.86, 0.86].map((lx) => (
        <mesh key={lx} position={[lx, 0.38, 0]}>
          <boxGeometry args={[0.06, 0.76, 0.8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.3} />
        </mesh>
      ))}
      {[-0.34, 0.34].map((mx, i) => (
        <group key={i} position={[mx, 1.04, -0.24]} rotation={[0, i === 0 ? 0.12 : -0.12, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.62, 0.38, 0.04]} />
            <meshStandardMaterial color="#0f172a" roughness={0.3} />
          </mesh>
          <mesh position={[0, 0, 0.025]}>
            <planeGeometry args={[0.56, 0.32]} />
            <meshStandardMaterial
              color={i === 0 ? '#0284c7' : '#0f766e'}
              emissive={i === 0 ? '#38bdf8' : '#14b8a6'}
              emissiveIntensity={isStudio ? 0.65 : 1.05}
            />
          </mesh>
          <mesh position={[0, -0.22, -0.02]}>
            <boxGeometry args={[0.06, 0.14, 0.05]} />
            <meshStandardMaterial color="#334155" metalness={0.7} />
          </mesh>
        </group>
      ))}
      <mesh position={[-0.08, 0.805, 0.14]}>
        <boxGeometry args={[0.42, 0.02, 0.15]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      <mesh position={[0.28, 0.805, 0.14]}>
        <boxGeometry args={[0.08, 0.02, 0.11]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Lived-in Cozy Ceramic Coffee Mug & Governance Notebook on every desk */}
      <mesh position={[0.62, 0.855, 0.12]}>
        <cylinderGeometry args={[0.045, 0.04, 0.11, 12]} />
        <meshStandardMaterial color={isStudio ? '#f8fafc' : '#cbd5e1'} roughness={0.35} />
      </mesh>
      <mesh position={[-0.64, 0.808, 0.12]} rotation={[0, 0.18, 0]}>
        <boxGeometry args={[0.24, 0.025, 0.32]} />
        <meshStandardMaterial color="#1d4ed8" roughness={0.65} />
      </mesh>
      <group position={[0, 0, 0.75]}>
        <mesh position={[0, 0.45, 0]} castShadow>
          <boxGeometry args={[0.54, 0.09, 0.52]} />
          <meshStandardMaterial color={isStudio ? '#334155' : '#334155'} roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.8, 0.22]} castShadow>
          <boxGeometry args={[0.5, 0.62, 0.08]} />
          <meshStandardMaterial color={isStudio ? '#334155' : '#334155'} roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.22, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.42, 8]} />
          <meshStandardMaterial color="#64748b" metalness={0.7} />
        </mesh>
        <mesh position={[0, 0.04, 0]}>
          <cylinderGeometry args={[0.26, 0.26, 0.04, 14]} />
          <meshStandardMaterial color="#475569" metalness={0.6} />
        </mesh>
      </group>
    </group>
  );
}

/** Serene Indoor Zen Reflecting Water Pool, River Stones & Slender Bamboo right beside the North panoramic glass */
function ZenReflectingPool({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  const waterRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (waterRef.current) {
      waterRef.current.position.y = 0.34 + Math.sin(t * 1.4) * 0.008;
    }
  });

  return (
    <group position={position}>
      {/* Low Honed Travertine Stone Basin Perimeter */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.75, 0.4, 1.75]} />
        <meshStandardMaterial color={isStudio ? '#e7dfd3' : '#334155'} roughness={0.62} />
      </mesh>
      {/* Dark Slate Basin Interior Bed */}
      <mesh position={[0, 0.27, 0]}>
        <boxGeometry args={[2.42, 0.14, 1.42]} />
        <meshStandardMaterial color="#1e293b" roughness={0.85} />
      </mesh>
      {/* Shimmering Tranquil Turquoise Reflecting Water */}
      <mesh ref={waterRef} position={[0, 0.34, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.4, 1.4]} />
        <meshStandardMaterial
          color={isStudio ? '#38bdf8' : '#0ea5e9'}
          emissive="#38bdf8"
          emissiveIntensity={isStudio ? 0.22 : 0.65}
          roughness={0.08}
          metalness={0.35}
          transparent
          opacity={0.78}
        />
      </mesh>
      {/* Smooth Zen River Stones */}
      {[
        { pos: [-0.72, 0.37, 0.24] as [number, number, number], s: [0.24, 0.12, 0.18] as [number, number, number], c: '#475569' },
        { pos: [-0.46, 0.36, 0.35] as [number, number, number], s: [0.16, 0.09, 0.14] as [number, number, number], c: '#64748b' },
        { pos: [0.76, 0.37, -0.26] as [number, number, number], s: [0.26, 0.13, 0.2] as [number, number, number], c: '#334155' },
        { pos: [0.48, 0.36, -0.15] as [number, number, number], s: [0.14, 0.08, 0.13] as [number, number, number], c: '#94a3b8' },
      ].map((st, idx) => (
        <mesh key={`stone-${idx}`} position={st.pos} scale={st.s} castShadow>
          <sphereGeometry args={[1, 14, 10]} />
          <meshStandardMaterial color={st.c} roughness={0.45} />
        </mesh>
      ))}
      {/* Floating Lily Pads & Soft Pale Lotus Blooms */}
      {[
        [-0.18, 0.365, -0.22],
        [0.24, 0.365, 0.22],
      ].map(([lx, ly, lz], idx) => (
        <group key={`lotus-${idx}`} position={[lx, ly, lz]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.16, 16]} />
            <meshStandardMaterial color="#15803d" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.04, 0]}>
            <dodecahedronGeometry args={[0.055, 0]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fde68a"
              emissiveIntensity={isStudio ? 0.15 : 0.55}
              roughness={0.5}
            />
          </mesh>
        </group>
      ))}
      {/* Slender Green Bamboo Stalks & Delicate Foliage rising from rear edge */}
      {[-0.95, -0.78, -0.62, 0.68, 0.86].map((bx, idx) => {
        const bh = 1.65 + (idx % 3) * 0.42;
        return (
          <group key={`bamboo-${idx}`} position={[bx, 0.36, -0.45]}>
            <mesh position={[0, bh / 2, 0]} castShadow>
              <cylinderGeometry args={[0.024, 0.03, bh, 8]} />
              <meshStandardMaterial color="#4d7c0f" roughness={0.55} />
            </mesh>
            <mesh position={[0.08, bh - 0.15, 0.04]} rotation={[0.2, 0, -0.4]}>
              <dodecahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial color="#2f855a" roughness={0.75} />
            </mesh>
          </group>
        );
      })}
      {/* Soft Ambient Underwater Warm Sanctuary Glow */}
      <pointLight position={[0, 0.65, 0]} color="#bae6fd" intensity={isStudio ? 0.35 : 1.15} distance={4.5} decay={2} />
    </group>
  );
}

/** Cozy Linear Glass Fireplace / Warm Amber Hearth Bench in the West Wing Lounge */
function CozyLoungeHearth({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  const flameRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const flicker = 0.88 + Math.sin(t * 2.4) * 0.08 + Math.sin(t * 5.1) * 0.04;
    if (flameRef.current) {
      flameRef.current.scale.y = 0.85 + Math.sin(t * 3.1) * 0.15;
    }
    if (lightRef.current) {
      lightRef.current.intensity = (isStudio ? 0.7 : 2.1) * flicker;
    }
  });

  return (
    <group position={position}>
      {/* Honed Walnut & Charcoal Hearth Plinth */}
      <mesh position={[0, 0.28, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.92, 0.56, 3.1]} />
        <meshStandardMaterial color={isStudio ? '#5c3a21' : '#2c1e16'} roughness={0.5} />
      </mesh>
      {/* Recessed Dark Ember Trough */}
      <mesh position={[0, 0.58, 0]}>
        <boxGeometry args={[0.38, 0.06, 2.35]} />
        <meshStandardMaterial color="#1c1917" roughness={0.9} />
      </mesh>
      {/* Gently Breathing Warm Amber Flame Ribbon */}
      <mesh ref={flameRef} position={[0, 0.72, 0]}>
        <boxGeometry args={[0.14, 0.24, 2.1]} />
        <meshStandardMaterial
          color="#fb923c"
          emissive="#f59e0b"
          emissiveIntensity={isStudio ? 1.4 : 2.6}
          transparent
          opacity={0.86}
        />
      </mesh>
      {/* Tempered Low-Iron Safety Glass Hearth Guards */}
      {[-0.24, 0.24].map((gx) => (
        <mesh key={gx} position={[gx, 0.76, 0]}>
          <boxGeometry args={[0.025, 0.36, 2.5]} />
          <meshPhysicalMaterial color="#fffbeb" transparent opacity={0.28} roughness={0.05} />
        </mesh>
      ))}
      <pointLight
        ref={lightRef}
        position={[0.6, 1.15, 0]}
        color="#fbbf24"
        intensity={isStudio ? 0.7 : 2.0}
        distance={7.5}
        decay={2}
      />
    </group>
  );
}

/** Warm Standing Architectural Linen Floor Lamp for cozy ambient glow */
function ArchitecturalFloorLamp({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.03, 0]}>
        <cylinderGeometry args={[0.24, 0.26, 0.06, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.92, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.028, 1.78, 10]} />
        <meshStandardMaterial color="#b45309" metalness={0.75} roughness={0.25} />
      </mesh>
      <mesh position={[0, 1.88, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.32, 0.44, 18]} />
        <meshStandardMaterial
          color="#fef3c7"
          emissive="#fde68a"
          emissiveIntensity={isStudio ? 0.55 : 1.55}
          roughness={0.75}
        />
      </mesh>
    </group>
  );
}

export function SkyscraperOffice() {
  const cloudsRef = useRef<THREE.Group>(null);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const walkToPoint = useWatchtowerStore((s) => s.walkToPoint);

  const isStudio = atmosphere === 'studio';

  // Procedural high-detail architectural floor, woven rug & plaque textures (cached cleanly per atmosphere mode)
  const oakTex = useMemo(() => makeOakFloorTexture(!isStudio), [isStudio]);
  const terrazzoTex = useMemo(() => makeTerrazzoTexture(!isStudio), [isStudio]);
  const oatmealRugTex = useMemo(() => makeWovenRugTexture(!isStudio, 'oatmeal'), [isStudio]);
  const slateRugTex = useMemo(() => makeWovenRugTexture(!isStudio, 'slate'), [isStudio]);
  const sandRugTex = useMemo(() => makeWovenRugTexture(!isStudio, 'warm-sand'), [isStudio]);
  const plaqueTex = useMemo(() => makeReceptionPlaqueTexture(), []);

  useEffect(() => {
    return () => {
      oakTex.dispose();
      terrazzoTex.dispose();
      oatmealRugTex.dispose();
      slateRugTex.dispose();
      sandRugTex.dispose();
      plaqueTex.dispose();
    };
  }, [oakTex, terrazzoTex, oatmealRugTex, slateRugTex, sandRugTex, plaqueTex]);

  const clouds = useMemo(
    () => [
      { pos: [-52, 8.5, -88] as [number, number, number], s: 13.0 },
      { pos: [48, 12.5, -104] as [number, number, number], s: 14.5 },
      { pos: [-78, 6.2, 22] as [number, number, number], s: 12.5 },
      { pos: [74, 10.8, 28] as [number, number, number], s: 13.8 },
      { pos: [6, 15.5, -138] as [number, number, number], s: 16.0 },
      { pos: [-28, 9.5, 86] as [number, number, number], s: 11.8 },
      { pos: [34, 11.8, 82] as [number, number, number], s: 12.4 },
    ],
    []
  );

  useFrame((_, delta) => {
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += delta * 0.005;
    }
  });

  const floorY = -1.66;
  const mullionPositionsX = [-17.8, -13.3, -8.9, -4.4, 0, 4.4, 8.9, 13.3, 17.8];
  const mullionPositionsZ = [-11.8, -6.8, -1.8, 3.2, 8.2, 13.8];

  // Gently lit night palette so every interior surface stays crisp & inviting in Night Mode
  const mullionColor = isStudio ? '#1e293b' : '#24324a';
  const floorColor = isStudio ? '#e7dfd4' : '#222d42';
  const terrazzoColor = isStudio ? '#eff3f8' : '#1a2438';
  const floorTrimColor = isStudio ? '#cbd5e1' : '#334155';

  return (
    <group>
      {/* 1. GRAND FLOOR 88 PENTHOUSE FLOOR SLAB (Real Oak Plank Grain Texture!) */}
      <mesh position={[0, floorY - 0.25, 1.0]} receiveShadow>
        <boxGeometry args={[36, 0.5, 26]} />
        <meshStandardMaterial map={oakTex} roughness={0.56} metalness={0.06} />
      </mesh>

      {/* Architectural Honed Terrazzo Stone Central Concourse */}
      <mesh position={[0, floorY + 0.006, 1.0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[20.5, 15.5]} />
        <meshStandardMaterial map={terrazzoTex} roughness={0.36} metalness={0.14} />
      </mesh>

      {/* Subtle Minimal Brushed-Brass Architectural Inlay Framing the Terrazzo Concourse (replaces old blue cross!) */}
      {[
        { pos: [0, floorY + 0.011, -6.75] as [number, number, number], size: [20.6, 0.012, 0.06] as [number, number, number] },
        { pos: [0, floorY + 0.011, 8.75] as [number, number, number], size: [20.6, 0.012, 0.06] as [number, number, number] },
        { pos: [-10.25, floorY + 0.011, 1.0] as [number, number, number], size: [0.06, 0.012, 15.55] as [number, number, number] },
        { pos: [10.25, floorY + 0.011, 1.0] as [number, number, number], size: [0.06, 0.012, 15.55] as [number, number, number] },
      ].map((inlay, i) => (
        <mesh key={`brass-inlay-${i}`} position={inlay.pos}>
          <boxGeometry args={inlay.size} />
          <meshStandardMaterial color="#b4844a" metalness={0.78} roughness={0.28} />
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

      {/* 2. 360° OPEN-AIR SKYSCRAPER PERIMETER WINDOWS — KEPT COMPLETELY OPEN CEILING ABOVE! */}
      {mullionPositionsX.map((x) => (
        <group key={`mullion-x-${x}`}>
          <mesh position={[x, 1.9, -11.85]} castShadow>
            <boxGeometry args={[0.2, 7.1, 0.22]} />
            <meshStandardMaterial color={mullionColor} metalness={0.55} roughness={0.3} />
          </mesh>
          {/* Keep the South stairwell opening (x = 8.9) completely clear of mullions! */}
          {Math.abs(x - 8.9) > 0.5 && (
            <mesh position={[x, 1.9, 13.85]} castShadow>
              <boxGeometry args={[0.2, 7.1, 0.22]} />
              <meshStandardMaterial color={mullionColor} metalness={0.55} roughness={0.3} />
            </mesh>
          )}
        </group>
      ))}
      {mullionPositionsZ.map((z) => (
        <group key={`mullion-z-${z}`}>
          <mesh position={[-17.85, 1.9, z]} castShadow>
            <boxGeometry args={[0.22, 7.1, 0.2]} />
            <meshStandardMaterial color={mullionColor} metalness={0.55} roughness={0.3} />
          </mesh>
          <mesh position={[17.85, 1.9, z]} castShadow>
            <boxGeometry args={[0.22, 7.1, 0.2]} />
            <meshStandardMaterial color={mullionColor} metalness={0.55} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Architectural Coffered Executive Ceiling for Floor 88 (with Stairwell Opening up to Floor 89!) */}
      {/* Automatically hides in Overview dollhouse mode so bird's-eye inspection stays clear */}
      {cameraMode === 'walk' && (
        <group>
          {/* Main North + Center Ceiling Slab (covers x: -18..18, z: -12..9.4) */}
          <mesh position={[0, 5.56, -1.3]} receiveShadow>
            <boxGeometry args={[36.2, 0.28, 21.4]} />
            <meshStandardMaterial color={isStudio ? '#f1f5f9' : '#1b263b'} roughness={0.65} />
          </mesh>
          {/* South-West Ceiling Slab (left of stairwell, x: -18..7.2, z: 9.4..14) */}
          <mesh position={[-5.4, 5.56, 11.7]} receiveShadow>
            <boxGeometry args={[25.2, 0.28, 4.6]} />
            <meshStandardMaterial color={isStudio ? '#f1f5f9' : '#1b263b'} roughness={0.65} />
          </mesh>
          {/* South-East Ceiling Slab (right of stairwell, x: 11.2..18, z: 9.4..14) */}
          <mesh position={[14.6, 5.56, 11.7]} receiveShadow>
            <boxGeometry args={[6.8, 0.28, 4.6]} />
            <meshStandardMaterial color={isStudio ? '#f1f5f9' : '#1b263b'} roughness={0.65} />
          </mesh>

          {/* Stairwell Opening Framing Rim leading up to Floor 89! */}
          <mesh position={[9.2, 5.45, 9.4]}>
            <boxGeometry args={[4.1, 0.34, 0.16]} />
            <meshStandardMaterial color="#b4845a" roughness={0.42} />
          </mesh>
          <mesh position={[7.2, 5.45, 11.7]}>
            <boxGeometry args={[0.16, 0.34, 4.6]} />
            <meshStandardMaterial color="#b4845a" roughness={0.42} />
          </mesh>
          <mesh position={[11.2, 5.45, 11.7]}>
            <boxGeometry args={[0.16, 0.34, 4.6]} />
            <meshStandardMaterial color="#b4845a" roughness={0.42} />
          </mesh>

          {/* Warm Oak Architectural Ceiling Slats along Central Executive Concourse */}
          {[-14, -10.5, -7, -3.5, 0, 3.5, 7, 10.5, 14].map((sx) => (
            <mesh key={`cslat-${sx}`} position={[sx, 5.36, -1.2]}>
              <boxGeometry args={[0.22, 0.14, 20.6]} />
              <meshStandardMaterial color={isStudio ? '#b4845a' : '#4a2e1b'} roughness={0.5} />
            </mesh>
          ))}

          {/* Recessed Linear Warm LED Ceiling Light Strips */}
          {[-11.5, -4.5, 4.5, 11.5].map((lx) => (
            <mesh key={`cled-${lx}`} position={[lx, 5.39, -1.2]}>
              <boxGeometry args={[0.18, 0.04, 18.8]} />
              <meshStandardMaterial
                color="#ffffff"
                emissive={isStudio ? '#fffbeb' : '#e0f2fe'}
                emissiveIntensity={isStudio ? 1.15 : 1.05}
              />
            </mesh>
          ))}

          {/* ROOM-UNIQUE SUSPENDED ARCHITECTURAL FIXTURES */}
          {/* Boardroom: Suspended Brass Linear Chandelier over Walnut Conference Table */}
          <group position={[0, 3.85, -3.8]}>
            <mesh>
              <boxGeometry args={[5.2, 0.09, 0.18]} />
              <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.22} />
            </mesh>
            <mesh position={[0, -0.05, 0]}>
              <boxGeometry args={[5.0, 0.03, 0.12]} />
              <meshStandardMaterial color="#fffbeb" emissive="#fde68a" emissiveIntensity={1.5} />
            </mesh>
            {[-2.1, 2.1].map((rx) => (
              <mesh key={rx} position={[rx, 0.78, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 1.56, 8]} />
                <meshStandardMaterial color="#475569" metalness={0.7} />
              </mesh>
            ))}
          </group>

          {/* West Wing Lounge: Suspended Circular Halo Pendant Light */}
          <group position={[-10.8, 3.95, 2.4]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.35, 0.055, 12, 40]} />
              <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={1.25} />
            </mesh>
            <mesh position={[0, 0.75, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
              <meshStandardMaterial color="#475569" />
            </mesh>
          </group>

          {/* South-East Legal Library: Warm Amber Gallery Pendant */}
          <group position={[10.4, 3.9, 4.2]}>
            <mesh>
              <boxGeometry args={[2.8, 0.08, 0.16]} />
              <meshStandardMaterial color="#b45309" metalness={0.75} roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.045, 0]}>
              <boxGeometry args={[2.6, 0.03, 0.1]} />
              <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={1.4} />
            </mesh>
          </group>
        </group>
      )}

      {/* Sleek Perimeter Top Rim */}
      {[
        { pos: [0, 5.48, -11.85] as [number, number, number], size: [36.0, 0.22, 0.26] as [number, number, number] },
        { pos: [0, 5.48, 13.85] as [number, number, number], size: [36.0, 0.22, 0.26] as [number, number, number] },
        { pos: [-17.85, 5.48, 1.0] as [number, number, number], size: [0.26, 0.22, 26.0] as [number, number, number] },
        { pos: [17.85, 5.48, 1.0] as [number, number, number], size: [0.26, 0.22, 26.0] as [number, number, number] },
      ].map((rim, i) => (
        <mesh key={`rim-${i}`} position={rim.pos}>
          <boxGeometry args={rim.size} />
          <meshStandardMaterial color={mullionColor} metalness={0.6} roughness={0.28} />
        </mesh>
      ))}

      {/* Open-Air Low-Iron Glass Safety Balustrades + Brushed Steel Handrails */}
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
              color={isStudio ? '#bae6fd' : '#38bdf8'}
              transparent
              opacity={isStudio ? 0.2 : 0.16}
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
            <meshStandardMaterial color="#94a3b8" metalness={0.78} roughness={0.2} />
          </mesh>
        </group>
      ))}

      {/* 3. ZONE 0 — SOUTH WELCOME ATRIUM & RECEPTION DESK (Upgraded Wood-Slat Feature Wall + Visitor Lounge) */}
      <group position={[-4.8, floorY, 10.6]}>
        {/* Sculpted architectural walnut slat feature backdrop behind reception */}
        <group position={[0, 1.65, -0.95]}>
          {[-1.4, -1.05, -0.7, -0.35, 0, 0.35, 0.7, 1.05, 1.4].map((sx, i) => (
            <mesh key={i} position={[sx, 0, 0]} castShadow>
              <boxGeometry args={[0.14, 3.3, 0.12]} />
              <meshStandardMaterial color={isStudio ? '#8b5a2b' : '#5c3a21'} roughness={0.48} />
            </mesh>
          ))}
          {/* Engraved Architectural Watchtower AI Floor 88 Bronze Plaque */}
          <mesh position={[0, 0.65, 0.1]}>
            <boxGeometry args={[2.24, 0.56, 0.06]} />
            <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.25} />
          </mesh>
          <mesh position={[0, 0.65, 0.135]}>
            <planeGeometry args={[2.16, 0.52]} />
            <meshStandardMaterial
              map={plaqueTex}
              emissiveMap={plaqueTex}
              emissive="#ffffff"
              emissiveIntensity={isStudio ? 0.2 : 0.55}
              roughness={0.25}
            />
          </mesh>
        </group>

        <mesh position={[0, 0.56, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.12, 0.92]} />
          <meshStandardMaterial color={isStudio ? '#ffffff' : '#334155'} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.58, 0.48]}>
          <boxGeometry args={[2.2, 0.14, 0.04]} />
          <meshStandardMaterial color="#38bdf8" emissive="#2563eb" emissiveIntensity={1.1} />
        </mesh>
        <mesh position={[0.4, 1.28, -0.1]} castShadow>
          <boxGeometry args={[0.64, 0.38, 0.04]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0.4, 1.28, -0.07]}>
          <planeGeometry args={[0.58, 0.32]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#38bdf8" emissiveIntensity={0.75} />
        </mesh>
        {/* Warm Reception Desk Lamp */}
        <mesh position={[-1.1, 1.32, 0.05]}>
          <cylinderGeometry args={[0.14, 0.18, 0.34, 14]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={0.9} />
        </mesh>
      </group>

      {/* 4. ZONE 1 — CENTER-NORTH EXECUTIVE GOVERNANCE BOARDROOM */}
      <group position={[0, floorY, -3.8]}>
        {/* Plush Woven Slate-Wool Architectural Boardroom Carpet */}
        <mesh position={[0, 0.016, 0]} receiveShadow>
          <boxGeometry args={[9.2, 0.024, 5.6]} />
          <meshStandardMaterial map={slateRugTex} roughness={0.94} />
        </mesh>
        {[-4.5, 4.5].map((gx) => (
          <group key={gx} position={[gx, 1.55, 0]}>
            <mesh>
              <boxGeometry args={[0.06, 3.1, 4.6]} />
              <meshPhysicalMaterial
                color={isStudio ? '#e0f2fe' : '#38bdf8'}
                transparent
                opacity={0.2}
                roughness={0.08}
              />
            </mesh>
            <mesh position={[0, 1.56, 0]}>
              <boxGeometry args={[0.1, 0.08, 4.68]} />
              <meshStandardMaterial color="#475569" metalness={0.6} />
            </mesh>
          </group>
        ))}
        <mesh position={[0, 0.82, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.2, 0.1, 2.2]} />
          <meshStandardMaterial color={isStudio ? '#7c4a27' : '#5e381f'} roughness={0.38} metalness={0.08} />
        </mesh>
        {/* Tabletop Executive Details: Open Laptops, Notebooks & Water Carafe */}
        {[-2.05, 2.05].map((lx, i) => (
          <group key={`blap-${i}`} position={[lx, 0.88, 0.55]} rotation={[0, i === 0 ? 0.2 : -0.2, 0]}>
            <mesh>
              <boxGeometry args={[0.42, 0.025, 0.3]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.13, -0.14]} rotation={[-0.25, 0, 0]}>
              <boxGeometry args={[0.42, 0.26, 0.02]} />
              <meshStandardMaterial color="#334155" metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.13, -0.125]} rotation={[-0.25, 0, 0]}>
              <planeGeometry args={[0.37, 0.21]} />
              <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.65} />
            </mesh>
          </group>
        ))}
        {/* Glass water carafe & cups on conference table */}
        <mesh position={[-1.2, 1.0, -0.3]}>
          <cylinderGeometry args={[0.07, 0.09, 0.26, 14]} />
          <meshPhysicalMaterial color="#e0f2fe" transparent opacity={0.65} roughness={0.08} />
        </mesh>
        <mesh position={[-0.95, 0.93, -0.24]}>
          <cylinderGeometry args={[0.045, 0.04, 0.11, 12]} />
          <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.65} roughness={0.08} />
        </mesh>
        {[-2.0, 2.0].map((tx) => (
          <mesh key={tx} position={[tx, 0.41, 0]} castShadow>
            <boxGeometry args={[0.55, 0.82, 1.1]} />
            <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
        {[-2.1, 0, 2.1].map((cx) => (
          <group key={`chairs-${cx}`}>
            <group position={[cx, 0, 1.55]}>
              <mesh position={[0, 0.46, 0]} castShadow>
                <boxGeometry args={[0.58, 0.09, 0.54]} />
                <meshStandardMaterial color="#334155" roughness={0.65} />
              </mesh>
              <mesh position={[0, 0.84, 0.24]} castShadow>
                <boxGeometry args={[0.54, 0.68, 0.09]} />
                <meshStandardMaterial color="#334155" roughness={0.65} />
              </mesh>
            </group>
            <group position={[cx, 0, -1.55]}>
              <mesh position={[0, 0.46, 0]} castShadow>
                <boxGeometry args={[0.58, 0.09, 0.54]} />
                <meshStandardMaterial color="#334155" roughness={0.65} />
              </mesh>
              <mesh position={[0, 0.84, -0.24]} castShadow>
                <boxGeometry args={[0.54, 0.68, 0.09]} />
                <meshStandardMaterial color="#334155" roughness={0.65} />
              </mesh>
            </group>
          </group>
        ))}
      </group>

      {/* 5. ZONE 2 — WEST WING WORKSTATIONS & BREAKOUT LOUNGE */}
      <group position={[-12.2, floorY, -3.5]}>
        <WorkstationDesk position={[0, 0, 0]} rotationY={Math.PI / 2} isStudio={isStudio} />
        <WorkstationDesk position={[0, 0, 2.7]} rotationY={Math.PI / 2} isStudio={isStudio} />
      </group>
      <group position={[-11.2, floorY, 3.2]}>
        {/* Plush Woven Warm-Sand Scandinavian Lounge Carpet */}
        <mesh position={[0, 0.016, 0]} receiveShadow>
          <boxGeometry args={[6.4, 0.024, 5.2]} />
          <meshStandardMaterial map={sandRugTex} roughness={0.95} />
        </mesh>
        <mesh position={[-2.2, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.46, 3.6]} />
          <meshStandardMaterial color={isStudio ? '#475569' : '#475569'} roughness={0.82} />
        </mesh>
        <mesh position={[-2.62, 0.78, 0]} castShadow>
          <boxGeometry args={[0.24, 0.6, 3.6]} />
          <meshStandardMaterial color={isStudio ? '#334155' : '#334155'} roughness={0.82} />
        </mesh>
        <mesh position={[-0.6, 0.4, 1.65]} castShadow receiveShadow>
          <boxGeometry args={[2.6, 0.46, 0.96]} />
          <meshStandardMaterial color={isStudio ? '#475569' : '#475569'} roughness={0.82} />
        </mesh>
        {/* Cozy Accent Throw Pillows on the Lounge Sofa */}
        {[
          { pos: [-1.95, 0.72, -1.0] as [number, number, number], c: '#b45309' },
          { pos: [-1.95, 0.72, 0.85] as [number, number, number], c: '#0f766e' },
          { pos: [-0.2, 0.72, 1.48] as [number, number, number], c: '#e2e8f0' },
        ].map((pil, idx) => (
          <mesh key={idx} position={pil.pos} rotation={[0.15, 0.25, -0.25]} castShadow>
            <boxGeometry args={[0.18, 0.34, 0.36]} />
            <meshStandardMaterial color={pil.c} roughness={0.88} />
          </mesh>
        ))}
        <mesh position={[0.4, 0.46, -0.8]} castShadow receiveShadow>
          <boxGeometry args={[1.65, 0.09, 1.25]} />
          <meshStandardMaterial color="#b4845a" roughness={0.42} />
        </mesh>
        {/* Cozy Fireside Coffee Table Details: Art Book, Softly Glowing Amber Candle & Espresso Cup */}
        <mesh position={[-0.08, 0.525, -0.58]} rotation={[0, 0.14, 0]} castShadow>
          <boxGeometry args={[0.38, 0.04, 0.28]} />
          <meshStandardMaterial color="#1e293b" roughness={0.55} />
        </mesh>
        <group position={[0.88, 0.56, -0.52]}>
          <mesh>
            <cylinderGeometry args={[0.055, 0.05, 0.11, 14]} />
            <meshPhysicalMaterial color="#fef3c7" transparent opacity={0.55} roughness={0.12} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <sphereGeometry args={[0.024, 8, 8]} />
            <meshStandardMaterial color="#fb923c" emissive="#f59e0b" emissiveIntensity={2.2} />
          </mesh>
        </group>
        {[
          [-0.32, 0.23, -1.32],
          [1.12, 0.23, -1.32],
          [-0.32, 0.23, -0.28],
          [1.12, 0.23, -0.28],
        ].map((p, idx) => (
          <mesh key={idx} position={p as [number, number, number]}>
            <cylinderGeometry args={[0.035, 0.035, 0.46, 8]} />
            <meshStandardMaterial color="#475569" metalness={0.65} />
          </mesh>
        ))}
      </group>

      {/* Executive Coffee & Espresso Bar (Upgraded with Barstools, Mugs & Pastry Dome) */}
      <group position={[-13.4, floorY, 9.2]}>
        <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.0, 0.9]} />
          <meshStandardMaterial color={isStudio ? '#ffffff' : '#334155'} roughness={0.3} />
        </mesh>
        <mesh position={[0, 1.03, 0]}>
          <boxGeometry args={[3.48, 0.07, 0.98]} />
          <meshStandardMaterial color="#92400e" roughness={0.38} />
        </mesh>
        <mesh position={[-0.85, 1.35, 0]} castShadow>
          <boxGeometry args={[0.6, 0.6, 0.48]} />
          <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.2} />
        </mesh>
        {/* Glass pastry cloche dome */}
        <mesh position={[0.9, 1.24, 0.05]}>
          <sphereGeometry args={[0.24, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshPhysicalMaterial color="#ffffff" transparent opacity={0.4} roughness={0.05} />
        </mesh>
        {/* Ceramic espresso mugs */}
        {[0.1, 0.35].map((mx, i) => (
          <mesh key={i} position={[mx, 1.13, 0.1]}>
            <cylinderGeometry args={[0.055, 0.045, 0.13, 12]} />
            <meshStandardMaterial color={i === 0 ? '#f8fafc' : '#38bdf8'} />
          </mesh>
        ))}
        {/* 3 Architectural Barstools */}
        {[-0.95, 0, 0.95].map((sx, i) => (
          <group key={i} position={[sx, 0, -0.82]}>
            <mesh position={[0, 0.72, 0]} castShadow>
              <cylinderGeometry args={[0.2, 0.18, 0.07, 16]} />
              <meshStandardMaterial color="#b4845a" roughness={0.45} />
            </mesh>
            <mesh position={[0, 0.36, 0]}>
              <cylinderGeometry args={[0.035, 0.035, 0.72, 8]} />
              <meshStandardMaterial color="#334155" metalness={0.75} />
            </mesh>
            <mesh position={[0, 0.04, 0]}>
              <cylinderGeometry args={[0.2, 0.2, 0.04, 14]} />
              <meshStandardMaterial color="#334155" metalness={0.75} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 6. ZONE 3 — SOUTH-EAST BACKLIT WALNUT EXECUTIVE BOOKCASE (Muted Leather-Bound Volumes & Brass Decor) */}
      <group position={[14.2, floorY, 4.6]} rotation={[0, -Math.PI / 2, 0]}>
        {/* Recessed Architectural Walnut Cabinet Backing & Frame */}
        <mesh position={[0, 1.45, -0.2]} castShadow receiveShadow>
          <boxGeometry args={[3.5, 2.9, 0.14]} />
          <meshStandardMaterial color={isStudio ? '#54321c' : '#2a180d'} roughness={0.55} />
        </mesh>
        {/* Left, Right & Center Vertical Walnut Uprights */}
        {[-1.7, 0, 1.7].map((vx) => (
          <mesh key={vx} position={[vx, 1.45, 0.02]} castShadow>
            <boxGeometry args={[0.1, 2.9, 0.56]} />
            <meshStandardMaterial color={isStudio ? '#6b3e20' : '#3a2010'} roughness={0.45} />
          </mesh>
        ))}
        {/* Horizontal Shelves + Subtle Warm Recessed Shelf Strip Lighting */}
        {[0.08, 0.72, 1.36, 2.0, 2.64, 2.86].map((sy, idx) => (
          <group key={idx} position={[0, sy, 0.02]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[3.5, 0.07, 0.56]} />
              <meshStandardMaterial color={isStudio ? '#734525' : '#402412'} roughness={0.44} />
            </mesh>
            {idx > 0 && idx < 5 && (
              <mesh position={[0, -0.045, -0.14]}>
                <boxGeometry args={[3.2, 0.015, 0.03]} />
                <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={isStudio ? 0.35 : 1.15} />
              </mesh>
            )}
          </group>
        ))}
        {/* Refined Muted Leather-Bound Executive Volumes (varied heights, natural gaps, brass accents) */}
        {[0.76, 1.4, 2.04].map((sy, rIdx) => (
          <group key={`shelf-${rIdx}`} position={[0, sy, 0.04]}>
            {[-1.42, -1.26, -1.1, -0.88, -0.72, -0.58, 0.25, 0.41, 0.57, 0.73, 1.05, 1.22].map((bx, bIdx) => {
              const bh = 0.34 + ((rIdx * 3 + bIdx) % 4) * 0.045;
              const palette = ['#1e293b', '#3b2416', '#1e3a5f', '#26463b', '#4c1d24', '#c7b8a1'];
              return (
                <mesh key={bIdx} position={[bx, bh / 2, 0]} castShadow>
                  <boxGeometry args={[0.11, bh, 0.28]} />
                  <meshStandardMaterial color={palette[(rIdx * 2 + bIdx) % palette.length]} roughness={0.52} />
                </mesh>
              );
            })}
          </group>
        ))}
        {/* Brass Executive Globe & Ceramic Sculpture on Lower Credenza Shelf */}
        <group position={[-0.85, 0.34, 0.04]}>
          <mesh>
            <sphereGeometry args={[0.16, 16, 14]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.35} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.08, 0.1, 0.08, 12]} />
            <meshStandardMaterial color="#d97706" metalness={0.8} roughness={0.22} />
          </mesh>
        </group>
        <mesh position={[0.85, 0.32, 0.04]} castShadow>
          <cylinderGeometry args={[0.09, 0.14, 0.38, 16]} />
          <meshStandardMaterial color={isStudio ? '#e2e8f0' : '#475569'} roughness={0.32} />
        </mesh>
      </group>

      {/* 7. ZONE 4 — EAST-NORTH WORKSTATIONS & VENDOR BAY */}
      <group position={[12.8, floorY, -0.5]}>
        <WorkstationDesk position={[0, 0, 0]} rotationY={-Math.PI / 2} isStudio={isStudio} />
      </group>
      <group position={[10.4, floorY, -4.6]}>
        {/* Plush Woven Slate-Wool Vendor Bay Rug */}
        <mesh position={[0, 0.016, 0]} receiveShadow>
          <boxGeometry args={[5.4, 0.024, 4.6]} />
          <meshStandardMaterial map={slateRugTex} roughness={0.94} />
        </mesh>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.15, 1.32, 0.96, 24]} />
          <meshStandardMaterial color={isStudio ? '#ffffff' : '#334155'} roughness={0.3} metalness={0.25} />
        </mesh>
      </group>

      {/* 8. POTTED ARCHITECTURAL TREES, LIVE TELEMETRY WALL & COZY SANCTUARY ACCENTS */}
      <PottedTree position={[-16.2, floorY, -10.2]} isStudio={isStudio} />
      <PottedTree position={[16.2, floorY, -10.2]} isStudio={isStudio} />
      <PottedTree position={[-16.2, floorY, 12.2]} isStudio={isStudio} />
      <PottedTree position={[16.2, floorY, 12.2]} isStudio={isStudio} />
      <PottedTree position={[-16.2, floorY, 1.2]} isStudio={isStudio} />
      <PottedTree position={[16.2, floorY, 1.2]} isStudio={isStudio} />

      {/* Live Real-Time 3D Executive Governance Wall Display in North-West Gallery */}
      <LiveGovernanceTelemetryWall position={[-8.8, floorY, -8.8]} rotationY={0.42} isStudio={isStudio} />

      {/* Indoor Zen Reflecting Water Pool & Bamboo Sanctuary right beside the North window & Barn Owl perch */}
      <ZenReflectingPool position={[6.4, floorY, -9.6]} isStudio={isStudio} />

      {/* Cozy Linear Glass Fireplace Hearth & Warm Architectural Linen Floor Lamps in West Wing Lounge & Library */}
      <CozyLoungeHearth position={[-16.05, floorY, 3.2]} isStudio={isStudio} />
      <ArchitecturalFloorLamp position={[-14.3, floorY, 0.7]} isStudio={isStudio} />
      <ArchitecturalFloorLamp position={[-14.3, floorY, 5.6]} isStudio={isStudio} />
      <ArchitecturalFloorLamp position={[13.4, floorY, 7.6]} isStudio={isStudio} />

      {/* Plush Woven Oatmeal Nordic Wool Area Rug in the South Welcome Atrium (Reception & Zane's Area) */}
      <mesh position={[-3.2, floorY + 0.016, 8.8]} receiveShadow>
        <boxGeometry args={[6.2, 0.024, 4.4]} />
        <meshStandardMaterial map={oatmealRugTex} roughness={0.95} />
      </mesh>

      {/* Cozy Velvet Accent Ottomans in the West Wing Fireside Lounge */}
      {[
        { pos: [-9.2, floorY + 0.22, 4.8] as [number, number, number], c: '#b45309' },
        { pos: [-10.3, floorY + 0.22, 5.5] as [number, number, number], c: '#0f766e' },
      ].map((ot, idx) => (
        <mesh key={`ott-${idx}`} position={ot.pos} castShadow receiveShadow>
          <cylinderGeometry args={[0.38, 0.36, 0.44, 18]} />
          <meshStandardMaterial color={ot.c} roughness={0.86} />
        </mesh>
      ))}

      {/* True Recessed Walnut Planter Trough with Sculpted Botanical Snake-Plant Fronds flanking the Stairwell Core */}
      <BotanicalPlanterTrough position={[7.45, floorY, 10.6]} isStudio={isStudio} />

      {/* 9. BREATHTAKING 360° NORDIC FJORD & NORTHERN LIGHTS WORLD */}
      <NordicFjordWorld />

      {/* 10. LIVING NORWEGIAN WATERFRONT VILLAGE, LIGHTHOUSE, PINE FORESTS & GLIDING VESSELS */}
      <NordicVillageAndBoats />

      {/* 11. SOFT HIGH ALPINE DAYLIGHT CLOUDS (Hidden at Night so Aurora Borealis & snow peaks shine crystal-clear!) */}
      {isStudio && (
        <group ref={cloudsRef}>
          {clouds.map((c, idx) => (
            <group key={`cloud-${idx}`} position={[c.pos[0], c.pos[1] + 24, c.pos[2]]}>
              <mesh scale={[c.s, c.s * 0.2, c.s * 0.55]}>
                <sphereGeometry args={[1, 14, 10]} />
                <meshStandardMaterial color="#ffffff" transparent opacity={0.34} roughness={1} depthWrite={false} />
              </mesh>
              <mesh position={[c.s * 0.48, 0.38, 0.35]} scale={[c.s * 0.62, c.s * 0.18, c.s * 0.45]}>
                <sphereGeometry args={[1, 12, 8]} />
                <meshStandardMaterial color="#f8fafc" transparent opacity={0.28} roughness={1} depthWrite={false} />
              </mesh>
            </group>
          ))}
        </group>
      )}
    </group>
  );
}
