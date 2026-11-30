import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PedestrianSeed {
  axis: 'x' | 'z';
  lane: number;
  basePos: number;
  range: number;
  speed: number;
  dir: number;
  phase: number;
  coatColor: string;
}

interface CarSeed {
  axis: 'x' | 'z';
  lane: number;
  offset: number;
  speed: number;
  dir: number;
  color: string;
}

interface TreeSeed {
  x: number;
  z: number;
  scale: number;
  tone: string;
}

const PEDESTRIAN_COUNT = 110;
const CAR_COUNT = 44;

/** Animated tiny city pedestrians strolling along sidewalks, parks, and riverfront walkways */
function CityPedestrians({ isStudio }: { isStudio: boolean }) {
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const headRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<PedestrianSeed[]>(() => {
    const coatPalette = [
      '#e11d48',
      '#2563eb',
      '#f59e0b',
      '#0d9488',
      '#f8fafc',
      '#7c3aed',
      '#ea580c',
      '#38bdf8',
      '#10b981',
      '#eab308',
    ];
    const list: PedestrianSeed[] = [];

    // 1. Central NW Park walkways (-72..-36, -70..-26) — ~38 strolling park visitors
    for (let i = 0; i < 38; i++) {
      const onEW = i % 2 === 0;
      list.push({
        axis: onEW ? 'x' : 'z',
        lane: onEW ? -62 + (i % 5) * 7.2 : -66 + (i % 5) * 6.2,
        basePos: onEW ? -54 : -48,
        range: 14 + (i % 4) * 2.2,
        speed: 0.75 + (i % 5) * 0.16,
        dir: i % 2 === 0 ? 1 : -1,
        phase: i * 1.13,
        coatColor: coatPalette[i % coatPalette.length],
      });
    }

    // 2. South-West Promenade Park (-66..-36, 30..64) — ~24 strolling visitors
    for (let i = 0; i < 24; i++) {
      const onEW = i % 2 === 0;
      list.push({
        axis: onEW ? 'x' : 'z',
        lane: onEW ? 36 + (i % 4) * 6.5 : -60 + (i % 4) * 6.5,
        basePos: onEW ? -50 : 48,
        range: 12 + (i % 3) * 2.5,
        speed: 0.7 + (i % 4) * 0.18,
        dir: i % 2 === 0 ? 1 : -1,
        phase: i * 0.91,
        coatColor: coatPalette[(i + 3) % coatPalette.length],
      });
    }

    // 3. City Avenue Sidewalks (near Floor 88 streets: ±14, ±38) & Eastern Waterfront Boardwalk (x = 64.5)
    const sidewalkLanes = [-39.9, -36.1, -15.9, -12.1, 12.1, 15.9, 36.1, 39.9];
    for (let i = 0; i < PEDESTRIAN_COUNT - 62; i++) {
      const isWaterfront = i % 4 === 0;
      if (isWaterfront) {
        list.push({
          axis: 'z',
          lane: 63.8 + (i % 2) * 1.4,
          basePos: -40 + (i % 7) * 14,
          range: 24,
          speed: 0.85 + (i % 4) * 0.15,
          dir: i % 2 === 0 ? 1 : -1,
          phase: i * 0.77,
          coatColor: coatPalette[(i + 5) % coatPalette.length],
        });
      } else {
        const onEW = i % 2 === 0;
        list.push({
          axis: onEW ? 'x' : 'z',
          lane: sidewalkLanes[i % sidewalkLanes.length],
          basePos: -28 + (i % 6) * 11,
          range: 28,
          speed: 0.9 + (i % 5) * 0.14,
          dir: i % 3 === 0 ? -1 : 1,
          phase: i * 0.63,
          coatColor: coatPalette[(i + 1) % coatPalette.length],
        });
      }
    }

    return list;
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    const head = headRef.current;
    if (!body || !head) return;
    const col = new THREE.Color();
    const headCol = new THREE.Color(isStudio ? '#fde6d2' : '#f1d2b6');

    for (let i = 0; i < seeds.length; i++) {
      col.set(seeds[i].coatColor);
      body.setColorAt(i, col);
      head.setColorAt(i, headCol);
    }
    if (body.instanceColor) body.instanceColor.needsUpdate = true;
    if (head.instanceColor) head.instanceColor.needsUpdate = true;
  }, [seeds, isStudio]);

  useFrame((state) => {
    const body = bodyRef.current;
    const head = headRef.current;
    if (!body || !head) return;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      // Smooth back-and-forth strolling motion
      const travel = Math.sin(t * 0.08 * s.speed + s.phase) * s.range * s.dir;
      const x = s.axis === 'x' ? s.basePos + travel : s.lane;
      const z = s.axis === 'z' ? s.basePos + travel : s.lane;
      const bob = Math.abs(Math.sin(t * 4.2 * s.speed + s.phase)) * 0.08;

      dummy.position.set(x, 0.58 + bob, z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.42, 0.85, 0.42);
      dummy.updateMatrix();
      body.setMatrixAt(i, dummy.matrix);

      dummy.position.set(x, 1.18 + bob, z);
      dummy.scale.set(0.32, 0.32, 0.32);
      dummy.updateMatrix();
      head.setMatrixAt(i, dummy.matrix);
    }
    body.instanceMatrix.needsUpdate = true;
    head.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[undefined, undefined, PEDESTRIAN_COUNT]} frustumCulled={false}>
        <cylinderGeometry args={[0.45, 0.52, 1, 8]} />
        <meshStandardMaterial roughness={0.65} />
      </instancedMesh>
      <instancedMesh ref={headRef} args={[undefined, undefined, PEDESTRIAN_COUNT]} frustumCulled={false}>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshStandardMaterial roughness={0.55} />
      </instancedMesh>
    </group>
  );
}

/** Animated miniature city sedans and iconic yellow cabs cruising smoothly along the avenues */
function CityVehicles({ isStudio }: { isStudio: boolean }) {
  const carRef = useRef<THREE.InstancedMesh>(null);
  const glowRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const seeds = useMemo<CarSeed[]>(() => {
    const colors = [
      '#facc15', // yellow cab
      '#facc15',
      '#f8fafc', // white sedan
      '#3b82f6', // cobalt sedan
      '#ef4444', // crimson coupe
      '#94a3b8', // silver SUV
      '#14b8a6', // teal EV
      '#facc15',
    ];
    const ewAvenues = [-64, -38, -14, 14, 38, 64];
    const nsAvenues = [-64, -38, -14, 14, 38]; // keeps clear of Eastern Harbor river (x = 92)
    const list: CarSeed[] = [];

    for (let i = 0; i < CAR_COUNT; i++) {
      const isEW = i % 2 === 0;
      const dir = i % 4 < 2 ? 1 : -1;
      const laneBase = isEW
        ? ewAvenues[i % ewAvenues.length]
        : nsAvenues[i % nsAvenues.length];
      list.push({
        axis: isEW ? 'x' : 'z',
        lane: laneBase + dir * 0.58,
        offset: (i * 19.7) % 160,
        speed: 4.2 + (i % 5) * 1.15,
        dir,
        color: colors[i % colors.length],
      });
    }
    return list;
  }, []);

  useEffect(() => {
    const mesh = carRef.current;
    if (!mesh) return;
    const c = new THREE.Color();
    for (let i = 0; i < seeds.length; i++) {
      c.set(seeds[i].color);
      mesh.setColorAt(i, c);
    }
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [seeds]);

  useFrame((state) => {
    const mesh = carRef.current;
    const glow = glowRef.current;
    if (!mesh || !glow) return;
    const t = state.clock.getElapsedTime();

    for (let i = 0; i < seeds.length; i++) {
      const s = seeds[i];
      // Wrap cleanly from -82 to +60 on E-W (stopping before the river!) and -95 to +95 on N-S
      const span = s.axis === 'x' ? 142 : 190;
      const minBound = s.axis === 'x' ? -82 : -95;
      const raw = (s.offset + t * s.speed) % span;
      const posAlong = s.dir > 0 ? minBound + raw : minBound + span - raw;

      const x = s.axis === 'x' ? posAlong : s.lane;
      const z = s.axis === 'z' ? posAlong : s.lane;
      const rotY = s.axis === 'x' ? (s.dir > 0 ? 0 : Math.PI) : s.dir > 0 ? -Math.PI / 2 : Math.PI / 2;

      dummy.position.set(x, 0.54, z);
      dummy.rotation.set(0, rotY, 0);
      dummy.scale.set(2.3, 0.72, 1.15);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // Subtle glowing headlight dot at front of car
      const hx = x + (s.axis === 'x' ? s.dir * 1.25 : 0);
      const hz = z + (s.axis === 'z' ? s.dir * 1.25 : 0);
      dummy.position.set(hx, 0.45, hz);
      dummy.scale.set(0.32, 0.28, 0.85);
      dummy.updateMatrix();
      glow.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    glow.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={carRef} args={[undefined, undefined, CAR_COUNT]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.32} metalness={0.35} />
      </instancedMesh>
      <instancedMesh ref={glowRef} args={[undefined, undefined, CAR_COUNT]} frustumCulled={false}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#fef9c3"
          emissive="#fef08a"
          emissiveIntensity={isStudio ? 0.35 : 2.1}
        />
      </instancedMesh>
    </group>
  );
}

/** Lush urban park groves and boulevard street trees far below Floor 88 */
function CityTrees({ isStudio }: { isStudio: boolean }) {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const trees = useMemo<TreeSeed[]>(() => {
    const greens = isStudio
      ? ['#2f855a', '#38a169', '#276749', '#48bb78']
      : ['#1f5e42', '#26734d', '#194d35', '#2e7d54'];
    const list: TreeSeed[] = [];

    // 1. NW Central Park groves (avoiding the center pond at [-54, -48])
    for (let i = 0; i < 42; i++) {
      const angle = (i / 42) * Math.PI * 2 + (i % 3) * 0.14;
      const dist = 7.5 + ((i * 7) % 13);
      const tx = -54 + Math.cos(angle) * dist * 0.95;
      const tz = -48 + Math.sin(angle) * dist * 1.25;
      list.push({
        x: tx,
        z: tz,
        scale: 0.85 + (i % 4) * 0.24,
        tone: greens[i % greens.length],
      });
    }

    // 2. South-West Promenade Park trees (-50, 48)
    for (let i = 0; i < 22; i++) {
      const angle = (i / 22) * Math.PI * 2;
      const dist = 4.5 + ((i * 5) % 11);
      list.push({
        x: -50 + Math.cos(angle) * dist,
        z: 48 + Math.sin(angle) * dist * 1.15,
        scale: 0.8 + (i % 3) * 0.28,
        tone: greens[(i + 1) % greens.length],
      });
    }

    // 3. Boulevard trees lining the Waterfront Promenade (x = 62) & key avenues
    for (let z = -72; z <= 72; z += 12) {
      list.push({
        x: 61.5,
        z,
        scale: 0.95,
        tone: greens[Math.abs(z) % greens.length],
      });
    }
    for (let x = -30; x <= 54; x += 14) {
      if (Math.abs(x) < 18) continue;
      list.push({ x, z: -16.8, scale: 0.82, tone: greens[0] });
      list.push({ x, z: 16.8, scale: 0.82, tone: greens[1] });
    }

    return list;
  }, [isStudio]);

  useEffect(() => {
    const trunk = trunkRef.current;
    const crown = crownRef.current;
    if (!trunk || !crown) return;
    const c = new THREE.Color();

    for (let i = 0; i < trees.length; i++) {
      const tr = trees[i];
      dummy.position.set(tr.x, 1.05 * tr.scale, tr.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(0.32 * tr.scale, 2.1 * tr.scale, 0.32 * tr.scale);
      dummy.updateMatrix();
      trunk.setMatrixAt(i, dummy.matrix);

      dummy.position.set(tr.x, 2.7 * tr.scale, tr.z);
      dummy.scale.set(1.55 * tr.scale, 1.75 * tr.scale, 1.55 * tr.scale);
      dummy.updateMatrix();
      crown.setMatrixAt(i, dummy.matrix);

      c.set(tr.tone);
      crown.setColorAt(i, c);
    }
    trunk.instanceMatrix.needsUpdate = true;
    crown.instanceMatrix.needsUpdate = true;
    if (crown.instanceColor) crown.instanceColor.needsUpdate = true;
  }, [trees, dummy]);

  return (
    <group>
      <instancedMesh ref={trunkRef} args={[undefined, undefined, trees.length]}>
        <cylinderGeometry args={[0.45, 0.6, 1, 7]} />
        <meshStandardMaterial color="#5c3a21" roughness={0.9} />
      </instancedMesh>
      <instancedMesh ref={crownRef} args={[undefined, undefined, trees.length]}>
        <dodecahedronGeometry args={[1, 1]} />
        <meshStandardMaterial roughness={0.78} />
      </instancedMesh>
    </group>
  );
}

/** Calmly gliding illuminated ferries / riverboats cruising beneath the suspension bridge */
function HarborRiverBoats({ isStudio }: { isStudio: boolean }) {
  const boatARef = useRef<THREE.Group>(null);
  const boatBRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (boatARef.current) {
      const z = -95 + ((t * 3.4) % 190);
      boatARef.current.position.set(83, 0.35, z);
    }
    if (boatBRef.current) {
      const z = 95 - ((t * 2.6 + 65) % 190);
      boatBRef.current.position.set(101, 0.35, z);
    }
  });

  return (
    <group>
      {/* Northbound Harbor Ferry */}
      <group ref={boatARef}>
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[2.6, 0.7, 7.6]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.95, -0.4]}>
          <boxGeometry args={[2.0, 0.65, 4.2]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fbbf24"
            emissiveIntensity={isStudio ? 0.25 : 1.5}
          />
        </mesh>
        {/* Translucent white water wake trailing behind */}
        <mesh position={[0, -0.18, -5.8]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.2, 5.2]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.32} />
        </mesh>
      </group>

      {/* Southbound Evening Cruise Boat */}
      <group ref={boatBRef} rotation={[0, Math.PI, 0]}>
        <mesh position={[0, 0.32, 0]}>
          <boxGeometry args={[2.2, 0.64, 6.4]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.85, -0.2]}>
          <boxGeometry args={[1.65, 0.55, 3.4]} />
          <meshStandardMaterial
            color="#bae6fd"
            emissive="#38bdf8"
            emissiveIntensity={isStudio ? 0.25 : 1.4}
          />
        </mesh>
        <mesh position={[0, -0.18, -5.0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[1.9, 4.4]} />
          <meshBasicMaterial color="#e0f2fe" transparent opacity={0.28} />
        </mesh>
      </group>
    </group>
  );
}

/** Realistic Living Ground Metropolis 88 stories below Floor 88 */
export function LivingGroundCity({ isStudio }: { isStudio: boolean }) {
  const groundY = -36;
  const ewAvenues = [-90, -64, -38, -14, 14, 38, 64, 90];
  const nsAvenues = [-90, -64, -38, -14, 14, 38];

  // Warm avenue & park lamppost positions
  const lampPositions = useMemo(() => {
    const pts: [number, number][] = [];
    for (let z = -68; z <= 68; z += 17) {
      pts.push([63.5, z]); // Waterfront boardwalk lamps
      pts.push([-39.8, z]);
      pts.push([39.8, z]);
    }
    for (let x = -66; x <= -42; x += 12) {
      pts.push([x, -48]);
      pts.push([x, 48]);
    }
    return pts;
  }, []);

  return (
    <group position={[0, groundY, 0]}>
      {/* Base Metropolitan Ground Terrain */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[320, 320]} />
        <meshStandardMaterial
          color={isStudio ? '#98a6b8' : '#1b2842'}
          roughness={0.92}
          metalness={0.06}
        />
      </mesh>

      {/* Scenic Harbor / River running along the East horizon */}
      <mesh position={[92, 0.08, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[52, 320]} />
        <meshStandardMaterial
          color={isStudio ? '#60a5fa' : '#1d4d82'}
          emissive={isStudio ? '#3b82f6' : '#38bdf8'}
          emissiveIntensity={isStudio ? 0.14 : 0.45}
          roughness={0.16}
          metalness={0.48}
        />
      </mesh>

      {/* Warm Stone Waterfront Promenade Boardwalk along the river edge */}
      <mesh position={[63.8, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[5.4, 260]} />
        <meshStandardMaterial color={isStudio ? '#d6cfc2' : '#334155'} roughness={0.82} />
      </mesh>

      {/* Architectural Suspension Bridge spanning the Eastern Harbor River */}
      <group position={[92, 1.8, -22]}>
        <mesh>
          <boxGeometry args={[62, 0.85, 4.4]} />
          <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#334155'} roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.52, 1.9]}>
          <boxGeometry args={[60, 0.18, 0.18]} />
          <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={isStudio ? 0.25 : 1.7} />
        </mesh>
        <mesh position={[0, 0.52, -1.9]}>
          <boxGeometry args={[60, 0.18, 0.18]} />
          <meshStandardMaterial color="#fef08a" emissive="#fbbf24" emissiveIntensity={isStudio ? 0.25 : 1.7} />
        </mesh>
        {[-16, 16].map((px) => (
          <group key={px} position={[px, 7.2, 0]}>
            <mesh position={[0, 0, 2.0]}>
              <boxGeometry args={[1.1, 16.5, 1.1]} />
              <meshStandardMaterial color={isStudio ? '#94a3b8' : '#475569'} metalness={0.45} />
            </mesh>
            <mesh position={[0, 0, -2.0]}>
              <boxGeometry args={[1.1, 16.5, 1.1]} />
              <meshStandardMaterial color={isStudio ? '#94a3b8' : '#475569'} metalness={0.45} />
            </mesh>
            <mesh position={[0, 6.2, 0]}>
              <boxGeometry args={[1.0, 1.2, 4.6]} />
              <meshStandardMaterial color={isStudio ? '#94a3b8' : '#475569'} metalness={0.45} />
            </mesh>
            <mesh position={[0, 8.6, 0]}>
              <sphereGeometry args={[0.35, 8, 8]} />
              <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={isStudio ? 0.5 : 2.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Lush Central Urban Park (North-West) with Stone Walking Paths & Tranquil Pond/Fountain */}
      <group position={[-54, 0, -48]}>
        <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[40, 50]} />
          <meshStandardMaterial color={isStudio ? '#52b778' : '#1e5e3a'} roughness={0.92} />
        </mesh>
        {/* Cross-park warm sandstone walkways */}
        <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[38, 2.6]} />
          <meshStandardMaterial color={isStudio ? '#dfd5c3' : '#3d4c61'} roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 48]} />
          <meshStandardMaterial color={isStudio ? '#dfd5c3' : '#3d4c61'} roughness={0.85} />
        </mesh>
        {/* Tranquil Circular Park Reflecting Pond & Lit Central Fountain */}
        <mesh position={[0, 0.18, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[6.4, 28]} />
          <meshStandardMaterial
            color={isStudio ? '#38bdf8' : '#1e5b8c'}
            emissive="#38bdf8"
            emissiveIntensity={isStudio ? 0.18 : 0.6}
            roughness={0.14}
            metalness={0.4}
          />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[1.2, 1.5, 0.5, 16]} />
          <meshStandardMaterial color={isStudio ? '#e2e8f0' : '#475569'} roughness={0.5} />
        </mesh>
        <mesh position={[0, 1.3, 0]}>
          <cylinderGeometry args={[0.18, 0.65, 1.6, 12]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive="#bae6fd"
            emissiveIntensity={isStudio ? 0.3 : 1.1}
            transparent
            opacity={0.75}
          />
        </mesh>
      </group>

      {/* Second Serene South-West Botanical Garden Square */}
      <group position={[-50, 0, 48]}>
        <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[32, 34]} />
          <meshStandardMaterial color={isStudio ? '#4eb072' : '#1c5636'} roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.15, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[5.5, 7.6, 28]} />
          <meshStandardMaterial color={isStudio ? '#e3d8c6' : '#3c4a5e'} roughness={0.85} />
        </mesh>
      </group>

      {/* City Street & Avenue Grid */}
      {ewAvenues.map((pos, i) => (
        <mesh key={`ew-${i}`} position={[-12, 0.14, pos]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[152, 2.6]} />
          <meshStandardMaterial
            color={isStudio ? '#cbd5e1' : '#2d3b52'}
            emissive={isStudio ? '#e2e8f0' : '#fbbf24'}
            emissiveIntensity={isStudio ? 0.05 : 0.42}
          />
        </mesh>
      ))}
      {nsAvenues.map((pos, i) => (
        <mesh key={`ns-${i}`} position={[pos, 0.14, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.6, 260]} />
          <meshStandardMaterial
            color={isStudio ? '#cbd5e1' : '#2d3b52'}
            emissive={isStudio ? '#e2e8f0' : '#38bdf8'}
            emissiveIntensity={isStudio ? 0.05 : 0.36}
          />
        </mesh>
      ))}

      {/* Warm Glowing Boulevard & Waterfront Lampposts */}
      {lampPositions.map(([lx, lz], idx) => (
        <group key={`lamp-${idx}`} position={[lx, 0, lz]}>
          <mesh position={[0, 1.3, 0]}>
            <cylinderGeometry args={[0.09, 0.12, 2.6, 6]} />
            <meshStandardMaterial color="#334155" metalness={0.6} />
          </mesh>
          <mesh position={[0, 2.7, 0]}>
            <sphereGeometry args={[0.32, 8, 8]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fbbf24"
              emissiveIntensity={isStudio ? 0.2 : 2.0}
            />
          </mesh>
        </group>
      ))}

      {/* Sculpted Park Groves & Street Trees */}
      <CityTrees isStudio={isStudio} />

      {/* Living Animated City Pedestrians */}
      <CityPedestrians isStudio={isStudio} />

      {/* Living Animated Miniature Sedans & Yellow Cabs */}
      <CityVehicles isStudio={isStudio} />

      {/* Gliding Illuminated Harbor Ferries */}
      <HarborRiverBoats isStudio={isStudio} />
    </group>
  );
}
