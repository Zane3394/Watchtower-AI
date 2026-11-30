import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  makeDomainFourWallTexture,
  makeFloor91PlaqueTexture,
  makeMoonAshFloorTexture,
  makeStarlightSlateTexture,
  makeWovenRugTexture,
} from '../../engine/proceduralTextures';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';
import { NordicFjordWorld } from './NordicFjordWorld';
import { NordicVillageAndBoats } from './NordicVillageAndBoats';

/**
 * BREATHTAKING OVERHEAD CELESTIAL STAR CANOPY, CONSTELLATIONS & SHOOTING STARS
 * Visible right through Floor 91's curved open-glass cathedral dome ceiling!
 */
function StarlightDomeCanopy({ isStudio }: { isStudio: boolean }) {
  const starFieldRef = useRef<THREE.Points>(null);
  const brightStarsRef = useRef<THREE.Points>(null);
  const meteor1Ref = useRef<THREE.Mesh>(null);
  const meteor2Ref = useRef<THREE.Mesh>(null);
  const nebulaRef = useRef<THREE.Mesh>(null);

  // 2,200 sparkling multi-hue celestial stars arranged across the overhead sky dome
  const { starGeo, brightGeo, constellationGeo } = useMemo(() => {
    const count = 2000;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#fef3c7'), // warm champagne gold star
      new THREE.Color('#bae6fd'), // crisp arctic blue star
      new THREE.Color('#e0e7ff'), // pale starlight indigo
      new THREE.Color('#fde68a'), // bright gold star
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic golden-ratio sphere distribution in upper sky dome (y > 14m)
      const u = ((i * 0.61803398875) % 1);
      const v = ((i * 0.38196601125 + 0.17) % 1);
      const theta = u * Math.PI * 2;
      const phi = Math.acos(0.18 + v * 0.82); // keeps stars cleanly above the horizon & overhead!
      const r = 56 + (i % 7) * 5.2;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = 10 + r * Math.cos(phi);
      pos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    sGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));

    // 180 larger bright hero stars for unmistakable sparkle right through the glass roof
    const bCount = 180;
    const bPos = new Float32Array(bCount * 3);
    const bCol = new Float32Array(bCount * 3);
    for (let i = 0; i < bCount; i++) {
      const u = ((i * 0.7548776662) % 1);
      const v = ((i * 0.5698402909) % 1);
      const theta = u * Math.PI * 2;
      const phi = Math.acos(0.32 + v * 0.68);
      const r = 46 + (i % 5) * 4;
      bPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      bPos[i * 3 + 1] = 11 + r * Math.cos(phi);
      bPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

      const c = palette[(i * 2) % palette.length];
      bCol[i * 3] = c.r;
      bCol[i * 3 + 1] = c.g;
      bCol[i * 3 + 2] = c.b;
    }
    const brGeo = new THREE.BufferGeometry();
    brGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
    brGeo.setAttribute('color', new THREE.BufferAttribute(bCol, 3));

    // Glowing Nordic Constellation Lines traced directly overhead (Cassiopeia W, Big Dipper, Lyra Diamond)
    const chains: Array<Array<[number, number, number]>> = [
      // Cassiopeia "W" overhead North
      [
        [-18, 38, -22],
        [-11, 41, -16],
        [-3, 39, -19],
        [5, 42, -14],
        [13, 38, -18],
      ],
      // Big Dipper / Ursa Major overhead West-Center
      [
        [-26, 35, 6],
        [-19, 39, 3],
        [-12, 42, -1],
        [-5, 43, -5],
        [-2, 40, -11],
        [6, 41, -10],
        [4, 44, -4],
        [-5, 43, -5],
      ],
      // Nordic Swan / Cygnus Cross overhead East
      [
        [18, 37, -6],
        [21, 41, 2],
        [24, 39, 10],
      ],
      [
        [14, 41, 4],
        [21, 41, 2],
        [28, 38, 0],
      ],
    ];

    const segVerts: number[] = [];
    for (const chain of chains) {
      for (let i = 0; i < chain.length - 1; i++) {
        segVerts.push(...chain[i], ...chain[i + 1]);
      }
    }
    const cGeo = new THREE.BufferGeometry();
    cGeo.setAttribute('position', new THREE.Float32BufferAttribute(segVerts, 3));

    return { starGeo: sGeo, brightGeo: brGeo, constellationGeo: cGeo };
  }, []);

  useEffect(() => {
    return () => {
      starGeo.dispose();
      brightGeo.dispose();
      constellationGeo.dispose();
    };
  }, [starGeo, brightGeo, constellationGeo]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (starFieldRef.current) {
      starFieldRef.current.rotation.y += delta * 0.008;
    }
    if (brightStarsRef.current) {
      brightStarsRef.current.rotation.y += delta * 0.008;
      const mat = brightStarsRef.current.material as THREE.PointsMaterial;
      mat.opacity = (isStudio ? 0.58 : 0.96) + Math.sin(t * 2.2) * 0.08;
    }
    if (nebulaRef.current) {
      nebulaRef.current.rotation.z = t * 0.015;
    }

    // Periodic Graceful Shooting Star #1 (every 7 seconds across North-West dome)
    if (meteor1Ref.current) {
      const cycle = t % 7.5;
      if (cycle < 1.35) {
        const u = cycle / 1.35;
        meteor1Ref.current.visible = true;
        meteor1Ref.current.position.set(-28 + u * 54, 42 - u * 11, -24 + u * 18);
        const mat = meteor1Ref.current.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.sin(u * Math.PI) * (isStudio ? 0.55 : 0.95);
      } else {
        meteor1Ref.current.visible = false;
      }
    }

    // Periodic Graceful Shooting Star #2 (every 11 seconds across East-North dome)
    if (meteor2Ref.current) {
      const cycle = (t + 4.1) % 11.2;
      if (cycle < 1.25) {
        const u = cycle / 1.25;
        meteor2Ref.current.visible = true;
        meteor2Ref.current.position.set(26 - u * 48, 44 - u * 12, -16 - u * 14);
        const mat = meteor2Ref.current.material as THREE.MeshBasicMaterial;
        mat.opacity = Math.sin(u * Math.PI) * (isStudio ? 0.5 : 0.92);
      } else {
        meteor2Ref.current.visible = false;
      }
    }
  });

  return (
    <group>
      {/* Subtle Celestial Twilight Dome Backdrop high overhead so stars glow magically even in Day Mode! */}
      <mesh position={[0, 12, 0]}>
        <sphereGeometry args={[108, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.44]} />
        <meshBasicMaterial
          color={isStudio ? '#162447' : '#050b1f'}
          side={THREE.BackSide}
          transparent
          opacity={isStudio ? 0.42 : 0.82}
          depthWrite={false}
        />
      </mesh>

      {/* Soft Glowing Milky Way Starlight Veil curving right across the glass roof */}
      <mesh ref={nebulaRef} position={[0, 48, -6]} rotation={[Math.PI / 2, 0, 0.4]}>
        <planeGeometry args={[120, 26]} />
        <meshBasicMaterial
          color={isStudio ? '#818cf8' : '#6366f1'}
          transparent
          opacity={isStudio ? 0.1 : 0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* 2,000 Twinkling Starlight Points */}
      <points ref={starFieldRef} geometry={starGeo}>
        <pointsMaterial
          size={isStudio ? 0.52 : 0.72}
          vertexColors
          transparent
          opacity={isStudio ? 0.65 : 0.95}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* 180 Large Hero Stars */}
      <points ref={brightStarsRef} geometry={brightGeo}>
        <pointsMaterial
          size={isStudio ? 0.95 : 1.35}
          vertexColors
          transparent
          opacity={isStudio ? 0.6 : 0.98}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Gossamer Champagne-Gold Constellation Star-Lines */}
      <lineSegments geometry={constellationGeo}>
        <lineBasicMaterial
          color="#fde68a"
          transparent
          opacity={isStudio ? 0.28 : 0.46}
          depthWrite={false}
        />
      </lineSegments>

      {/* Live Animated Shooting Stars (Meteors) */}
      <mesh ref={meteor1Ref} rotation={[0.18, -0.32, -0.22]} visible={false}>
        <boxGeometry args={[4.6, 0.08, 0.08]} />
        <meshBasicMaterial
          color="#fef3c7"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
      <mesh ref={meteor2Ref} rotation={[-0.2, 0.28, 0.24]} visible={false}>
        <boxGeometry args={[4.2, 0.075, 0.075]} />
        <meshBasicMaterial
          color="#bae6fd"
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/**
 * SOARING OPEN-GLASS CATHEDRAL DOME CEILING
 * Slender arched pearl-titanium & champagne-gold ribs curving up to a luminous Starlight Oculus
 * with 100% transparent overhead glass so you can gaze straight up at the stars & Northern Lights!
 */
function OpenGlassStarDome({ isStudio }: { isStudio: boolean }) {
  const ribColor = isStudio ? '#cbd5e1' : '#334155';
  const goldColor = '#e2c07d';

  // 7 sweeping transverse cathedral arches spanning East-West across the 34m penthouse
  const archZPositions = [-11.4, -7.2, -3.0, 1.2, 5.4, 9.6, 13.4];

  return (
    <group position={[0, 5.56, 0]}>
      {/* Perimeter Structural Crown Ring Beam (y = 5.56) */}
      <mesh position={[0, 0, -11.52]}>
        <boxGeometry args={[34.4, 0.24, 0.28]} />
        <meshStandardMaterial color={ribColor} metalness={0.76} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0, 13.52]}>
        <boxGeometry args={[34.4, 0.24, 0.28]} />
        <meshStandardMaterial color={ribColor} metalness={0.76} roughness={0.22} />
      </mesh>
      <mesh position={[-17.12, 0, 1.0]}>
        <boxGeometry args={[0.28, 0.24, 25.3]} />
        <meshStandardMaterial color={ribColor} metalness={0.76} roughness={0.22} />
      </mesh>
      <mesh position={[17.12, 0, 1.0]}>
        <boxGeometry args={[0.28, 0.24, 25.3]} />
        <meshStandardMaterial color={ribColor} metalness={0.76} roughness={0.22} />
      </mesh>

      {/* Curved Vaulted Open-Glass Barrel Canopy (ultra-clear low-iron glass!) */}
      <mesh position={[0, 0.1, 1.0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.0, 1.0, 0.26]}>
        <cylinderGeometry args={[17.15, 17.15, 25.1, 32, 1, true, -Math.PI / 2, Math.PI]} />
        <meshPhysicalMaterial
          color={isStudio ? '#e0f2fe' : '#a5b4fc'}
          transparent
          opacity={0.075}
          roughness={0.05}
          metalness={0.05}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* Slender Sweeping Transverse Cathedral Arch Ribs (Champagne-Gold & Titanium!) */}
      {archZPositions.map((az, idx) => (
        <group key={`arch-${idx}`} position={[0, 0.08, az]} scale={[1.0, 0.26, 1.0]}>
          <mesh>
            <torusGeometry args={[17.15, 0.14, 10, 48, Math.PI]} />
            <meshStandardMaterial color={ribColor} metalness={0.8} roughness={0.22} />
          </mesh>
          <mesh position={[0, -0.18, 0]}>
            <torusGeometry args={[17.0, 0.05, 8, 48, Math.PI]} />
            <meshStandardMaterial
              color={goldColor}
              emissive="#fde68a"
              emissiveIntensity={isStudio ? 0.2 : 0.55}
              metalness={0.86}
              roughness={0.18}
            />
          </mesh>
        </group>
      ))}

      {/* Longitudinal Spine Purlins tracing the glass vault crown */}
      {[-9.8, 0, 9.8].map((px, i) => {
        const yArc = Math.sqrt(Math.max(0, 17.15 * 17.15 - px * px)) * 0.26;
        return (
          <mesh key={`purlin-${i}`} position={[px, yArc + 0.05, 1.0]}>
            <boxGeometry args={[0.14, 0.14, 25.0]} />
            <meshStandardMaterial color={goldColor} metalness={0.85} roughness={0.2} />
          </mesh>
        );
      })}

      {/* Floating Starlight Oculus Champagne-Gold Chandelier Ring right over the Central Observatory Deck */}
      <group position={[0, 2.25, -3.6]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[2.8, 0.05, 16, 64]} />
          <meshStandardMaterial
            color="#fef3c7"
            emissive="#fde68a"
            emissiveIntensity={isStudio ? 0.75 : 1.65}
            metalness={0.75}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.6, 0.032, 12, 48]} />
          <meshStandardMaterial
            color="#c7d2fe"
            emissive="#818cf8"
            emissiveIntensity={isStudio ? 0.5 : 1.35}
          />
        </mesh>
        {/* Ultra-fine suspension wires up to the glass vault crown */}
        {[-2.6, 2.6].map((wx) => (
          <mesh key={wx} position={[wx, 1.15, 0]}>
            <cylinderGeometry args={[0.012, 0.012, 2.3, 8]} />
            <meshStandardMaterial color={goldColor} metalness={0.9} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** Polished Brass Stargazer Telescope on a Walnut Tripod angled up through the Open Glass Dome! */
function BrassObservatoryTelescope({ position }: { position: [number, number, number] }) {
  return (
    <group position={position} rotation={[0, 0.55, 0]}>
      {/* 3 Tripod Legs */}
      {[0, 2.094, 4.188].map((ang, i) => (
        <mesh
          key={i}
          position={[Math.cos(ang) * 0.24, 0.62, Math.sin(ang) * 0.24]}
          rotation={[Math.sin(ang) * 0.28, 0, -Math.cos(ang) * 0.28]}
          castShadow
        >
          <cylinderGeometry args={[0.02, 0.025, 1.32, 10]} />
          <meshStandardMaterial color="#4a3121" roughness={0.45} />
        </mesh>
      ))}
      {/* Brass Equatorial Mount */}
      <mesh position={[0, 1.28, 0]}>
        <sphereGeometry args={[0.085, 14, 14]} />
        <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.18} />
      </mesh>
      {/* Long Brass Optical Tube Aimed Straight Up at the Stars & Constellations! */}
      <group position={[0, 1.44, 0]} rotation={[-0.78, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.075, 0.055, 1.35, 20]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.9} roughness={0.16} />
        </mesh>
        {/* Dew Shield & Glowing Starlight Lens */}
        <mesh position={[0, 0.72, 0]}>
          <cylinderGeometry args={[0.09, 0.08, 0.22, 20]} />
          <meshStandardMaterial color="#b45309" metalness={0.86} roughness={0.2} />
        </mesh>
        <mesh position={[0, 0.83, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.078, 18]} />
          <meshStandardMaterial color="#bae6fd" emissive="#818cf8" emissiveIntensity={1.1} />
        </mesh>
      </group>
    </group>
  );
}

/** Celestial Mirror Reflecting Pool with Floating Warm Starlight Orbs (below Barn Owl window!) */
function CelestialMirrorPool({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  const orbsRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (orbsRef.current) {
      orbsRef.current.children.forEach((child, idx) => {
        child.position.y = 0.42 + Math.sin(t * 1.4 + idx * 1.7) * 0.025;
      });
    }
  });

  return (
    <group position={position}>
      <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.75, 0.4, 1.75]} />
        <meshStandardMaterial color={isStudio ? '#1e293b' : '#0f172a'} roughness={0.34} />
      </mesh>
      <mesh position={[0, 0.41, 0]}>
        <boxGeometry args={[2.56, 0.03, 1.56]} />
        <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.2} />
      </mesh>
      {/* Deep Indigo Celestial Mirror Water */}
      <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.38, 1.38]} />
        <meshStandardMaterial
          color="#1e1b4b"
          emissive="#4f46e5"
          emissiveIntensity={isStudio ? 0.25 : 0.68}
          roughness={0.05}
          metalness={0.62}
        />
      </mesh>
      {/* Floating Warm Starlight Glass Lantern Orbs */}
      <group ref={orbsRef}>
        {[
          [-0.72, 0.42, 0.22],
          [0.05, 0.42, -0.25],
          [0.74, 0.42, 0.18],
        ].map(([ox, oy, oz], idx) => (
          <mesh key={idx} position={[ox, oy, oz]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial
              color="#fef3c7"
              emissive="#fde68a"
              emissiveIntensity={isStudio ? 0.9 : 1.75}
            />
          </mesh>
        ))}
      </group>
      <pointLight position={[0, 0.78, 0]} color="#c7d2fe" intensity={isStudio ? 0.45 : 1.45} distance={6.0} decay={2} />
    </group>
  );
}

/** Sculpted White-Pearl & Starlight Olive Corner Planter (Floor 91 Summit Botanical) */
function StarlightPlanter({ position, isStudio }: { position: [number, number, number]; isStudio: boolean }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.42, 0.32, 0.72, 20]} />
        <meshStandardMaterial color={isStudio ? '#f8fafc' : '#1e293b'} roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.72, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.405, 0.032, 10, 24]} />
        <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.67, 0]}>
        <cylinderGeometry args={[0.37, 0.37, 0.05, 18]} />
        <meshStandardMaterial color="#1e293b" roughness={0.92} />
      </mesh>
      <mesh position={[0, 1.38, 0]} rotation={[0.05, 0, -0.06]} castShadow>
        <cylinderGeometry args={[0.042, 0.065, 1.42, 10]} />
        <meshStandardMaterial color="#cbd5e1" roughness={0.72} />
      </mesh>
      {[
        { pos: [0, 2.22, 0] as [number, number, number], r: 0.45, c: isStudio ? '#5c7c70' : '#35544d' },
        { pos: [0.34, 2.0, 0.18] as [number, number, number], r: 0.33, c: isStudio ? '#6f9184' : '#41665d' },
        { pos: [-0.32, 2.08, -0.18] as [number, number, number], r: 0.35, c: isStudio ? '#4b695e' : '#29453f' },
        { pos: [0.14, 2.48, -0.15] as [number, number, number], r: 0.28, c: isStudio ? '#82a396' : '#4e786e' },
      ].map((leaf, idx) => (
        <mesh key={idx} position={leaf.pos} scale={[1.1, 0.8, 1.05]} castShadow>
          <icosahedronGeometry args={[leaf.r, 1]} />
          <meshStandardMaterial color={leaf.c} roughness={0.74} />
        </mesh>
      ))}
    </group>
  );
}

/** Live Real-Time 3D Domain IV Telemetry Wall Display in Floor 91 North-West Gallery */
function LiveDomainFourTelemetryWall({
  position,
  rotationY = 0,
  isStudio,
}: {
  position: [number, number, number];
  rotationY?: number;
  isStudio: boolean;
}) {
  const solvedCount = useWatchtowerStore((s) => Object.keys(s.solvedChapters).length);
  const postMarket = useWatchtowerStore((s) => s.postMarketActive);
  const incident = useWatchtowerStore((s) => s.incidentReady);
  const audit = useWatchtowerStore((s) => s.auditCertified);
  const changeCtrl = useWatchtowerStore((s) => s.changeControlled);
  const decommission = useWatchtowerStore((s) => s.decommissionLocked);
  const difficultyMode = useWatchtowerStore((s) => s.difficultyMode);

  const wallTex = useMemo(
    () =>
      makeDomainFourWallTexture({
        solvedCount,
        postMarket,
        incident,
        audit,
        changeCtrl,
        decommission,
        mode: difficultyMode,
      }),
    [solvedCount, postMarket, incident, audit, changeCtrl, decommission, difficultyMode]
  );

  useEffect(() => () => wallTex.dispose(), [wallTex]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[0, 0.06, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.9, 0.12, 0.62]} />
        <meshStandardMaterial color={isStudio ? '#1e293b' : '#0f172a'} metalness={0.55} roughness={0.28} />
      </mesh>
      {[-1.15, 1.15].map((sx) => (
        <mesh key={sx} position={[sx, 1.55, 0]} castShadow>
          <cylinderGeometry args={[0.045, 0.05, 3.0, 12]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.18} />
        </mesh>
      ))}
      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[2.76, 1.62, 0.09]} />
        <meshStandardMaterial color="#0b1126" metalness={0.65} roughness={0.26} />
      </mesh>
      <mesh position={[0, 1.9, 0.052]}>
        <planeGeometry args={[2.62, 1.48]} />
        <meshStandardMaterial map={wallTex} emissiveMap={wallTex} emissive="#ffffff" emissiveIntensity={0.48} />
      </mesh>
    </group>
  );
}

/** Recessed Midnight-Slate & Champagne-Gold Stairwell Botanical Trough */
function StarlightPlanterTrough({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.27, 0.99]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.54, 0.07]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.27, -0.99]} castShadow receiveShadow>
        <boxGeometry args={[0.7, 0.54, 0.07]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      <mesh position={[-0.315, 0.27, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.07, 0.54, 1.92]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      <mesh position={[0.315, 0.27, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.07, 0.54, 1.92]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.06, 0]}>
        <boxGeometry args={[0.72, 0.08, 2.08]} />
        <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[0.56, 0.08, 1.9]} />
        <meshStandardMaterial color="#0f172a" roughness={0.94} />
      </mesh>
      {[-0.65, -0.22, 0.22, 0.65].map((gz, i) => (
        <group key={i} position={[0, 0.46, gz]}>
          {[
            { dx: -0.09, dz: -0.06, h: 0.64, rotZ: 0.14, rotY: 0.3, col: '#4b695e' },
            { dx: 0.02, dz: 0.04, h: 0.78, rotZ: -0.06, rotY: 1.1, col: '#6f9184' },
            { dx: 0.1, dz: -0.05, h: 0.58, rotZ: -0.15, rotY: 2.2, col: '#35544d' },
          ].map((blade, bIdx) => (
            <mesh
              key={bIdx}
              position={[blade.dx, blade.h / 2, blade.dz]}
              rotation={[0.04, blade.rotY, blade.rotZ]}
              castShadow
            >
              <boxGeometry args={[0.055, blade.h, 0.012]} />
              <meshStandardMaterial color={blade.col} roughness={0.52} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

/**
 * FLOOR 91 — DOMAIN IV: THE STARLIGHT GLASS OBSERVATORY PENTHOUSE (GRAND FINALE FLOOR!)
 * Soaring Open-Glass Arched Cathedral Dome Ceiling open to 2,200 sparkling stars, constellations,
 * shooting stars, Milky Way shimmer, and the Northern Lights — cantilevered 3 stories over the Nordic Fjord!
 */
export function Floor91StarlightPenthouse() {
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const isStudio = atmosphere === 'studio';
  const isNight = !isStudio;

  const moonAshTex = useMemo(() => makeMoonAshFloorTexture(isNight), [isNight]);
  const starSlateTex = useMemo(() => makeStarlightSlateTexture(isNight), [isNight]);
  const starlightRugTex = useMemo(() => makeWovenRugTexture(isNight, 'starlight'), [isNight]);
  const oatmealRugTex = useMemo(() => makeWovenRugTexture(isNight, 'oatmeal'), [isNight]);
  const plaqueTex = useMemo(() => makeFloor91PlaqueTexture(), []);

  useEffect(() => {
    return () => {
      moonAshTex.dispose();
      starSlateTex.dispose();
      starlightRugTex.dispose();
      oatmealRugTex.dispose();
      plaqueTex.dispose();
    };
  }, [moonAshTex, starSlateTex, starlightRugTex, oatmealRugTex, plaqueTex]);

  const floorY = -1.66;
  const mullionColor = isStudio ? '#cbd5e1' : '#334155';

  return (
    <group>
      {/* ===================================================================== */}
      {/* 1. SAME 360° NORDIC FJORD SKYLINE — SUMMIT VIEW 3 STORIES HIGHER!     */}
      {/* ===================================================================== */}
      <group position={[0, -15.6, 0]}>
        <NordicFjordWorld />
        <NordicVillageAndBoats />
      </group>

      {/* ===================================================================== */}
      {/* 2. BREATHTAKING CELESTIAL STAR CANOPY, CONSTELLATIONS & METEORS!      */}
      {/* ===================================================================== */}
      <StarlightDomeCanopy isStudio={isStudio} />

      {/* ===================================================================== */}
      {/* 3. OPEN-GLASS CATHEDRAL DOME CEILING (Walk Mode & Visible Arches!)    */}
      {/* ===================================================================== */}
      {cameraMode === 'walk' && <OpenGlassStarDome isStudio={isStudio} />}

      {/* ===================================================================== */}
      {/* 4. FLOOR 91 MOON-ASH & MIDNIGHT-INDIGO STARLIGHT OBSERVATORY DECK     */}
      {/* ===================================================================== */}
      <mesh position={[0, floorY - 0.14, 1.0]} receiveShadow>
        <boxGeometry args={[34.4, 0.28, 25.4]} />
        <meshStandardMaterial map={moonAshTex} roughness={0.42} metalness={0.06} />
      </mesh>

      {/* Central Midnight-Indigo Starlight Slate Deck with Concentric Astrolabe Gold Rings */}
      <mesh position={[0, floorY + 0.015, -3.6]} receiveShadow>
        <boxGeometry args={[11.2, 0.03, 7.8]} />
        <meshStandardMaterial map={starSlateTex} roughness={0.28} metalness={0.2} />
      </mesh>
      {[2.7, 3.65].map((rad, i) => (
        <mesh key={`astro-${i}`} position={[0, floorY + 0.034, -3.6]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[rad, rad + 0.065, 64]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.18} />
        </mesh>
      ))}

      {/* Subtle Champagne-Gold Concourse Meridian Inlay */}
      <mesh position={[0, floorY + 0.02, 4.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.07, 8.2]} />
        <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.2} />
      </mesh>

      {/* 360° Panoramic Floor-to-Ceiling Crystal Glass Curtain Walls */}
      {[
        { pos: [0, 1.95, -11.55] as [number, number, number], size: [34.2, 7.22, 0.08] as [number, number, number] },
        { pos: [-17.15, 1.95, 1.0] as [number, number, number], size: [0.08, 7.22, 25.1] as [number, number, number] },
        { pos: [17.15, 1.95, 1.0] as [number, number, number], size: [0.08, 7.22, 25.1] as [number, number, number] },
        { pos: [0, 1.95, 13.55] as [number, number, number], size: [34.2, 7.22, 0.08] as [number, number, number] },
      ].map((w, i) => (
        <mesh key={`wall-${i}`} position={w.pos}>
          <boxGeometry args={w.size} />
          <meshPhysicalMaterial
            color={isStudio ? '#e0e7ff' : '#818cf8'}
            transparent
            opacity={isStudio ? 0.055 : 0.08}
            roughness={0.05}
            metalness={0.06}
          />
        </mesh>
      ))}

      {/* Slender Pearl-Titanium Structural Mullions */}
      {[-17.1, -11.4, -5.7, 0, 5.7, 11.4, 17.1].map((mx) => (
        <group key={`mull-${mx}`}>
          <mesh position={[mx, 1.95, -11.52]}>
            <boxGeometry args={[0.14, 7.25, 0.22]} />
            <meshStandardMaterial color={mullionColor} metalness={0.76} roughness={0.22} />
          </mesh>
          <mesh position={[mx, 1.95, 13.52]}>
            <boxGeometry args={[0.14, 7.25, 0.22]} />
            <meshStandardMaterial color={mullionColor} metalness={0.76} roughness={0.22} />
          </mesh>
        </group>
      ))}
      {[-6.5, -1.5, 3.5, 8.5].map((mz) => (
        <group key={`smull-${mz}`}>
          <mesh position={[-17.12, 1.95, mz]}>
            <boxGeometry args={[0.22, 7.25, 0.14]} />
            <meshStandardMaterial color={mullionColor} metalness={0.76} roughness={0.22} />
          </mesh>
          <mesh position={[17.12, 1.95, mz]}>
            <boxGeometry args={[0.22, 7.25, 0.14]} />
            <meshStandardMaterial color={mullionColor} metalness={0.76} roughness={0.22} />
          </mesh>
        </group>
      ))}

      {/* ===================================================================== */}
      {/* 5. MIDNIGHT-INDIGO & CHAMPAGNE RECEPTION WALL + FLOOR 91 PLAQUE       */}
      {/* ===================================================================== */}
      <group position={[-4.8, floorY, 10.4]}>
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.08, 0.85]} />
          <meshStandardMaterial color={isStudio ? '#1e293b' : '#0f172a'} roughness={0.32} />
        </mesh>
        <mesh position={[0, 1.09, 0]} castShadow>
          <boxGeometry args={[3.52, 0.06, 0.94]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.18} />
        </mesh>
        <group position={[0, 1.8, 0.62]}>
          <mesh castShadow>
            <boxGeometry args={[3.7, 3.6, 0.14]} />
            <meshStandardMaterial color="#0f172e" roughness={0.48} />
          </mesh>
          {/* Fluted Champagne-Gold Accent Ribs */}
          {Array.from({ length: 15 }).map((_, i) => (
            <mesh key={i} position={[-1.54 + i * 0.22, 0, -0.09]}>
              <cylinderGeometry args={[0.025, 0.025, 3.45, 8]} />
              <meshStandardMaterial color="#e2c07d" metalness={0.84} roughness={0.22} />
            </mesh>
          ))}
          <mesh position={[0, 0.65, -0.14]}>
            <boxGeometry args={[2.45, 0.64, 0.05]} />
            <meshStandardMaterial map={plaqueTex} emissiveMap={plaqueTex} emissive="#ffffff" emissiveIntensity={0.28} />
          </mesh>
        </group>
      </group>

      {/* ===================================================================== */}
      {/* 6. CENTRAL CIRCULAR OBSERVATORY ORRERY PEDESTAL (ZONE 1 BASE)         */}
      {/* ===================================================================== */}
      <group position={[0, floorY, -3.6]}>
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.45, 2.75, 0.88, 32]} />
          <meshStandardMaterial color={isStudio ? '#1e293b' : '#0f172e'} roughness={0.28} metalness={0.24} />
        </mesh>
        <mesh position={[0, 0.9, 0]} castShadow>
          <cylinderGeometry args={[2.52, 2.52, 0.06, 32]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.18} />
        </mesh>
        {[-4.5, 4.5].map((gx) => (
          <group key={`spart-${gx}`} position={[gx, 1.55, 0]}>
            <mesh>
              <boxGeometry args={[0.06, 3.1, 4.4]} />
              <meshPhysicalMaterial color="#c7d2fe" transparent opacity={0.16} roughness={0.06} />
            </mesh>
            <mesh position={[0, 1.56, 0]}>
              <boxGeometry args={[0.09, 0.06, 4.45]} />
              <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* 7. WEST WING STARGAZER LOUNGE, BRASS TELESCOPE & CHAMPAGNE BAR        */}
      {/* ===================================================================== */}
      <mesh position={[-11.2, floorY + 0.025, 2.8]} castShadow receiveShadow>
        <boxGeometry args={[5.8, 0.04, 4.9]} />
        <meshStandardMaterial map={starlightRugTex} roughness={0.88} />
      </mesh>
      <group position={[-10.8, floorY, 2.4]}>
        <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.9, 0.92, 1.35]} />
          <meshStandardMaterial color="#1e293b" roughness={0.34} />
        </mesh>
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[1.98, 0.06, 1.42]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.85} roughness={0.2} />
        </mesh>
      </group>
      {/* Velvet Midnight-Blue Stargazer Lounge Sofa */}
      <group position={[-13.4, floorY, 3.2]}>
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.05, 0.46, 3.55]} />
          <meshStandardMaterial color={isStudio ? '#312e81' : '#1e1b4b'} roughness={0.68} />
        </mesh>
        <mesh position={[-0.38, 0.72, 0]} castShadow>
          <boxGeometry args={[0.28, 0.56, 3.55]} />
          <meshStandardMaterial color={isStudio ? '#27246b' : '#17153b'} roughness={0.68} />
        </mesh>
      </group>
      {/* Brass Observatory Telescope Stargazing Station right beside the North-West panoramic window! */}
      <BrassObservatoryTelescope position={[-14.6, floorY, -5.8]} />
      {/* West Wing Soft Starlight Linear Glass Hearth */}
      <group position={[-16.05, floorY, 3.2]}>
        <mesh position={[0, 0.32, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.92, 0.64, 3.05]} />
          <meshStandardMaterial color="#0f172a" roughness={0.38} />
        </mesh>
        <mesh position={[0.1, 0.68, 0]}>
          <boxGeometry args={[0.22, 0.14, 2.2]} />
          <meshStandardMaterial color="#fef3c7" emissive="#fde68a" emissiveIntensity={1.55} />
        </mesh>
        <pointLight position={[0.5, 1.0, 0]} color="#fde68a" intensity={isStudio ? 0.5 : 1.35} distance={6.5} />
      </group>

      {/* Nordic Herbal Tea & Champagne Bar (SW Corner) */}
      <group position={[-13.4, floorY, 9.2]}>
        <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.08, 0.95]} />
          <meshStandardMaterial color="#1e293b" roughness={0.36} />
        </mesh>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[3.5, 0.06, 1.05]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.22} />
        </mesh>
        {/* Champagne Ice Bucket & Glowing Glass Carafe */}
        <mesh position={[-0.75, 1.3, 0]} castShadow>
          <cylinderGeometry args={[0.16, 0.12, 0.34, 16]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.88} roughness={0.16} />
        </mesh>
        <mesh position={[0.4, 1.28, 0.05]} castShadow>
          <cylinderGeometry args={[0.09, 0.12, 0.28, 16]} />
          <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.55} roughness={0.08} />
        </mesh>
        {/* Warm Glowing Pearl-Globe Pendants */}
        {[-0.9, 0.9].map((px) => (
          <group key={`spendant-${px}`} position={[px, 2.65, 0]}>
            <mesh position={[0, 0.6, 0]}>
              <cylinderGeometry args={[0.012, 0.012, 1.2, 8]} />
              <meshStandardMaterial color="#e2c07d" metalness={0.86} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.16, 18, 18]} />
              <meshStandardMaterial color="#fffbeb" emissive="#fef3c7" emissiveIntensity={1.55} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ===================================================================== */}
      {/* 8. EAST WING CHANGE CONTROL PEDESTAL, OATMEAL RUG & WORKSTATIONS      */}
      {/* ===================================================================== */}
      <mesh position={[10.4, floorY + 0.025, -4.6]} receiveShadow>
        <boxGeometry args={[4.4, 0.04, 4.2]} />
        <meshStandardMaterial map={oatmealRugTex} roughness={0.88} />
      </mesh>
      <group position={[10.4, floorY, -4.6]}>
        <mesh position={[0, 0.48, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.25, 0.96, 2.25]} />
          <meshStandardMaterial color="#1e293b" roughness={0.32} />
        </mesh>
        <mesh position={[0, 0.98, 0]}>
          <boxGeometry args={[2.32, 0.06, 2.32]} />
          <meshStandardMaterial color="#e2c07d" metalness={0.86} roughness={0.18} />
        </mesh>
      </group>

      <group position={[-12.2, floorY, -2.1]}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.8, 4.4]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
      </group>
      <group position={[12.8, floorY, -0.5]}>
        <mesh position={[0, 0.4, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.25, 0.8, 1.85]} />
          <meshStandardMaterial color="#1e293b" roughness={0.4} />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* 9. LIVE 3D DOMAIN IV TELEMETRY WALL, CELESTIAL POOL & BOTANICALS      */}
      {/* ===================================================================== */}
      <LiveDomainFourTelemetryWall position={[-8.8, floorY, -8.8]} rotationY={0.32} isStudio={isStudio} />
      <CelestialMirrorPool position={[6.4, floorY, -9.6]} isStudio={isStudio} />
      <StarlightPlanterTrough position={[7.45, floorY, 10.6]} />

      <StarlightPlanter position={[-15.7, floorY, -10.1]} isStudio={isStudio} />
      <StarlightPlanter position={[15.7, floorY, -10.1]} isStudio={isStudio} />
      <StarlightPlanter position={[-15.7, floorY, 12.1]} isStudio={isStudio} />
      <StarlightPlanter position={[15.7, floorY, 12.1]} isStudio={isStudio} />
    </group>
  );
}
