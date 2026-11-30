import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

type HairStyle = 'long-straight' | 'bob' | 'high-bun' | 'curly-afro' | 'ponytail' | 'short-fade' | 'side-part';
type OutfitStyle = 'skirt-blazer' | 'dress-blazer' | 'trousers-blouse' | 'suit-tie';

interface AvatarAppearance {
  bodyType: 'female' | 'male';
  heightScale: number;
  outfit: OutfitStyle;
  hairStyle: HairStyle;
  topColor: string;
  innerColor: string;
  bottomColor: string;
  shoeColor: string;
  hairColor: string;
  skinColor: string;
  glasses?: boolean;
  hasTablet?: boolean;
  hasCoffee?: boolean;
}

interface WalkingPersonConfig extends AvatarAppearance {
  id: string;
  waypoints: Array<[number, number]>;
  speed: number;
}

const WALKING_COLLEAGUES: WalkingPersonConfig[] = [
  {
    id: 'maya-caio',
    bodyType: 'female',
    heightScale: 0.96,
    outfit: 'skirt-blazer',
    hairStyle: 'long-straight',
    topColor: '#1e3a8a',
    innerColor: '#f8fafc',
    bottomColor: '#1e293b',
    shoeColor: '#0f172a',
    hairColor: '#231709',
    skinColor: '#e8be9e',
    glasses: true,
    hasTablet: true,
    waypoints: [
      [4.2, 7.6],
      [5.4, 2.4],
      [2.2, 0.2],
      [-5.2, 1.8],
      [-2.0, 7.8],
    ],
    speed: 1.12,
  },
  {
    id: 'amara-dpo',
    bodyType: 'female',
    heightScale: 0.98,
    outfit: 'trousers-blouse',
    hairStyle: 'curly-afro',
    topColor: '#9d174d',
    innerColor: '#fdf2f8',
    bottomColor: '#0f172a',
    shoeColor: '#1c1917',
    hairColor: '#111111',
    skinColor: '#7b4827',
    hasTablet: true,
    waypoints: [
      [7.2, -7.2],
      [7.8, 1.4],
      [5.4, 6.8],
      [11.8, 1.2],
    ],
    speed: 1.0,
  },
  {
    id: 'chloe-ops',
    bodyType: 'female',
    heightScale: 0.94,
    outfit: 'dress-blazer',
    hairStyle: 'high-bun',
    topColor: '#0f766e',
    innerColor: '#ecfdf5',
    bottomColor: '#115e59',
    shoeColor: '#451a03',
    hairColor: '#6b3e20',
    skinColor: '#f3cfb3',
    hasCoffee: true,
    waypoints: [
      [-1.8, 9.4],
      [4.5, 9.2],
      [6.4, 7.2],
      [-6.8, 8.2],
    ],
    speed: 0.95,
  },
  {
    id: 'devon-eng',
    bodyType: 'male',
    heightScale: 1.04,
    outfit: 'suit-tie',
    hairStyle: 'short-fade',
    topColor: '#334155',
    innerColor: '#e0f2fe',
    bottomColor: '#1e293b',
    shoeColor: '#29170a',
    hairColor: '#171717',
    skinColor: '#8d5524',
    hasCoffee: true,
    waypoints: [
      [-8.5, -5.8],
      [-6.2, -1.2],
      [-8.4, 6.2],
      [-12.2, 6.5],
      [-9.2, -2.5],
    ],
    speed: 1.22,
  },
  {
    id: 'liam-sec',
    bodyType: 'male',
    heightScale: 1.02,
    outfit: 'suit-tie',
    hairStyle: 'side-part',
    topColor: '#312e81',
    innerColor: '#f8fafc',
    bottomColor: '#0f172a',
    shoeColor: '#1c1917',
    hairColor: '#78350f',
    skinColor: '#f1c27d',
    glasses: true,
    hasTablet: true,
    waypoints: [
      [-1.5, -8.5],
      [4.8, -8.2],
      [6.2, -2.5],
      [-3.5, -1.2],
    ],
    speed: 1.15,
  },
];

function HairSculpture({ style, color }: { style: HairStyle; color: string }) {
  switch (style) {
    case 'long-straight':
      return (
        <group>
          <mesh position={[0, 0.04, -0.02]}>
            <sphereGeometry args={[0.155, 16, 14]} />
            <meshStandardMaterial color={color} roughness={0.68} />
          </mesh>
          {/* Flowing back locks down to shoulders */}
          <mesh position={[0, -0.15, -0.095]} castShadow>
            <boxGeometry args={[0.25, 0.34, 0.1]} />
            <meshStandardMaterial color={color} roughness={0.68} />
          </mesh>
          {/* Side framing locks */}
          <mesh position={[-0.125, -0.1, 0.01]}>
            <capsuleGeometry args={[0.036, 0.22, 6, 8]} />
            <meshStandardMaterial color={color} roughness={0.68} />
          </mesh>
          <mesh position={[0.125, -0.1, 0.01]}>
            <capsuleGeometry args={[0.036, 0.22, 6, 8]} />
            <meshStandardMaterial color={color} roughness={0.68} />
          </mesh>
        </group>
      );

    case 'bob':
      return (
        <group>
          <mesh position={[0, 0.04, -0.02]}>
            <sphereGeometry args={[0.156, 16, 14]} />
            <meshStandardMaterial color={color} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.08, -0.075]} castShadow>
            <cylinderGeometry args={[0.145, 0.16, 0.19, 16]} />
            <meshStandardMaterial color={color} roughness={0.62} />
          </mesh>
        </group>
      );

    case 'high-bun':
      return (
        <group>
          <mesh position={[0, 0.04, -0.015]}>
            <sphereGeometry args={[0.15, 16, 14]} />
            <meshStandardMaterial color={color} roughness={0.62} />
          </mesh>
          <mesh position={[0, 0.18, -0.085]} castShadow>
            <sphereGeometry args={[0.078, 14, 14]} />
            <meshStandardMaterial color={color} roughness={0.62} />
          </mesh>
        </group>
      );

    case 'curly-afro':
      return (
        <group>
          <mesh position={[0, 0.07, -0.035]} castShadow>
            <dodecahedronGeometry args={[0.195, 1]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
          <mesh position={[-0.09, 0.08, -0.04]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
          <mesh position={[0.09, 0.08, -0.04]}>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial color={color} roughness={0.85} />
          </mesh>
        </group>
      );

    case 'ponytail':
      return (
        <group>
          <mesh position={[0, 0.04, -0.015]}>
            <sphereGeometry args={[0.15, 16, 14]} />
            <meshStandardMaterial color={color} roughness={0.62} />
          </mesh>
          <mesh position={[0, -0.05, -0.17]} rotation={[0.35, 0, 0]} castShadow>
            <capsuleGeometry args={[0.052, 0.24, 6, 10]} />
            <meshStandardMaterial color={color} roughness={0.65} />
          </mesh>
        </group>
      );

    case 'short-fade':
      return (
        <mesh position={[0, 0.065, -0.015]}>
          <sphereGeometry args={[0.148, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
          <meshStandardMaterial color={color} roughness={0.78} />
        </mesh>
      );

    case 'side-part':
      return (
        <group>
          <mesh position={[0, 0.06, -0.02]}>
            <sphereGeometry args={[0.152, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.56]} />
            <meshStandardMaterial color={color} roughness={0.7} />
          </mesh>
          <mesh position={[0.04, 0.13, 0.06]} rotation={[0.1, 0, -0.15]}>
            <boxGeometry args={[0.14, 0.045, 0.12]} />
            <meshStandardMaterial color={color} roughness={0.7} />
          </mesh>
        </group>
      );
  }
}

function RealisticOfficeAvatar({
  appearance,
  leftLegRef,
  rightLegRef,
  leftArmRef,
  rightArmRef,
}: {
  appearance: AvatarAppearance;
  leftLegRef: React.RefObject<THREE.Group>;
  rightLegRef: React.RefObject<THREE.Group>;
  leftArmRef: React.RefObject<THREE.Group>;
  rightArmRef: React.RefObject<THREE.Group>;
}) {
  const isFemale = appearance.bodyType === 'female';
  const hasSkirt = appearance.outfit === 'skirt-blazer' || appearance.outfit === 'dress-blazer';
  const shoulderHalf = isFemale ? 0.19 : 0.235;
  const hipHalf = isFemale ? 0.078 : 0.1;

  return (
    <group scale={[appearance.heightScale, appearance.heightScale, appearance.heightScale]}>
      {/* LEFT LEG + SHOE (For skirted outfits, leg starts cleanly below waist so it never clips through the skirt!) */}
      <group ref={leftLegRef} position={[-hipHalf, hasSkirt ? 0.62 : 0.82, 0]}>
        {!hasSkirt && (
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[isFemale ? 0.06 : 0.074, isFemale ? 0.05 : 0.062, 0.42, 12]} />
            <meshStandardMaterial color={appearance.bottomColor} roughness={0.68} />
          </mesh>
        )}
        <mesh position={[0, hasSkirt ? -0.27 : -0.56, 0]} castShadow>
          <cylinderGeometry
            args={[
              isFemale ? 0.048 : 0.058,
              isFemale ? 0.036 : 0.048,
              hasSkirt ? 0.54 : 0.36,
              12,
            ]}
          />
          <meshStandardMaterial color={hasSkirt ? appearance.skinColor : appearance.bottomColor} roughness={0.68} />
        </mesh>
        {/* Dress Shoe / Heel */}
        <mesh position={[0, hasSkirt ? -0.57 : -0.77, 0.045]} castShadow>
          <boxGeometry args={[isFemale ? 0.085 : 0.105, 0.075, isFemale ? 0.19 : 0.22]} />
          <meshStandardMaterial color={appearance.shoeColor} roughness={0.35} metalness={0.15} />
        </mesh>
      </group>

      {/* RIGHT LEG + SHOE */}
      <group ref={rightLegRef} position={[hipHalf, hasSkirt ? 0.62 : 0.82, 0]}>
        {!hasSkirt && (
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[isFemale ? 0.06 : 0.074, isFemale ? 0.05 : 0.062, 0.42, 12]} />
            <meshStandardMaterial color={appearance.bottomColor} roughness={0.68} />
          </mesh>
        )}
        <mesh position={[0, hasSkirt ? -0.27 : -0.56, 0]} castShadow>
          <cylinderGeometry
            args={[
              isFemale ? 0.048 : 0.058,
              isFemale ? 0.036 : 0.048,
              hasSkirt ? 0.54 : 0.36,
              12,
            ]}
          />
          <meshStandardMaterial color={hasSkirt ? appearance.skinColor : appearance.bottomColor} roughness={0.68} />
        </mesh>
        <mesh position={[0, hasSkirt ? -0.57 : -0.77, 0.045]} castShadow>
          <boxGeometry args={[isFemale ? 0.085 : 0.105, 0.075, isFemale ? 0.19 : 0.22]} />
          <meshStandardMaterial color={appearance.shoeColor} roughness={0.35} metalness={0.15} />
        </mesh>
      </group>

      {/* PELVIS / TAILORED SKIRT OR TROUSER WAIST (Cleanly separated from torso & legs — zero z-fighting!) */}
      {hasSkirt ? (
        <group>
          {/* Tailored waistband */}
          <mesh position={[0, 0.925, 0]}>
            <cylinderGeometry args={[0.145, 0.152, 0.055, 20]} />
            <meshStandardMaterial color={appearance.bottomColor} roughness={0.55} />
          </mesh>
          {/* Clean tapered skirt / A-line dress hem */}
          <mesh position={[0, 0.71, 0]} castShadow>
            <cylinderGeometry
              args={[
                0.152,
                appearance.outfit === 'dress-blazer' ? 0.245 : 0.205,
                0.4,
                22,
              ]}
            />
            <meshStandardMaterial color={appearance.bottomColor} roughness={0.6} />
          </mesh>
        </group>
      ) : (
        <mesh position={[0, 0.86, 0]} castShadow>
          <cylinderGeometry args={[isFemale ? 0.14 : 0.165, isFemale ? 0.165 : 0.175, 0.18, 16]} />
          <meshStandardMaterial color={appearance.bottomColor} roughness={0.65} />
        </mesh>
      )}

      {/* ANATOMICALLY PROPORTIONED TORSO */}
      <mesh position={[0, 1.16, 0]} castShadow>
        <cylinderGeometry args={[isFemale ? 0.165 : 0.21, isFemale ? 0.132 : 0.168, 0.42, 18]} />
        <meshStandardMaterial color={appearance.topColor} roughness={0.55} />
      </mesh>
      {/* Sculpted Shoulders */}
      <mesh position={[0, 1.34, 0]} scale={[1.15, 0.48, 0.72]} castShadow>
        <sphereGeometry args={[isFemale ? 0.175 : 0.215, 16, 12]} />
        <meshStandardMaterial color={appearance.topColor} roughness={0.55} />
      </mesh>
      {/* Inner Blouse / Shirt V-Neck Collar & Optional Tie */}
      <mesh position={[0, 1.24, isFemale ? 0.135 : 0.172]} rotation={[0.08, 0, 0]}>
        <boxGeometry args={[0.1, 0.24, 0.04]} />
        <meshStandardMaterial color={appearance.innerColor} roughness={0.5} />
      </mesh>
      {appearance.outfit === 'suit-tie' && (
        <mesh position={[0, 1.21, 0.195]}>
          <boxGeometry args={[0.036, 0.22, 0.015]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.4} />
        </mesh>
      )}

      {/* NECK */}
      <mesh position={[0, 1.43, 0]}>
        <cylinderGeometry args={[0.052, 0.06, 0.12, 12]} />
        <meshStandardMaterial color={appearance.skinColor} roughness={0.55} />
      </mesh>

      {/* HEAD + SUBTLE FACIAL FEATURES + HAIRSTYLE */}
      <group position={[0, 1.59, 0]}>
        <mesh castShadow>
          <sphereGeometry args={[0.142, 18, 16]} />
          <meshStandardMaterial color={appearance.skinColor} roughness={0.52} />
        </mesh>
        {/* Subtle Eyes */}
        <mesh position={[-0.046, 0.015, 0.128]}>
          <sphereGeometry args={[0.014, 8, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} />
        </mesh>
        <mesh position={[0.046, 0.015, 0.128]}>
          <sphereGeometry args={[0.014, 8, 8]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} />
        </mesh>
        {/* Optional Stylish Eyewear */}
        {appearance.glasses && (
          <group position={[0, 0.015, 0.138]}>
            <mesh position={[-0.048, 0, 0]}>
              <torusGeometry args={[0.028, 0.005, 8, 16]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} />
            </mesh>
            <mesh position={[0.048, 0, 0]}>
              <torusGeometry args={[0.028, 0.005, 8, 16]} />
              <meshStandardMaterial color="#0f172a" metalness={0.6} />
            </mesh>
            <mesh position={[0, 0.005, 0]}>
              <boxGeometry args={[0.04, 0.006, 0.006]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
          </group>
        )}

        <HairSculpture style={appearance.hairStyle} color={appearance.hairColor} />
      </group>

      {/* LEFT ARM + HAND */}
      <group ref={leftArmRef} position={[-shoulderHalf, 1.33, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <cylinderGeometry args={[isFemale ? 0.045 : 0.056, isFemale ? 0.036 : 0.045, 0.44, 12]} />
          <meshStandardMaterial color={appearance.topColor} roughness={0.58} />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[isFemale ? 0.038 : 0.044, 10, 10]} />
          <meshStandardMaterial color={appearance.skinColor} roughness={0.55} />
        </mesh>
        {appearance.hasCoffee && (
          <mesh position={[0, -0.46, 0.09]}>
            <cylinderGeometry args={[0.042, 0.032, 0.11, 12]} />
            <meshStandardMaterial color="#f8fafc" />
          </mesh>
        )}
      </group>

      {/* RIGHT ARM + HAND */}
      <group ref={rightArmRef} position={[shoulderHalf, 1.33, 0]}>
        <mesh position={[0, -0.22, 0]} castShadow>
          <cylinderGeometry args={[isFemale ? 0.045 : 0.056, isFemale ? 0.036 : 0.045, 0.44, 12]} />
          <meshStandardMaterial color={appearance.topColor} roughness={0.58} />
        </mesh>
        <mesh position={[0, -0.46, 0]}>
          <sphereGeometry args={[isFemale ? 0.038 : 0.044, 10, 10]} />
          <meshStandardMaterial color={appearance.skinColor} roughness={0.55} />
        </mesh>
        {appearance.hasTablet && (
          <mesh position={[-0.03, -0.43, 0.14]} rotation={[-0.58, 0, 0]}>
            <boxGeometry args={[0.21, 0.018, 0.27]} />
            <meshStandardMaterial color="#0ea5e9" emissive="#38bdf8" emissiveIntensity={0.65} />
          </mesh>
        )}
      </group>
    </group>
  );
}

function WalkingColleague({ person }: { person: WalkingPersonConfig }) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  const segIndex = useRef(0);
  const segT = useRef(0);
  const points = useMemo(() => person.waypoints.map(([x, z]) => new THREE.Vector3(x, -1.66, z)), [person.waypoints]);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    if (!grp) return;

    const dt = Math.min(delta, 0.08);
    const from = points[segIndex.current];
    const to = points[(segIndex.current + 1) % points.length];
    const dist = Math.max(0.1, from.distanceTo(to));

    segT.current += (dt * person.speed) / dist;
    if (segT.current >= 1) {
      segT.current = 0;
      segIndex.current = (segIndex.current + 1) % points.length;
    }

    const currFrom = points[segIndex.current];
    const currTo = points[(segIndex.current + 1) % points.length];
    grp.position.lerpVectors(currFrom, currTo, segT.current);

    const dx = currTo.x - currFrom.x;
    const dz = currTo.z - currFrom.z;
    const targetYaw = Math.atan2(dx, dz);
    const diff = ((targetYaw - grp.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    grp.rotation.y += diff * Math.min(1, dt * 5.5);

    const isSkirted = person.outfit === 'skirt-blazer' || person.outfit === 'dress-blazer';
    const stride = Math.sin(state.clock.getElapsedTime() * person.speed * 5.2) * (isSkirted ? 0.24 : 0.36);
    if (leftLegRef.current) leftLegRef.current.rotation.x = stride;
    if (rightLegRef.current) rightLegRef.current.rotation.x = -stride;
    if (leftArmRef.current) leftArmRef.current.rotation.x = -stride * 0.55;
    if (rightArmRef.current) rightArmRef.current.rotation.x = person.hasTablet ? -0.58 : stride * 0.55;
  });

  return (
    <group ref={groupRef} position={[person.waypoints[0][0], -1.66, person.waypoints[0][1]]}>
      <RealisticOfficeAvatar
        appearance={person}
        leftLegRef={leftLegRef}
        rightLegRef={rightLegRef}
        leftArmRef={leftArmRef}
        rightArmRef={rightArmRef}
      />
    </group>
  );
}

function ZoneColleague({
  position,
  rotationY,
  appearance,
  bubbleText,
  bubbleTone,
}: {
  position: [number, number, number];
  rotationY: number;
  appearance: AvatarAppearance;
  bubbleText: string;
  bubbleTone: 'alert' | 'ok';
}) {
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(t * 2.0) * 0.012;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.x = -0.6 + Math.sin(t * 2.3) * 0.07;
    }
  });

  return (
    <group ref={ref} position={position} rotation={[0, rotationY, 0]}>
      <RealisticOfficeAvatar
        appearance={appearance}
        leftLegRef={leftLegRef}
        rightLegRef={rightLegRef}
        leftArmRef={leftArmRef}
        rightArmRef={rightArmRef}
      />
      <Html position={[0, 2.05, 0]} center zIndexRange={[5, 0]}>
        <div
          className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-bold whitespace-nowrap shadow border ${
            bubbleTone === 'alert'
              ? 'bg-rose-600/95 text-white border-rose-300'
              : 'bg-emerald-600/95 text-white border-emerald-300'
          }`}
        >
          {bubbleText}
        </div>
      </Html>
    </group>
  );
}

function ZaneHostAvatar() {
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const zaneIntroOpen = useWatchtowerStore((s) => s.zaneIntroOpen);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.position.y = -1.66 + Math.sin(t * 2.0) * 0.012;
    }
    // Friendly welcoming wave with right hand while greeting you!
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = zaneIntroOpen ? -2.35 + Math.sin(t * 5.2) * 0.28 : -0.18;
      rightArmRef.current.rotation.x = zaneIntroOpen ? -0.35 : -0.55;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-1.65, -1.66, 7.25]}
      rotation={[0, 0.42, 0]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        setZaneIntroOpen(true);
      }}
    >
      <RealisticOfficeAvatar
        appearance={{
          bodyType: 'male',
          heightScale: 1.04,
          outfit: 'suit-tie',
          hairStyle: 'side-part',
          topColor: '#1d4ed8',
          innerColor: '#ffffff',
          bottomColor: '#0f172a',
          shoeColor: '#1c1917',
          hairColor: '#29170a',
          skinColor: '#e8be9e',
          hasTablet: false,
        }}
        leftLegRef={leftLegRef}
        rightLegRef={rightLegRef}
        leftArmRef={leftArmRef}
        rightArmRef={rightArmRef}
      />
      <Html position={[0, 2.1, 0]} center zIndexRange={[6, 0]}>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setZaneIntroOpen(true);
          }}
          className={`rounded-full px-3 py-0.5 text-[10px] font-extrabold text-white border shadow-lg whitespace-nowrap hover:scale-105 transition ${
            !zaneBriefed
              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 border-emerald-200 animate-bounce'
              : activeDomain === 4
              ? 'bg-gradient-to-r from-indigo-600 to-violet-600 border-indigo-300'
              : activeDomain === 3
              ? 'bg-gradient-to-r from-amber-600 to-orange-600 border-amber-300'
              : activeDomain === 2
              ? 'bg-gradient-to-r from-teal-600 to-cyan-600 border-teal-300'
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 border-sky-300'
          }`}
        >
          {!zaneBriefed
            ? `★ Talk to Zane First · Floor ${87 + activeDomain} Briefing (Press E)`
            : activeDomain === 4
            ? '✦ Zane · Floor 91 Starlight Dome (Click to Talk)'
            : activeDomain === 3
            ? '👋 Zane · Floor 90 AI Foundry (Click to Talk)'
            : activeDomain === 2
            ? '👋 Zane · Floor 89 Data Lab (Click to Talk)'
            : '👋 Zane · Watchtower Host (Click to Talk)'}
        </button>
      </Html>
    </group>
  );
}

export function OfficePeople() {
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const charterEstablished = useWatchtowerStore((s) => s.charterEstablished);
  const shadowContained = useWatchtowerStore((s) => s.shadowContained);
  const vendorTransparent = useWatchtowerStore((s) => s.vendorTransparent);
  const gateLocked = useWatchtowerStore((s) => s.gateLocked);

  const vaultLawful = useWatchtowerStore((s) => s.vaultLawful);
  const piiScrubbed = useWatchtowerStore((s) => s.piiScrubbed);
  const lineageVerified = useWatchtowerStore((s) => s.lineageVerified);
  const transfersCompliant = useWatchtowerStore((s) => s.transfersCompliant);
  const dataGateLocked = useWatchtowerStore((s) => s.dataGateLocked);

  const architectureVerified = useWatchtowerStore((s) => s.architectureVerified);
  const fairnessAudited = useWatchtowerStore((s) => s.fairnessAudited);
  const redTeamHardened = useWatchtowerStore((s) => s.redTeamHardened);
  const xaiOversightReady = useWatchtowerStore((s) => s.xaiOversightReady);
  const deployGateLocked = useWatchtowerStore((s) => s.deployGateLocked);

  const postMarketActive = useWatchtowerStore((s) => s.postMarketActive);
  const incidentReady = useWatchtowerStore((s) => s.incidentReady);
  const auditCertified = useWatchtowerStore((s) => s.auditCertified);
  const changeControlled = useWatchtowerStore((s) => s.changeControlled);
  const decommissionLocked = useWatchtowerStore((s) => s.decommissionLocked);

  const isFloor89 = activeDomain === 2;
  const isFloor90 = activeDomain === 3;
  const isFloor91 = activeDomain === 4;

  return (
    <group>
      {/* Zane — Your Personal Host Greeting You Right in the Welcome Atrium! */}
      <ZaneHostAvatar />

      {/* 5 Diverse Walking Colleagues (3 women, 2 men) patrolling the Observatory */}
      {WALKING_COLLEAGUES.map((person) => (
        <WalkingColleague key={person.id} person={person} />
      ))}

      {/* Zone 1 Colleague */}
      <ZoneColleague
        position={[2.4, -1.66, -2.0]}
        rotationY={-2.5}
        appearance={{
          bodyType: 'female',
          heightScale: 0.97,
          outfit: 'skirt-blazer',
          hairStyle: 'bob',
          topColor: isFloor91 ? '#4338ca' : isFloor90 ? '#b45309' : isFloor89 ? '#0f766e' : '#1d4ed8',
          innerColor: '#ffffff',
          bottomColor: '#1e293b',
          shoeColor: '#0f172a',
          hairColor: '#1c1917',
          skinColor: '#e0ac69',
          glasses: true,
          hasTablet: true,
        }}
        bubbleText={
          isFloor91
            ? postMarketActive
              ? 'Cloud Ops: "Art. 72 telemetry live ✓"'
              : 'Cloud Ops: "Shut off live drift alerts?"'
            : isFloor90
            ? architectureVerified
              ? 'ML Architect: "Annex IV & GPAI ready ✓"'
              : 'ML Architect: "Skip Annex IV docs?"'
            : isFloor89
            ? vaultLawful
              ? 'Data Science: "Consent & lawful basis ✓"'
              : 'Data Science: "Train on old chats?"'
            : charterEstablished
            ? 'VP Product: "RACI Charter clear ✓"'
            : 'VP Product: "Who signs off on AI?"'
        }
        bubbleTone={
          (isFloor91 ? postMarketActive : isFloor90 ? architectureVerified : isFloor89 ? vaultLawful : charterEstablished)
            ? 'ok'
            : 'alert'
        }
      />

      {/* Zone 2 Colleague */}
      <ZoneColleague
        position={[-9.5, -1.66, 3.0]}
        rotationY={-1.15}
        appearance={{
          bodyType: 'female',
          heightScale: 0.95,
          outfit: 'trousers-blouse',
          hairStyle: 'ponytail',
          topColor: (isFloor91 ? incidentReady : isFloor90 ? fairnessAudited : isFloor89 ? piiScrubbed : shadowContained)
            ? '#059669'
            : isFloor91
            ? '#4f46e5'
            : isFloor90
            ? '#c2410c'
            : isFloor89
            ? '#0369a1'
            : '#7e22ce',
          innerColor: '#faf5ff',
          bottomColor: '#1e293b',
          shoeColor: '#292524',
          hairColor: '#3f2305',
          skinColor: '#d2996c',
          hasTablet: true,
        }}
        bubbleText={
          isFloor91
            ? incidentReady
              ? 'Incident Cmd: "2d Art. 73 & 72h filed ✓"'
              : 'Incident Cmd: "Grid outage + data leak!"'
            : isFloor90
            ? fairnessAudited
              ? 'Fairness Lab: "Proxy bias cleared ✓"'
              : 'Fairness Lab: "ZIP code ratio is 65%!"'
            : isFloor89
            ? piiScrubbed
              ? 'Clinical Lab: "18 IDs & DICOM clean ✓"'
              : 'Clinical Lab: "Are DICOM tags scrubbed?"'
            : shadowContained
            ? 'Recruiter: "On approved AI proxy ✓"'
            : 'Recruiter: "Pasting resumes into external LLM..."'
        }
        bubbleTone={
          (isFloor91 ? incidentReady : isFloor90 ? fairnessAudited : isFloor89 ? piiScrubbed : shadowContained)
            ? 'ok'
            : 'alert'
        }
      />

      {/* Zone 3 Colleague (Floors 89, 90 & 91) */}
      {(isFloor89 || isFloor90 || isFloor91) && (
        <ZoneColleague
          position={[7.8, -1.66, 4.1]}
          rotationY={-2.25}
          appearance={{
            bodyType: 'male',
            heightScale: 1.01,
            outfit: 'suit-tie',
            hairStyle: 'short-fade',
            topColor: (isFloor91 ? auditCertified : isFloor90 ? redTeamHardened : lineageVerified)
              ? '#047857'
              : isFloor91
              ? '#312e81'
              : isFloor90
              ? '#9a3412'
              : '#0f766e',
            innerColor: '#f0fdfa',
            bottomColor: '#1e293b',
            shoeColor: '#1c1917',
            hairColor: '#1f2937',
            skinColor: '#c68642',
            hasTablet: true,
          }}
          bubbleText={
            isFloor91
              ? auditCertified
                ? 'Internal Audit: "6-mo logs & CAPA ✓"'
                : 'Internal Audit: "Builders self-auditing?"'
              : isFloor90
              ? redTeamHardened
                ? 'Red Team: "Prompt injection blocked ✓"'
                : 'Red Team: "PDF hijacked refund tool!"'
              : lineageVerified
              ? 'Data Ops: "Opt-outs & lineage ✓"'
              : 'Data Ops: "Ignore robots.txt?"'
          }
          bubbleTone={(isFloor91 ? auditCertified : isFloor90 ? redTeamHardened : lineageVerified) ? 'ok' : 'alert'}
        />
      )}

      {/* Zone 4 Colleague */}
      <ZoneColleague
        position={[8.4, -1.66, -5.6]}
        rotationY={1.1}
        appearance={{
          bodyType: 'male',
          heightScale: 1.03,
          outfit: 'suit-tie',
          hairStyle: 'side-part',
          topColor: isFloor91 ? '#3730a3' : isFloor90 ? '#92400e' : isFloor89 ? '#0369a1' : '#3730a3',
          innerColor: '#f8fafc',
          bottomColor: '#1e293b',
          shoeColor: '#29170a',
          hairColor: '#451a03',
          skinColor: '#f1c27d',
          hasTablet: true,
        }}
        bubbleText={
          isFloor91
            ? changeControlled
              ? 'Change Board: "Art. 25 gate enforced ✓"'
              : 'Change Board: "Auto-reject via v1.2?"'
            : isFloor90
            ? xaiOversightReady
              ? 'Clinical UX: "SHAP & Stop Button live ✓"'
              : 'Clinical UX: "5s timer — rubber-stamping!"'
            : isFloor89
            ? transfersCompliant
              ? 'Cloud Ops: "SCCs & Art. 22 ready ✓"'
              : 'Cloud Ops: "Stream EU data overseas?"'
            : vendorTransparent
            ? 'Procurement: "Model Card & SLA signed ✓"'
            : 'Procurement: "Vendor refuses lineage docs!"'
        }
        bubbleTone={
          (isFloor91 ? changeControlled : isFloor90 ? xaiOversightReady : isFloor89 ? transfersCompliant : vendorTransparent)
            ? 'ok'
            : 'alert'
        }
      />

      {/* Zone 5 Colleague */}
      <ZoneColleague
        position={[-1.9, -1.66, -6.5]}
        rotationY={-1.8}
        appearance={{
          bodyType: 'female',
          heightScale: 0.96,
          outfit: 'trousers-blouse',
          hairStyle: 'long-straight',
          topColor: isFloor91 ? '#4338ca' : isFloor90 ? '#b45309' : '#0f766e',
          innerColor: '#f0fdfa',
          bottomColor: '#0f172a',
          shoeColor: '#1c1917',
          hairColor: '#111111',
          skinColor: '#c68642',
          hasTablet: true,
        }}
        bubbleText={
          isFloor91
            ? decommissionLocked
              ? 'Lifecycle Lead: "4/4 Domains Certified ✦"'
              : 'Lifecycle Lead: "Just unplug legacy AI?"'
            : isFloor90
            ? deployGateLocked
              ? 'MLOps: "Shadow Mode & Kill Switch ✓"'
              : 'MLOps: "100% Friday cutover — go?"'
            : isFloor89
            ? dataGateLocked
              ? 'Pipeline Eng: "Art. 10 Data Gate locked ✓"'
              : 'Pipeline Eng: "85% skewed data — train?"'
            : gateLocked
            ? 'Release Eng: "Conformity Gate locked ✓"'
            : 'Release Eng: "Gate is open — ready to ship?"'
        }
        bubbleTone={
          (isFloor91 ? decommissionLocked : isFloor90 ? deployGateLocked : isFloor89 ? dataGateLocked : gateLocked)
            ? 'ok'
            : 'alert'
        }
      />
    </group>
  );
}
