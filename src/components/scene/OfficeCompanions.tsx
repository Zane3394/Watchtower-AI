import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { audioEngine } from '../../engine/audioEngine';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

/** Live world position of Miles updated every frame (zero React re-renders) so Press E works right beside him! */
export const milesLivePos = { x: 1.6, z: 5.2 };

const MILES_QUIPS = [
  'Purrr~ Chief Feline Officer Miles is on duty! 🐾',
  'Mrow! That Shadow AI laptop smells fishy...',
  '*slow blinks* Did you check the EU AI Act book? 📘',
  'Purrrrr~ *knocks opaque vendor contract off desk*',
  'Meow! Keep collecting keys for Floor 89! 🔑',
];

function MilesBlackCat() {
  const groupRef = useRef<THREE.Group>(null);
  const tailBaseRef = useRef<THREE.Group>(null);
  const tailMidRef = useRef<THREE.Group>(null);
  const tailTipRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const flLegRef = useRef<THREE.Mesh>(null);
  const frLegRef = useRef<THREE.Mesh>(null);
  const blLegRef = useRef<THREE.Mesh>(null);
  const brLegRef = useRef<THREE.Mesh>(null);

  const [hovered, setHovered] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [quip, setQuip] = useState<string | null>(null);
  const happyTimerRef = useRef(0);
  const quipTimeoutRef = useRef<number | null>(null);

  const segIndex = useRef(0);
  const segT = useRef(0);
  const pauseTimer = useRef(0);

  // Small crisp white downward-pointing (face-down) triangle patch geometry for Miles's chest!
  const chestTriangleGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.056, 0.042); // Top-left corner
    shape.lineTo(0.056, 0.042);  // Top-right corner
    shape.lineTo(0, -0.068);     // Bottom downward-pointing apex (▼)
    shape.closePath();
    return new THREE.ExtrudeGeometry(shape, { depth: 0.012, bevelEnabled: false });
  }, []);

  const waypoints = useMemo(
    () => [
      new THREE.Vector3(1.6, -1.66, 5.2),
      new THREE.Vector3(3.4, -1.66, 1.8),
      new THREE.Vector3(6.4, -1.66, 3.6),
      new THREE.Vector3(2.2, -1.66, -0.4),
      new THREE.Vector3(-4.2, -1.66, 2.2),
      new THREE.Vector3(-1.4, -1.66, 6.2),
    ],
    []
  );

  const handlePetMiles = () => {
    audioEngine.playCatPurrAndMeow();
    happyTimerRef.current = 3.2;
    setPetCount((c) => {
      const next = c + 1;
      setQuip(MILES_QUIPS[(next - 1) % MILES_QUIPS.length]);
      return next;
    });
    if (quipTimeoutRef.current) window.clearTimeout(quipTimeoutRef.current);
    quipTimeoutRef.current = window.setTimeout(() => setQuip(null), 4200);
  };

  useEffect(() => {
    const onPetEvent = () => handlePetMiles();
    window.addEventListener('watchtower-pet-miles', onPetEvent);
    return () => window.removeEventListener('watchtower-pet-miles', onPetEvent);
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.08);
    const t = state.clock.getElapsedTime();
    const grp = groupRef.current;
    if (!grp) return;

    const isHappy = happyTimerRef.current > 0;
    if (isHappy) {
      happyTimerRef.current = Math.max(0, happyTimerRef.current - dt);
    }

    let walking = false;

    if (isHappy) {
      grp.position.y = -1.66 + Math.abs(Math.sin(t * 10)) * 0.095;
    } else if (pauseTimer.current > 0) {
      pauseTimer.current -= dt;
      grp.position.y = -1.66;
    } else {
      walking = true;
      const from = waypoints[segIndex.current];
      const to = waypoints[(segIndex.current + 1) % waypoints.length];
      const dist = Math.max(0.1, from.distanceTo(to));

      segT.current += (dt * 1.1) / dist;
      if (segT.current >= 1) {
        segT.current = 0;
        segIndex.current = (segIndex.current + 1) % waypoints.length;
        pauseTimer.current = 2.6;
      }

      const currFrom = waypoints[segIndex.current];
      const currTo = waypoints[(segIndex.current + 1) % waypoints.length];
      grp.position.lerpVectors(currFrom, currTo, segT.current);
      grp.position.y = -1.66;

      const targetYaw = Math.atan2(currTo.x - currFrom.x, currTo.z - currFrom.z);
      const diff = ((targetYaw - grp.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      grp.rotation.y += diff * Math.min(1, dt * 6);
    }

    // Keep live coordinates synced for E-key proximity petting!
    milesLivePos.x = grp.position.x;
    milesLivePos.z = grp.position.z;

    // Graceful 3-segment feline S-curve tail wave
    const waveSpeed = isHappy ? 8.5 : 2.9;
    const amp = isHappy ? 0.34 : 0.18;
    if (tailBaseRef.current) {
      tailBaseRef.current.rotation.z = Math.sin(t * waveSpeed) * amp;
      tailBaseRef.current.rotation.x = isHappy ? -0.25 : 0.1;
    }
    if (tailMidRef.current) {
      tailMidRef.current.rotation.z = Math.sin(t * waveSpeed - 0.8) * amp * 1.25;
    }
    if (tailTipRef.current) {
      tailTipRef.current.rotation.z = Math.sin(t * waveSpeed - 1.6) * amp * 1.4;
    }

    if (headRef.current) {
      headRef.current.rotation.z = Math.sin(t * 1.7) * 0.08;
      headRef.current.rotation.x = isHappy ? -0.18 : 0.02;
    }

    const stride = walking ? Math.sin(t * 9.2) * 0.4 : 0;
    if (flLegRef.current) flLegRef.current.rotation.x = stride;
    if (brLegRef.current) brLegRef.current.rotation.x = stride;
    if (frLegRef.current) frLegRef.current.rotation.x = -stride;
    if (blLegRef.current) blLegRef.current.rotation.x = -stride;
  });

  const coat = '#14141b';

  return (
    <group
      ref={groupRef}
      position={[1.6, -1.66, 5.2]}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        handlePetMiles();
      }}
    >
      {/* Sleek Sculpted Black Cat Body + Chest + Haunches */}
      <mesh position={[0, 0.285, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <capsuleGeometry args={[0.128, 0.34, 10, 16]} />
        <meshStandardMaterial color={coat} roughness={0.4} metalness={0.14} />
      </mesh>
      {/* Contoured Feline Chest */}
      <mesh position={[0, 0.31, 0.175]} scale={[0.96, 1.05, 0.92]} castShadow>
        <sphereGeometry args={[0.125, 16, 14]} />
        <meshStandardMaterial color={coat} roughness={0.4} metalness={0.14} />
      </mesh>

      {/* SIGNATURE SMALL WHITE FACE-DOWN TRIANGLE (▼) ON MILES'S CHEST! */}
      <mesh
        geometry={chestTriangleGeo}
        position={[0, 0.285, 0.282]}
        rotation={[0.24, 0, 0]}
      >
        <meshStandardMaterial color="#f8fafc" emissive="#ffffff" emissiveIntensity={0.14} roughness={0.55} />
      </mesh>

      {/* Royal-Blue Collar + Gleaming Gold Tag */}
      <mesh position={[0, 0.38, 0.2]} rotation={[0.5, 0, 0]}>
        <torusGeometry args={[0.098, 0.017, 10, 22]} />
        <meshStandardMaterial color="#2563eb" roughness={0.38} />
      </mesh>
      <mesh position={[0, 0.345, 0.285]}>
        <sphereGeometry args={[0.022, 10, 10]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.88} roughness={0.18} />
      </mesh>

      {/* Sculpted Head, Muzzle, Pointed Ears, Expressive Almond Eyes & Whiskers */}
      <group ref={headRef} position={[0, 0.46, 0.26]}>
        <mesh castShadow>
          <sphereGeometry args={[0.128, 18, 16]} />
          <meshStandardMaterial color={coat} roughness={0.4} metalness={0.14} />
        </mesh>
        {/* Subtle tapered feline cheeks/muzzle */}
        <mesh position={[0, -0.028, 0.095]} scale={[1.15, 0.8, 0.85]}>
          <sphereGeometry args={[0.056, 12, 12]} />
          <meshStandardMaterial color={coat} roughness={0.44} />
        </mesh>
        {/* Pointed Cat Ears with Velvety Pink Inner Ear */}
        {[-0.082, 0.082].map((ex, i) => (
          <group key={i} position={[ex, 0.118, -0.008]} rotation={[0.06, 0, i === 0 ? 0.22 : -0.22]}>
            <mesh castShadow>
              <coneGeometry args={[0.048, 0.118, 4]} />
              <meshStandardMaterial color={coat} roughness={0.42} />
            </mesh>
            <mesh position={[0, -0.006, 0.022]}>
              <coneGeometry args={[0.026, 0.072, 3]} />
              <meshStandardMaterial color="#f472b6" roughness={0.62} />
            </mesh>
          </group>
        ))}
        {/* Luminous Emerald-Gold Cat Eyes + Slit Pupils + White Eye Glints */}
        {[-0.048, 0.048].map((ex, i) => (
          <group key={i} position={[ex, 0.024, 0.112]}>
            <mesh scale={[1.12, 0.92, 0.85]}>
              <sphereGeometry args={[0.024, 12, 12]} />
              <meshStandardMaterial color="#86efac" emissive="#4ade80" emissiveIntensity={1.15} />
            </mesh>
            <mesh position={[0, 0, 0.017]}>
              <boxGeometry args={[0.007, 0.03, 0.008]} />
              <meshStandardMaterial color="#09090b" />
            </mesh>
            <mesh position={[0.007, 0.008, 0.019]}>
              <sphereGeometry args={[0.005, 6, 6]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}
        {/* Cute Pink Nose */}
        <mesh position={[0, -0.015, 0.144]}>
          <sphereGeometry args={[0.015, 8, 8]} />
          <meshStandardMaterial color="#f9a8d4" roughness={0.4} />
        </mesh>
        {/* Delicate 3-strand Whiskers */}
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.092, -0.022, 0.105]}>
            <mesh rotation={[0, 0, side * 0.14]}>
              <boxGeometry args={[0.115, 0.0035, 0.0035]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <mesh position={[0, -0.012, 0]}>
              <boxGeometry args={[0.12, 0.0035, 0.0035]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
            <mesh position={[0, -0.024, 0]} rotation={[0, 0, -side * 0.12]}>
              <boxGeometry args={[0.105, 0.0035, 0.0035]} />
              <meshStandardMaterial color="#e2e8f0" />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4 Sleek Animated Legs & Paws */}
      <mesh ref={flLegRef} position={[-0.072, 0.125, 0.15]} castShadow>
        <capsuleGeometry args={[0.034, 0.17, 6, 8]} />
        <meshStandardMaterial color={coat} roughness={0.45} />
      </mesh>
      <mesh ref={frLegRef} position={[0.072, 0.125, 0.15]} castShadow>
        <capsuleGeometry args={[0.034, 0.17, 6, 8]} />
        <meshStandardMaterial color={coat} roughness={0.45} />
      </mesh>
      <mesh ref={blLegRef} position={[-0.076, 0.125, -0.14]} castShadow>
        <capsuleGeometry args={[0.038, 0.17, 6, 8]} />
        <meshStandardMaterial color={coat} roughness={0.45} />
      </mesh>
      <mesh ref={brLegRef} position={[0.076, 0.125, -0.14]} castShadow>
        <capsuleGeometry args={[0.038, 0.17, 6, 8]} />
        <meshStandardMaterial color={coat} roughness={0.45} />
      </mesh>

      {/* Graceful 3-Segment Articulated Curved Cat Tail */}
      <group ref={tailBaseRef} position={[0, 0.34, -0.22]}>
        <mesh position={[0, 0.09, -0.04]} rotation={[-0.45, 0, 0]} castShadow>
          <capsuleGeometry args={[0.026, 0.14, 6, 8]} />
          <meshStandardMaterial color={coat} roughness={0.44} />
        </mesh>
        <group ref={tailMidRef} position={[0, 0.17, -0.09]}>
          <mesh position={[0, 0.08, -0.02]} rotation={[-0.2, 0, 0]} castShadow>
            <capsuleGeometry args={[0.023, 0.13, 6, 8]} />
            <meshStandardMaterial color={coat} roughness={0.44} />
          </mesh>
          <group ref={tailTipRef} position={[0, 0.16, -0.03]}>
            <mesh position={[0, 0.06, 0.02]} rotation={[0.3, 0, 0]} castShadow>
              <capsuleGeometry args={[0.019, 0.11, 6, 8]} />
              <meshStandardMaterial color={coat} roughness={0.44} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Interactive Badge & Cat Quip */}
      <Html position={[0, 0.88, 0]} center zIndexRange={[5, 0]}>
        <div className="flex flex-col items-center gap-1">
          {quip && (
            <div className="rounded-xl bg-slate-900/95 px-2.5 py-1 text-[10px] font-bold text-emerald-300 shadow-lg border border-emerald-400/40 whitespace-nowrap">
              {quip}
            </div>
          )}
          <button
            onClick={(e) => {
              e.stopPropagation();
              handlePetMiles();
            }}
            className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold whitespace-nowrap shadow border transition ${
              hovered || quip
                ? 'bg-slate-900 text-emerald-300 border-emerald-400 scale-105'
                : 'bg-slate-900/80 text-white border-white/20'
            }`}
          >
            🐈‍⬛ Miles {petCount > 0 ? `♥ ${petCount} · Press E` : '· Press E to Pet'}
          </button>
        </div>
      </Html>
    </group>
  );
}

/** Heavily Upgraded Lifelike 3D Barn Owl: Heart-Rimmed White Facial Disc, Multi-Segment Feathered Wings & Weather-Aware Perching! */
function SkyscraperBarnOwl() {
  const owlRef = useRef<THREE.Group>(null);
  const leftInnerWingRef = useRef<THREE.Group>(null);
  const leftOuterWingRef = useRef<THREE.Group>(null);
  const rightInnerWingRef = useRef<THREE.Group>(null);
  const rightOuterWingRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);

  const weather = useWatchtowerStore((s) => s.weather);
  const [owlBubble, setOwlBubble] = useState<string | null>(null);
  const [isPerched, setIsPerched] = useState(false);
  const bubbleTimerRef = useRef<number | null>(null);

  const modeRef = useRef<'flying' | 'landing' | 'perched' | 'takeoff'>('flying');
  const phaseTimerRef = useRef(0);
  const orbitAngleRef = useRef(0.35);

  // Perch right on the North-East panoramic window handrail overlooking Floor 88!
  const perchPos = useMemo(() => new THREE.Vector3(6.2, -0.34, -11.82), []);
  const flightPosRef = useRef(new THREE.Vector3(14, 2.2, -16));

  const showBubble = (text: string) => {
    setOwlBubble(text);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setOwlBubble(null), 4000);
  };

  const handleGreetOwl = () => {
    audioEngine.playOwlHoot();
    if (modeRef.current === 'perched') {
      showBubble(
        weather === 'rain' || weather === 'storm'
          ? '🦉 Barn Owl: *Hoo-hoooo!* Braving the storm over the fjord!'
          : weather === 'snow'
          ? '🦉 Barn Owl: *Hoo-hoooo!* Gliding through the Nordic snowfall!'
          : '🦉 Barn Owl: *Hoo-hoooo!* Soaring back out over the fjord!'
      );
      modeRef.current = 'takeoff';
      phaseTimerRef.current = 0;
      setIsPerched(false);
    } else {
      showBubble(
        weather === 'rain' || weather === 'storm'
          ? '🦉 Barn Owl: *Hoo-hoooo!* Swooping in to shelter by your window!'
          : '🦉 Barn Owl: *Hoo-hoooo!* Coming in to perch by the window!'
      );
      modeRef.current = 'landing';
      phaseTimerRef.current = 0;
    }
  };

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.08);
    const t = state.clock.getElapsedTime();
    const owl = owlRef.current;
    if (!owl) return;

    phaseTimerRef.current += dt;

    if (modeRef.current === 'flying') {
      orbitAngleRef.current += dt * 0.46;
      const a = orbitAngleRef.current;
      const targetX = Math.sin(a) * 16.5;
      const targetZ = -16.5 - Math.cos(a * 2) * 4.5;
      const targetY = 1.9 + Math.sin(a * 1.5) * 1.45;

      const nextPos = new THREE.Vector3(targetX, targetY, targetZ);
      const dx = nextPos.x - flightPosRef.current.x;
      const dz = nextPos.z - flightPosRef.current.z;

      flightPosRef.current.lerp(nextPos, Math.min(1, dt * 3.5));
      owl.position.copy(flightPosRef.current);

      const targetYaw = Math.atan2(dx, dz);
      const diff = ((targetYaw - owl.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      owl.rotation.y += diff * Math.min(1, dt * 5);
      owl.rotation.z = THREE.MathUtils.lerp(owl.rotation.z, -Math.cos(a) * 0.3, dt * 4);
      owl.rotation.x = THREE.MathUtils.lerp(owl.rotation.x, 0.16, dt * 4);

      // Realistic 2-stage articulated wingbeat (inner wing leads, outer primary feathers flex slightly delayed!)
      const innerFlap = Math.sin(t * 6.8) * 0.48 + 0.08;
      const outerFlex = Math.sin(t * 6.8 - 0.7) * 0.38;
      if (leftInnerWingRef.current) leftInnerWingRef.current.rotation.z = innerFlap;
      if (leftOuterWingRef.current) leftOuterWingRef.current.rotation.z = outerFlex;
      if (rightInnerWingRef.current) rightInnerWingRef.current.rotation.z = -innerFlap;
      if (rightOuterWingRef.current) rightOuterWingRef.current.rotation.z = -outerFlex;

      // Lands slightly sooner in rain/storm to shelter by the Floor 88 ledge!
      const flightDur = weather === 'rain' || weather === 'storm' ? 8.5 : 11.5;
      if (phaseTimerRef.current > flightDur) {
        modeRef.current = 'landing';
        phaseTimerRef.current = 0;
      }
    } else if (modeRef.current === 'landing') {
      flightPosRef.current.lerp(perchPos, Math.min(1, dt * 2.4));
      owl.position.copy(flightPosRef.current);

      const diff = ((0 - owl.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      owl.rotation.y += diff * Math.min(1, dt * 4.5);
      owl.rotation.z = THREE.MathUtils.lerp(owl.rotation.z, 0, dt * 5);
      owl.rotation.x = THREE.MathUtils.lerp(owl.rotation.x, 0, dt * 5);

      const brakeFlap = Math.sin(t * 11.5) * 0.62;
      if (leftInnerWingRef.current) leftInnerWingRef.current.rotation.z = brakeFlap;
      if (leftOuterWingRef.current) leftOuterWingRef.current.rotation.z = brakeFlap * 0.4;
      if (rightInnerWingRef.current) rightInnerWingRef.current.rotation.z = -brakeFlap;
      if (rightOuterWingRef.current) rightOuterWingRef.current.rotation.z = -brakeFlap * 0.4;

      if (flightPosRef.current.distanceTo(perchPos) < 0.14) {
        owl.position.copy(perchPos);
        modeRef.current = 'perched';
        phaseTimerRef.current = 0;
        setIsPerched(true);
        audioEngine.playOwlHoot();
      }
    } else if (modeRef.current === 'perched') {
      owl.position.copy(perchPos);
      owl.rotation.y = THREE.MathUtils.lerp(owl.rotation.y, 0, dt * 6);
      owl.rotation.x = 0;
      owl.rotation.z = 0;

      // Neatly tuck multi-segment wings smoothly against sides
      if (leftInnerWingRef.current) {
        leftInnerWingRef.current.rotation.z = THREE.MathUtils.lerp(leftInnerWingRef.current.rotation.z, -1.32, dt * 6);
      }
      if (leftOuterWingRef.current) {
        leftOuterWingRef.current.rotation.z = THREE.MathUtils.lerp(leftOuterWingRef.current.rotation.z, -0.25, dt * 6);
      }
      if (rightInnerWingRef.current) {
        rightInnerWingRef.current.rotation.z = THREE.MathUtils.lerp(rightInnerWingRef.current.rotation.z, 1.32, dt * 6);
      }
      if (rightOuterWingRef.current) {
        rightOuterWingRef.current.rotation.z = THREE.MathUtils.lerp(rightOuterWingRef.current.rotation.z, 0.25, dt * 6);
      }
      // Iconic expressive Barn Owl head swivel & tilt
      if (headRef.current) {
        headRef.current.rotation.y = Math.sin(t * 1.35) * 0.65;
        headRef.current.rotation.z = Math.sin(t * 0.85) * 0.15;
      }

      if (phaseTimerRef.current > 11.5) {
        modeRef.current = 'takeoff';
        phaseTimerRef.current = 0;
        setIsPerched(false);
      }
    } else if (modeRef.current === 'takeoff') {
      const skyExit = new THREE.Vector3(12, 3.0, -18);
      flightPosRef.current.lerp(skyExit, Math.min(1, dt * 1.8));
      owl.position.copy(flightPosRef.current);

      const diff = ((Math.PI - owl.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      owl.rotation.y += diff * Math.min(1, dt * 4);

      const flap = Math.sin(t * 10.2) * 0.68;
      if (leftInnerWingRef.current) leftInnerWingRef.current.rotation.z = flap;
      if (leftOuterWingRef.current) leftOuterWingRef.current.rotation.z = flap * 0.45;
      if (rightInnerWingRef.current) rightInnerWingRef.current.rotation.z = -flap;
      if (rightOuterWingRef.current) rightOuterWingRef.current.rotation.z = -flap * 0.45;

      if (phaseTimerRef.current > 2.2) {
        modeRef.current = 'flying';
        phaseTimerRef.current = 0;
      }
    }
  });

  return (
    <group
      ref={owlRef}
      position={[14, 2.2, -16]}
      scale={[1.15, 1.15, 1.15]}
      onPointerOver={(e) => {
        e.stopPropagation();
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        document.body.style.cursor = 'auto';
      }}
      onClick={(e) => {
        e.stopPropagation();
        handleGreetOwl();
      }}
    >
      {/* Cream-White Soft Chest + Subtle Tawny Speckles */}
      <mesh position={[0, 0.3, 0.02]} castShadow>
        <capsuleGeometry args={[0.165, 0.28, 10, 16]} />
        <meshStandardMaterial color="#fffaf0" roughness={0.68} />
      </mesh>
      {[
        [-0.06, 0.38, 0.165],
        [0.05, 0.34, 0.172],
        [-0.04, 0.25, 0.172],
        [0.07, 0.22, 0.16],
        [0.0, 0.3, 0.178],
      ].map((p, idx) => (
        <mesh key={idx} position={p as [number, number, number]}>
          <sphereGeometry args={[0.012, 6, 6]} />
          <meshStandardMaterial color="#9a6b38" />
        </mesh>
      ))}

      {/* Golden-Buff & Ash-Grey Speckled Mantle Back Plumage */}
      <mesh position={[0, 0.32, -0.055]} scale={[0.98, 1.02, 0.86]} castShadow>
        <capsuleGeometry args={[0.168, 0.26, 10, 14]} />
        <meshStandardMaterial color="#c99352" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.4, -0.1]} scale={[0.85, 0.65, 0.72]}>
        <sphereGeometry args={[0.15, 12, 10]} />
        <meshStandardMaterial color="#b07c3f" roughness={0.78} />
      </mesh>

      {/* Fanned Layered Tail Feathers */}
      {[-0.08, 0, 0.08].map((tx, i) => (
        <mesh key={i} position={[tx, 0.06, -0.18]} rotation={[0.45, i === 0 ? 0.18 : i === 2 ? -0.18 : 0, 0]}>
          <boxGeometry args={[0.11, 0.035, 0.34]} />
          <meshStandardMaterial color={i === 1 ? '#d4a36a' : '#b88346'} roughness={0.75} />
        </mesh>
      ))}

      {/* SIGNATURE SCULPTED BARN OWL HEAD (Heart-Shaped White Facial Disc + Russet Rim!) */}
      <group ref={headRef} position={[0, 0.58, 0.04]}>
        {/* Golden-Buff Crown */}
        <mesh castShadow>
          <sphereGeometry args={[0.172, 18, 16]} />
          <meshStandardMaterial color="#c99352" roughness={0.68} />
        </mesh>
        {/* Warm Russet-Brown Heart Rim framing the white facial disc */}
        <mesh position={[-0.046, 0.015, 0.128]} scale={[1.05, 1.18, 0.32]} rotation={[0, 0, 0.22]}>
          <sphereGeometry args={[0.106, 14, 14]} />
          <meshStandardMaterial color="#8c5425" roughness={0.72} />
        </mesh>
        <mesh position={[0.046, 0.015, 0.128]} scale={[1.05, 1.18, 0.32]} rotation={[0, 0, -0.22]}>
          <sphereGeometry args={[0.106, 14, 14]} />
          <meshStandardMaterial color="#8c5425" roughness={0.72} />
        </mesh>
        <mesh position={[0, -0.055, 0.124]} scale={[0.95, 1.0, 0.32]}>
          <coneGeometry args={[0.11, 0.13, 12]} />
          <meshStandardMaterial color="#8c5425" roughness={0.72} />
        </mesh>

        {/* Pure-White Heart-Shaped Facial Disc */}
        <mesh position={[-0.045, 0.018, 0.14]} scale={[1.0, 1.12, 0.32]} rotation={[0, 0, 0.22]}>
          <sphereGeometry args={[0.092, 14, 14]} />
          <meshStandardMaterial color="#ffffff" roughness={0.58} />
        </mesh>
        <mesh position={[0.045, 0.018, 0.14]} scale={[1.0, 1.12, 0.32]} rotation={[0, 0, -0.22]}>
          <sphereGeometry args={[0.092, 14, 14]} />
          <meshStandardMaterial color="#ffffff" roughness={0.58} />
        </mesh>
        <mesh position={[0, -0.05, 0.138]} rotation={[Math.PI, 0, 0]} scale={[0.92, 1.0, 0.32]}>
          <coneGeometry args={[0.098, 0.12, 12]} />
          <meshStandardMaterial color="#ffffff" roughness={0.58} />
        </mesh>

        {/* Deep Soulful Dark Eyes + Subtle White Eye Highlight */}
        {[-0.055, 0.055].map((ex, i) => (
          <group key={i} position={[ex, 0.032, 0.168]}>
            <mesh>
              <sphereGeometry args={[0.024, 12, 12]} />
              <meshStandardMaterial color="#09090b" roughness={0.12} metalness={0.2} />
            </mesh>
            <mesh position={[0.007, 0.007, 0.018]}>
              <sphereGeometry args={[0.006, 6, 6]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        ))}

        {/* Delicate Hooked Pale-Ivory/Amber Beak */}
        <mesh position={[0, -0.018, 0.178]} rotation={[Math.PI / 2.1, 0, 0]}>
          <coneGeometry args={[0.022, 0.072, 8]} />
          <meshStandardMaterial color="#f6c177" roughness={0.35} />
        </mesh>
      </group>

      {/* MULTI-SEGMENT ARTICULATED LEFT WING (Inner Coverts + Outer Primary Feathers) */}
      <group ref={leftInnerWingRef} position={[-0.16, 0.38, -0.02]}>
        {/* Inner Golden-Buff Wing */}
        <mesh position={[-0.28, 0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.048, 0.35]} />
          <meshStandardMaterial color="#d4a36a" roughness={0.7} />
        </mesh>
        {/* Pale Cream Underside */}
        <mesh position={[-0.28, -0.026, 0.01]}>
          <boxGeometry args={[0.52, 0.016, 0.3]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.65} />
        </mesh>
        {/* Outer Articulated Primary Flight Feathers */}
        <group ref={leftOuterWingRef} position={[-0.54, 0, -0.02]}>
          <mesh position={[-0.22, 0, 0.02]} castShadow>
            <boxGeometry args={[0.46, 0.032, 0.28]} />
            <meshStandardMaterial color="#b98344" roughness={0.74} />
          </mesh>
          {/* Distinct Fingered Wingtip Primary Feathers */}
          {[-0.08, 0, 0.08].map((fz, fi) => (
            <mesh key={fi} position={[-0.48, 0, fz]} rotation={[0, fi * 0.08 - 0.08, 0]}>
              <boxGeometry args={[0.18, 0.02, 0.065]} />
              <meshStandardMaterial color="#8f5d29" roughness={0.78} />
            </mesh>
          ))}
        </group>
      </group>

      {/* MULTI-SEGMENT ARTICULATED RIGHT WING */}
      <group ref={rightInnerWingRef} position={[0.16, 0.38, -0.02]}>
        <mesh position={[0.28, 0, 0]} castShadow>
          <boxGeometry args={[0.56, 0.048, 0.35]} />
          <meshStandardMaterial color="#d4a36a" roughness={0.7} />
        </mesh>
        <mesh position={[0.28, -0.026, 0.01]}>
          <boxGeometry args={[0.52, 0.016, 0.3]} />
          <meshStandardMaterial color="#fffbeb" roughness={0.65} />
        </mesh>
        <group ref={rightOuterWingRef} position={[0.54, 0, -0.02]}>
          <mesh position={[0.22, 0, 0.02]} castShadow>
            <boxGeometry args={[0.46, 0.032, 0.28]} />
            <meshStandardMaterial color="#b98344" roughness={0.74} />
          </mesh>
          {[-0.08, 0, 0.08].map((fz, fi) => (
            <mesh key={fi} position={[0.48, 0, fz]} rotation={[0, -fi * 0.08 + 0.08, 0]}>
              <boxGeometry args={[0.18, 0.02, 0.065]} />
              <meshStandardMaterial color="#8f5d29" roughness={0.78} />
            </mesh>
          ))}
        </group>
      </group>

      {/* Feathered Legs & Gripping Amber Talons */}
      {[-0.065, 0.065].map((tx, i) => (
        <group key={i} position={[tx, 0.06, 0.03]}>
          <mesh position={[0, 0.04, 0]}>
            <cylinderGeometry args={[0.032, 0.024, 0.11, 8]} />
            <meshStandardMaterial color="#fef3c7" roughness={0.7} />
          </mesh>
          <mesh position={[0, -0.03, 0.015]}>
            <cylinderGeometry args={[0.016, 0.022, 0.08, 8]} />
            <meshStandardMaterial color="#d97706" />
          </mesh>
        </group>
      ))}

      {(isPerched || owlBubble) && (
        <Html position={[0, 1.04, 0]} center zIndexRange={[5, 0]}>
          <div className="flex flex-col items-center gap-1">
            {owlBubble && (
              <div className="rounded-xl bg-amber-950/95 px-2.5 py-1 text-[10px] font-bold text-amber-200 shadow-lg border border-amber-400/40 whitespace-nowrap">
                {owlBubble}
              </div>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleGreetOwl();
              }}
              className="rounded-full bg-amber-900/95 px-2.5 py-0.5 text-[9.5px] font-extrabold text-amber-100 border border-amber-300/60 shadow whitespace-nowrap hover:scale-105 transition"
            >
              🦉 Barn Owl {isPerched ? '· Perched at Window!' : ''}
            </button>
          </div>
        </Html>
      )}
    </group>
  );
}

export function OfficeCompanions() {
  return (
    <group>
      <MilesBlackCat />
      <SkyscraperBarnOwl />
    </group>
  );
}
