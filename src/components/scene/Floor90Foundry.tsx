import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  makeBasaltFoundryTexture,
  makeDomainThreeWallTexture,
  makeFloor90PlaqueTexture,
  makeSmokedOakFloorTexture,
  makeWovenRugTexture,
} from '../../engine/proceduralTextures';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';
import { NordicFjordWorld } from './NordicFjordWorld';
import { NordicVillageAndBoats } from './NordicVillageAndBoats';

/** Sculpted Nordic Pine & Copper Bonsai Corner Planter (Distinct Floor 90 Foundry botanical) */
function FoundryCopperPlanter({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.32, 0.72, 20]} />
        <meshStandardMaterial color={isStudio ? '#27272a' : '#18181b'} roughness={0.44} metalness={0.22} />
      </mesh>
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.405, 0.032, 10, 24]} />
        <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.37, 0.37, 0.05, 18]} />
        <meshStandardMaterial color="#292524" roughness={0.92} />
      </mesh>
      {/* Sculpted Dark Cedar Trunk */}
      <mesh position={[0, 1.35, 0]} rotation={[0.06, 0, -0.07]} castShadow>
        <cylinderGeometry args={[0.045, 0.07, 1.38, 10]} />
        <meshStandardMaterial color="#451a03" roughness={0.82} />
      </mesh>
      {/* Deep Nordic Pine & Warm Olive Foliage Clusters */}
      {[
        { pos: [0, 2.2, 0] as [number, number, number], r: 0.46, c: isStudio ? '#2d5a43' : '#1b3b2b' },
        { pos: [0.35, 1.98, 0.18] as [number, number, number], r: 0.34, c: isStudio ? '#3a6b50' : '#234a36' },
        { pos: [-0.34, 2.05, -0.16] as [number, number, number], r: 0.36, c: isStudio ? '#264d39' : '#163023' },
        { pos: [0.14, 2.48, -0.15] as [number, number, number], r: 0.3, c: isStudio ? '#4a7c59' : '#2b5941' },
      ].map((leaf, idx) => (
        <mesh key={idx} position={leaf.pos} scale={[1.12, 0.78, 1.05]} castShadow>
          <icosahedronGeometry args={[leaf.r, 1]} />
          <meshStandardMaterial color={leaf.c} roughness={0.78} />
        </mesh>
      ))}
    </group>
  );
}

/** Floor 90 Sculptural Volcanic Basalt & Warm Amber Ember Hearth Basin (below Barn Owl window!) */
function EmberHearthBasin({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  const glowRef = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (glowRef.current) {
      const mat = glowRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = (isStudio ? 0.45 : 1.15) + Math.sin(state.clock.getElapsedTime() * 2.4) * 0.16;
    }
  });

  return (
    <group position={position}>
      {/* Honed Basalt Hearth Plinth */}
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.75, 0.4, 1.75]} />
        <meshStandardMaterial color={isStudio ? '#3f3f46' : '#18181b'} roughness={0.45} />
      </mesh>
      {/* Brushed Copper Trim Collar */}
      <mesh position={[0, 0.41, 0]}>
        <boxGeometry args={[2.56, 0.03, 1.56]} />
        <meshStandardMaterial color="#c2743b" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Warm Glowing Amber Lava-Glass Bed */}
      <mesh ref={glowRef} position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.35, 1.35]} />
        <meshStandardMaterial
          color="#ea580c"
          emissive="#f59e0b"
          emissiveIntensity={isStudio ? 0.5 : 1.15}
          roughness={0.25}
        />
      </mesh>
      {/* Dark Volcanic Basalt Stones & Amber Crystal Pillars */}
      {[
        [-0.75, 0.42, 0.2],
        [0.72, 0.42, -0.22],
        [-0.22, 0.42, -0.25],
        [0.32, 0.42, 0.24],
      ].map(([sx, sy, sz], i) => (
        <mesh key={i} position={[sx, sy, sz]} scale={[1.2, 0.65, 1.0]}>
          <dodecahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial color="#27272a" roughness={0.65} />
        </mesh>
      ))}
      {/* Glass Wind Guard Enclosure */}
      <mesh position={[0, 0.68, 0.74]}>
        <boxGeometry args={[2.45, 0.52, 0.04]} />
        <meshPhysicalMaterial color="#fef3c7" transparent opacity={0.2} roughness={0.08} />
      </mesh>
      <mesh position={[0, 0.68, -0.74]}>
        <boxGeometry args={[2.45, 0.52, 0.04]} />
        <meshPhysicalMaterial color="#fef3c7" transparent opacity={0.2} roughness={0.08} />
      </mesh>
      <pointLight position={[0, 0.85, 0]} color="#fb923c" intensity={isStudio ? 0.55 : 1.55} distance={6.5} decay={2} />
    </group>
  );
}

/** Live Real-Time 3D Domain III AI Safety Telemetry Wall Display in Floor 90 North-West Gallery */
function LiveDomainThreeTelemetryWall({
  position,
  rotationY = 0,
  isStudio,
}: {
  position: [number, number, number];
  rotationY?: number;
  isStudio: boolean;
}) {
  const solvedCount = useWatchtowerStore((s) => Object.keys(s.solvedChapters).length);
  const architecture = useWatchtowerStore((s) => s.architectureVerified);
  const fairness = useWatchtowerStore((s) => s.fairnessAudited);
  const redTeam = useWatchtowerStore((s) => s.redTeamHardened);
  const xai = useWatchtowerStore((s) => s.xaiOversightReady);
  const deployGate = useWatchtowerStore((s) => s.deployGateLocked);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);

  const wallTex = useMemo(
    () =>
      makeDomainThreeWallTexture({
        solvedCount,
        architecture,
        fairness,
        redTeam,
        xai,
        deployGate,
        mode: difficultyMode,
      }),
    [solvedCount, architecture, fairness, redTeam, xai, deployGate, difficultyMode]
  );

  useEffect(() => () => wallTex.dispose(), [wallTex]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.12, 0.62]} />
        <meshStandardMaterial color={isStudio ? '#27272a' : '#18181b'} metalness={0.5} roughness={0.32} />
      </mesh>
      {[-1.15, 1.15].map((sx) => (
        <mesh key={sx} position={[sx, 1.55, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 3.0, 12]} />
          <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
        </mesh>
      ))}
      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[2.76, 1.62, 0.09]} />
        <meshStandardMaterial color="#18110e" metalness={0.62} roughness={0.28} />
      </mesh>
      <mesh position={[0, 1.9, 0.052]}>
        <planeGeometry args={[2.62, 1.48]} />
        <meshStandardMaterial map={wallTex} emissiveMap={wallTex} emissive="#ffffff" emissiveIntensity={0.42} />
      </mesh>
    </group>
  );
}

/** Recessed Stairwell Botanical Planter Trough matching Floor 90 Copper & Cedar Aesthetic */
function FoundryPlanterTrough({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.27, 0.99]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.54, 0.07]} />
        <meshStandardMaterial color="#3b261b" roughness={0.44} />
      </mesh>
      <mesh position={[0, 0.27, -0.99]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.54, 0.07]} />
        <meshStandardMaterial color="#3b261b" roughness={0.44} />
      </mesh>
      <mesh position={[-0.315, 0.27, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.07, 0.54, 1.92]} />
        <meshStandardMaterial color="#3b261b" roughness={0.44} />
      </mesh>
      <mesh position={[0.315, 0.27, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.07, 0.54, 1.92]} />
        <meshStandardMaterial color="#3b261b" roughness={0.44} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.72, 0.08, 2.08]} />
        <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[0.56, 0.08, 1.9]} />
        <meshStandardMaterial color="#292524" roughness={0.94} />
      </mesh>
      {[-0.65, -0.22, 0.22, 0.65].map((gz, i) => (
        <group key={i} position={[0, 0.46, gz]}>
          {[
            { dx: -0.09, dz: -0.06, h: 0.64, rotZ: 0.14, rotY: 0.3, col: '#2d5a43' },
            { dx: 0.02, dz: 0.04, h: 0.78, rotZ: -0.06, rotY: 1.1, col: '#3a6b50' },
            { dx: 0.1, dz: -0.05, h: 0.58, rotZ: -0.15, rotY: 2.2, col: '#234a36' },
          ].map((blade, bIdx) => (
            <mesh
              key={bIdx}
              position={[blade.dx, blade.h / 2, blade.dz]}
              rotation={[0.04, blade.rotY, blade.rotZ]}
              castShadow
            >
              <boxGeometry args={[0.055, blade.h, 0.012]} />
              <meshStandardMaterial color={blade.col} roughness={0.55} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/**
 * FLOOR 90 — DOMAIN III: AI SAFETY, TESTING & RED-TEAMING FOUNDRY
 * Same cantilevered 360° Nordic Fjord Glass Observatory DNA (now 2 stories higher above the fjord!),
 * with a completely distinct Smoked-Oak, Volcanic Basalt, Acoustic Cedar & Brushed-Copper Design Foundry interior.
 */
export function Floor90Foundry() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const isStudio = atmosphere === 'studio';
  const isNight = !isStudio;

  const smokedOakTex = useMemo(() => makeSmokedOakFloorTexture(isNight), [isNight]);
  const basaltTex = useMemo(() => makeBasaltFoundryTexture(isNight), [isNight]);
  const terracottaRugTex = useMemo(() => makeWovenRugTexture(isNight, 'terracotta'), [isNight]);
  const warmSandRugTex = useMemo(() => makeWovenRugTexture(isNight, 'warm-sand'), [isNight]);
  const plaqueTex = useMemo(() => makeFloor90PlaqueTexture(), []);

  useEffect(() => {
    return () => {
      smokedOakTex.dispose();
      basaltTex.dispose();
      terracottaRugTex.dispose();
      warmSandRugTex.dispose();
      plaqueTex.dispose();
    };
  }, [smokedOakTex, basaltTex, terracottaRugTex, warmSandRugTex, plaqueTex]);

  const floorY = -1.66;
  const mullionColor = isStudio ? '#27272a' : '#18181b';

  return (
    <group>
      {/* ===================================================================== */}
      {/* 1. SAME 360° NORDIC FJORD SKYLINE — ELEVATED 2 FULL STORIES HIGHER!   */}
      {/* ===================================================================== */}
      <group position={[0, -10.4, 0]}>
        <NordicFjordWorld />
        <NordicVillageAndBoats />
      </group>

      {/* ===================================================================== */}
      {/* 2. FLOOR 90 SMOKED-OAK & VOLCANIC BASALT PENTHOUSE FOUNDRY SLAB       */}
      {/* ===================================================================== */}
      <mesh position={[0, floorY - 0.14, 1.0]} receiveShadow>
        <boxGeometry args={[34.4, 0.28, 25.4]} />
        <meshStandardMaterial map={smokedOakTex} roughness={0.44} metalness={0.08} />
      </mesh>

      {/* Central Honed Basalt Testing Foundry Deck with Brushed-Copper Trim */}
      <mesh position={[0, floorY + 0.015, -3.6]} receiveShadow>
        <boxGeometry args={[10.8, 0.03, 7.6]} />
        <meshStandardMaterial map={basaltTex} roughness={0.34} metalness={0.14} />
      </mesh>
      <mesh position={[0, floorY + 0.025, -3.6]}>
        <ringGeometry args={[3.55, 3.68, 48]} />
        <meshStandardMaterial color="#c2743b" metalness={0.84} roughness={0.2} side={THREE.DoubleSide} />
      </mesh>

      {/* Subtle Brushed-Copper Concourse Inlay Lines */}
      <mesh position={[0, floorY + 0.02, 4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.07, 8.2]} />
        <meshStandardMaterial color="#c2743b" metalness={0.85} roughness={0.22} />
      </mesh>

      {/* 360° Panoramic Floor-to-Ceiling Glass Curtain Wall + Brushed-Copper & Charcoal Mullions */}
      {[
        { pos: [0, 1.95, -11.55] as [number, number, number], size: [34.2, 7.22, 0.08] as [number, number, number] },
        { pos: [-17.15, 1.95, 1.0] as [number, number, number], size: [0.08, 7.22, 25.1] as [number, number, number] },
        { pos: [17.15, 1.95, 1.0] as [number, number, number], size: [0.08, 7.22, 25.1] as [number, number, number] },
        { pos: [0, 1.95, 13.55] as [number, number, number], size: [34.2, 7.22, 0.08] as [number, number, number] },
      ].map((w, i) => (
        <mesh key={`wall-${i}`} position={w.pos}>
          <boxGeometry args={w.size} />
          <meshPhysicalMaterial
            color={isStudio ? '#fef3c7' : '#94a3b8'}
            transparent
            opacity={isStudio ? 0.06 : 0.09}
            roughness={0.06}
            metalness={0.08}
          />
        </mesh>
      ))}

      {/* Structural Steel & Copper Window Mullions */}
      {[-17.1, -11.4, -5.7, 0, 5.7, 11.4, 17.1].map((mx) => (
        <group key={`mull-${mx}`}>
          <mesh position={[mx, 1.95, -11.52]}>
            <boxGeometry args={[0.16, 7.25, 0.24]} />
            <meshStandardMaterial color={mullionColor} metalness={0.72} roughness={0.28} />
          </mesh>
          <mesh position={[mx, 1.95, 13.52]}>
            <boxGeometry args={[0.16, 7.25, 0.24]} />
            <meshStandardMaterial color={mullionColor} metalness={0.72} roughness={0.28} />
          </mesh>
        </group>
      ))}
      {[-6.5, -1.5, 3.5, 8.5].map((mz) => (
        <group key={`smull-${mz}`}>
          <mesh position={[-17.12, 1.95, mz]}>
            <boxGeometry args={[0.24, 7.25, 0.16]} />
            <meshStandardMaterial color={mullionColor} metalness={0.72} roughness={0.28} />
          </mesh>
          <mesh position={[17.12, 1.95, mz]}>
            <boxGeometry args={[0.24, 7.25, 0.16]} />
            <meshStandardMaterial color={mullionColor} metalness={0.72} roughness={0.28} />
          </mesh>
        </group>
      ))}

      {/* Penthouse Glass Skylight Timber-Beam Ceiling (Walk Mode Only, with Open Stairwell Cutout up to Floor 91!) */}
      {cameraMode === 'walk' && (
        <group position={[0, 5.56, 1.0]}>
          {/* Outer Timber Roof Ring Frame (open skylight in center + open stairwell shaft on South-East x: 7.2..11.2!) */}
          <mesh position={[0, 0.12, -9.8]}>
            <boxGeometry args={[34.4, 0.24, 5.8]} />
            <meshStandardMaterial color={isStudio ? '#2c221d' : '#181412'} roughness={0.55} />
          </mesh>
          {/* South-West Roof Frame (left of stairwell, x: -17.2..7.2) */}
          <mesh position={[-5.0, 0.12, 9.8]}>
            <boxGeometry args={[24.4, 0.24, 5.8]} />
            <meshStandardMaterial color={isStudio ? '#2c221d' : '#181412'} roughness={0.55} />
          </mesh>
          {/* South-East Roof Frame (right of stairwell, x: 11.2..17.2) */}
          <mesh position={[14.2, 0.12, 9.8]}>
            <boxGeometry args={[6.0, 0.24, 5.8]} />
            <meshStandardMaterial color={isStudio ? '#2c221d' : '#181412'} roughness={0.55} />
          </mesh>
          {/* Copper-Trimmed Stairwell Opening Rim leading up to Floor 91 Starlight Observatory! */}
          <mesh position={[9.2, 0.02, 7.0]}>
            <boxGeometry args={[4.1, 0.3, 0.16]} />
            <meshStandardMaterial color="#c2743b" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[7.2, 0.02, 9.85]}>
            <boxGeometry args={[0.16, 0.3, 5.7]} />
            <meshStandardMaterial color="#c2743b" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[11.2, 0.02, 9.85]}>
            <boxGeometry args={[0.16, 0.3, 5.7]} />
            <meshStandardMaterial color="#c2743b" metalness={0.75} roughness={0.28} />
          </mesh>
          <mesh position={[-13.5, 0.12, 0]}>
            <boxGeometry args={[7.4, 0.24, 14.0]} />
            <meshStandardMaterial color={isStudio ? '#2c221d' : '#181412'} roughness={0.55} />
          </mesh>
          <mesh position={[13.5, 0.12, 0]}>
            <boxGeometry args={[7.4, 0.24, 14.0]} />
            <meshStandardMaterial color={isStudio ? '#2c221d' : '#181412'} roughness={0.55} />
          </mesh>
          {/* Exposed Nordic Cedar Skylight Beams spanning across the panoramic roof (stops clear of stairwell shaft) */}
          {[-7.5, -2.5, 2.5].map((bx) => (
            <mesh key={`beam-${bx}`} position={[bx, 0.04, 0]}>
              <boxGeometry args={[0.24, 0.34, 25.0]} />
              <meshStandardMaterial color="#4a3121" roughness={0.48} />
            </mesh>
          ))}
          <mesh position={[7.5, 0.04, -3.2]}>
            <boxGeometry args={[0.24, 0.34, 18.6]} />
            <meshStandardMaterial color="#4a3121" roughness={0.48} />
          </mesh>
          {/* Penthouse Glass Skylight Canopy */}
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[19.8, 0.06, 14.0]} />
            <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.14} roughness={0.08} />
          </mesh>
          {/* Warm Brushed-Copper Halo Ring Chandelier suspended over the Central Model Foundry */}
          <group position={[0, -1.05, -4.6]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[2.4, 0.055, 16, 56]} />
              <meshStandardMaterial
                color="#fbbf24"
                emissive="#f59e0b"
                emissiveIntensity={isStudio ? 0.6 : 1.5}
                metalness={0.7}
              />
            </mesh>
            {[-2.2, 2.2].map((cx) => (
              <mesh key={cx} position={[cx, 0.55, 0]}>
                <cylinderGeometry args={[0.015, 0.015, 1.1, 8]} />
                <meshStandardMaterial color="#c2743b" metalness={0.85} />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* ===================================================================== */}
      {/* 3. ACOUSTIC CEDAR RECEPTION WALL + BRUSHED-COPPER FLOOR 90 PLAQUE     */}
      {/* ===================================================================== */}
      <group position={[-4.8, floorY, 10.4]}>
        {/* Honed Basalt Reception Desk */}
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.08, 0.85]} />
          <meshStandardMaterial color={isStudio ? '#27272a' : '#18181b'} roughness={0.38} />
        </mesh>
        <mesh position={[0, 1.09, 0]} castShadow>
          <boxGeometry args={[3.52, 0.06, 0.94]} />
          <meshStandardMaterial color="#c2743b" metalness={0.78} roughness={0.24} />
        </mesh>
        {/* Warm Cedar Acoustic Slat Backdrop Wall */}
        <group position={[0, 1.8, 0.62]}>
          <mesh castShadow>
            <boxGeometry args={[3.7, 3.6, 0.14]} />
            <meshStandardMaterial color="#291d16" roughness={0.55} />
          </mesh>
          {Array.from({ length: 17 }).map((_, i) => (
            <mesh key={i} position={[-1.6 + i * 0.2, 0, -0.09]}>
              <boxGeometry args={[0.09, 3.45, 0.06]} />
              <meshStandardMaterial color="#7c4a27" roughness={0.46} />
            </mesh>
          ))}
          {/* Brushed Copper FLOOR 90 · AI SAFETY FOUNDRY Plaque */}
          <mesh position={[0, 0.65, -0.14]}>
            <boxGeometry args={[2.45, 0.64, 0.05]} />
            <meshStandardMaterial map={plaqueTex} emissiveMap={plaqueTex} emissive="#ffffff" emissiveIntensity={0.22} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================== */}
      {/* 4. CENTRAL MODEL FOUNDRY HEXAGONAL TESTING CONSOLE (ZONE 1 BASE)      */}
      {/* ===================================================================== */}
      <group position={[0, floorY, -3.6]}>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.55, 2.75, 0.88, 8]} />
          <meshStandardMaterial color={isStudio ? '#27272a' : '#18181b'} roughness={0.34} metalness={0.22} />
        </mesh>
        <mesh position={[0, 0.9, 0]} castShadow>
          <cylinderGeometry args={[2.62, 2.62, 0.07, 8]} />
          <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
        </mesh>
        {/* Side Glass Testing Partitions */}
        {[-4.5, 4.5].map((gx) => (
          <group key={`fpart-${gx}`} position={[gx, 1.55, 0]}>
            <mesh>
              <boxGeometry args={[0.06, 3.1, 4.4]} />
              <meshPhysicalMaterial color="#fed7aa" transparent opacity={0.18} roughness={0.08} />
            </mesh>
            <mesh position={[0, 1.56, 0]}>
              <boxGeometry args={[0.1, 0.07, 4.45]} />
              <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* 5. WEST WING BIAS & FAIRNESS LAB + COZY TERRACOTTA LOUNGE + POUR-OVER */}
      {/* ===================================================================== */}
      {/* Terracotta Woven Wool Rug under West Wing Lab */}
      <mesh position={[-11.2, floorY + 0.025, 2.8]} castShadow receiveShadow>
        <boxGeometry args={[5.8, 0.04, 4.9]} />
        <meshStandardMaterial map={terracottaRugTex} roughness={0.88} />
      </mesh>
      {/* West Wing Fairness Lab Bench */}
      <group position={[-10.8, floorY, 2.4]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.9, 0.92, 1.35]} />
          <meshStandardMaterial color="#27272a" roughness={0.38} />
        </mesh>
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[1.98, 0.06, 1.42]} />
          <meshStandardMaterial color="#c2743b" metalness={0.8} roughness={0.22} />
        </mesh>
      </group>
      {/* Cozy Saddle-Leather West Wing Lounge Sofa */}
      <group position={[-13.4, floorY, 3.2]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.46, 3.55]} />
          <meshStandardMaterial color={isStudio ? '#7c3f21' : '#572a14'} roughness={0.62} />
        </mesh>
        <mesh position={[-0.38, 0.72, 0]} castShadow>
          <boxGeometry args={[0.28, 0.56, 3.55]} />
          <meshStandardMaterial color={isStudio ? '#6c341a' : '#4a2310'} roughness={0.62} />
        </mesh>
      </group>
      {/* West Wing Linear Hearth Glass Fireplace */}
      <group position={[-16.05, floorY, 3.2]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.64, 3.05]} />
          <meshStandardMaterial color="#18181b" roughness={0.42} />
        </mesh>
        <mesh position={[0.1, 0.68, 0]}>
          <boxGeometry args={[0.22, 0.14, 2.2]} />
          <meshStandardMaterial color="#fb923c" emissive="#f97316" emissiveIntensity={1.65} />
        </mesh>
        <pointLight position={[0.5, 1.0, 0]} color="#fb923c" intensity={isStudio ? 0.55 : 1.4} distance={6.5} />
      </group>

      {/* Nordic Copper Pour-Over & Espresso Bar (SW Corner) */}
      <group position={[-13.4, floorY, 9.2]}>
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.08, 0.95]} />
          <meshStandardMaterial color="#3b261b" roughness={0.44} />
        </mesh>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[3.5, 0.06, 1.05]} />
          <meshStandardMaterial color="#18181b" roughness={0.28} />
        </mesh>
        {/* Copper Espresso Machine & Pour-Over Kettle */}
        <mesh position={[-0.8, 1.38, 0]} castShadow>
          <boxGeometry args={[0.72, 0.5, 0.45]} />
          <meshStandardMaterial color="#c2743b" metalness={0.86} roughness={0.18} />
        </mesh>
        <mesh position={[0.3, 1.24, 0.05]} castShadow>
          <cylinderGeometry args={[0.11, 0.14, 0.24, 16]} />
          <meshStandardMaterial color="#d97706" metalness={0.88} roughness={0.18} />
        </mesh>
        {/* Warm Amber Pendant Lights over Espresso Bar */}
        {[-0.9, 0.9].map((px) => (
          <group key={`pendant-${px}`} position={[px, 2.65, 0]}>
            <mesh position={[0, 0.6, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 1.2, 8]} />
              <meshStandardMaterial color="#18181b" />
            </mesh>
            <mesh>
              <coneGeometry args={[0.24, 0.22, 18]} />
              <meshStandardMaterial color="#c2743b" metalness={0.84} roughness={0.2} />
            </mesh>
            <mesh position={[0, -0.09, 0]}>
              <sphereGeometry args={[0.07, 12, 12]} />
              <meshStandardMaterial color="#fef3c7" emissive="#fbbf24" emissiveIntensity={1.6} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* 6. EAST WING XAI DESK PEDESTAL, WARM SAND RUG & FOUNDRY DETAILS       */}
      {/* ===================================================================== */}
      <mesh position={[10.4, floorY + 0.025, -4.6]} receiveShadow>
        <boxGeometry args={[4.4, 0.04, 4.2]} />
        <meshStandardMaterial map={warmSandRugTex} roughness={0.88} />
      </mesh>
      <group position={[10.4, floorY, -4.6]}>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.25, 0.96, 2.25]} />
          <meshStandardMaterial color="#27272a" roughness={0.36} />
        </mesh>
        <mesh position={[0, 0.98, 0]}>
          <boxGeometry args={[2.32, 0.06, 2.32]} />
          <meshStandardMaterial color="#c2743b" metalness={0.82} roughness={0.22} />
        </mesh>
      </group>

      {/* Side Workstations */}
      <group position={[-12.2, floorY, -2.1]}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.8, 4.4]} />
          <meshStandardMaterial color="#3b261b" roughness={0.44} />
        </mesh>
      </group>
      <group position={[12.8, floorY, -0.5]}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.8, 1.85]} />
          <meshStandardMaterial color="#3b261b" roughness={0.44} />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* 7. LIVE 3D DOMAIN III TELEMETRY WALL, EMBER HEARTH & BOTANICALS       */}
      {/* ===================================================================== */}
      <LiveDomainThreeTelemetryWall position={[-8.8, floorY, -8.8]} rotationY={0.32} isStudio={isStudio} />
      <EmberHearthBasin position={[6.4, floorY, -9.6]} isStudio={isStudio} />
      <FoundryPlanterTrough position={[7.45, floorY, 10.6]} />

      <FoundryCopperPlanter position={[-15.7, floorY, -10.1]} isStudio={isStudio} />
      <FoundryCopperPlanter position={[15.7, floorY, -10.1]} isStudio={isStudio} />
      <FoundryCopperPlanter position={[-15.7, floorY, 12.1]} isStudio={isStudio} />
      <FoundryCopperPlanter position={[15.7, floorY, 12.1]} isStudio={isStudio} />
    </group>
  );
}
