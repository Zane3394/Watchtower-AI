import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { useWatchtowerStore } from '../../store/useWatchtowerStore';

/** Crisp procedural 3D architectural header plaque mounted directly over the Upper/Lower Stairwell Lobby Doors */
function makeStairVestibuleSignTexture(
  floorNum: number,
  title: string,
  subtitle: string,
  accentHex: string,
  unlocked: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  // Dark anodized brushed-slate architectural plaque background
  const grad = ctx.createLinearGradient(0, 0, 768, 192);
  grad.addColorStop(0, '#0b1324');
  grad.addColorStop(0.5, '#132038');
  grad.addColorStop(1, '#0b1324');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 768, 192);

  // Subtle architectural double border
  ctx.strokeStyle = unlocked ? accentHex : '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 752, 176);

  // Left vertical accent beacon bar
  ctx.fillStyle = unlocked ? accentHex : '#f59e0b';
  ctx.fillRect(28, 32, 12, 128);

  // Top floor badge
  ctx.fillStyle = unlocked ? accentHex : '#fbbf24';
  ctx.font = '700 28px Inter, system-ui, sans-serif';
  ctx.fillText(`FLOOR ${floorNum} · ${subtitle}`, 60, 70);

  // Main upper-floor destination title
  ctx.fillStyle = '#f8fafc';
  ctx.font = '800 44px Inter, system-ui, sans-serif';
  ctx.fillText(title, 60, 126);

  // Status line
  ctx.fillStyle = unlocked ? '#6ee7b7' : '#fcd34d';
  ctx.font = '600 22px Inter, system-ui, sans-serif';
  ctx.fillText(
    unlocked ? '● LOBBY DOORS OPEN — WALK THROUGH TO ENTER' : '● COMPLETE FLOOR CASES TO UNLOCK UPPER LOBBY',
    60,
    162
  );

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Shared frame-accurate live elevator physics state read by ElevatorAndStairs & driven by CameraRig
 * so the panoramic cab, camera, counterweight, hoist cables, and traction sheaves stay in exact lockstep!
 */
export const elevatorPhysicsLive = {
  cabOffsetY: 0,
  velocityY: 0,
  doorOpenRatio: 0.25,
  playerNearElevator: false,
  inTransit: false,
  displayFloor: 88,
  direction: 0 as -1 | 0 | 1,
};

export function ElevatorAndStairs() {
  const cabGroupRef = useRef<THREE.Group>(null);
  const leftDoorRef = useRef<THREE.Mesh>(null);
  const rightDoorRef = useRef<THREE.Mesh>(null);
  const cabLeftDoorRef = useRef<THREE.Mesh>(null);
  const cabRightDoorRef = useRef<THREE.Mesh>(null);
  const counterweightRef = useRef<THREE.Group>(null);
  const sheaveLeftRef = useRef<THREE.Group>(null);
  const sheaveRightRef = useRef<THREE.Group>(null);
  const cableFrontGroupRef = useRef<THREE.Group>(null);
  const cableRearGroupRef = useRef<THREE.Group>(null);
  const stairGateRef = useRef<THREE.Group>(null);
  const upperLeftDoorRef = useRef<THREE.Mesh>(null);
  const upperRightDoorRef = useRef<THREE.Mesh>(null);

  const atmosphere = useWatchtowerStore((s) => s.atmosphere);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const maxUnlockedFloor = useWatchtowerStore((s) => s.maxUnlockedFloor);
  const solvedCount = useWatchtowerStore((s) => Object.keys(s.solvedChapters).length);
  const domainComplete = useWatchtowerStore((s) => s.domainComplete);
  const walkToElevator = useWatchtowerStore((s) => s.walkToElevator);
  const setElevatorModalOpen = useWatchtowerStore((s) => s.setElevatorModalOpen);

  const stairsUnlocked = activeDomain === 4 || activeDomain < maxUnlockedFloor;

  const isStudio = atmosphere === 'studio';
  const isFloor89 = activeDomain === 2;
  const isFloor90 = activeDomain === 3;
  const isFloor91 = activeDomain === 4;

  const currentFloorNum = 87 + activeDomain;
  const stairTargetFloor = isFloor91 ? 90 : currentFloorNum + 1;
  const stairTargetLabel = isFloor91
    ? 'DOMAIN III'
    : isFloor90
    ? 'DOMAIN IV · STARS'
    : isFloor89
    ? 'DOMAIN III'
    : 'DOMAIN II';

  const stairVestibuleTitle = isFloor91
    ? 'AI SAFETY & TESTING FOUNDRY'
    : isFloor90
    ? 'STARLIGHT GLASS OBSERVATORY'
    : isFloor89
    ? 'AI SAFETY & TESTING FOUNDRY'
    : 'DATA & PRIVACY STUDIO';

  const stairVestibuleSubtitle = isFloor91
    ? 'IAPP AIGP DOMAIN III'
    : isFloor90
    ? 'IAPP AIGP DOMAIN IV'
    : isFloor89
    ? 'IAPP AIGP DOMAIN III'
    : 'IAPP AIGP DOMAIN II';

  // Next-floor architectural palette so looking up the stairs gives an authentic preview of the real floor above!
  const nextFloorWoodColor = isFloor90
    ? '#2b3554' // Floor 91 Midnight Starlight Slate
    : isFloor89
    ? '#4a3121' // Floor 90 Smoked Oak & Cedar
    : '#dcc9ad'; // Floor 89 Blonde Nordic Birch
  const nextFloorWallColor = isFloor90
    ? '#172038' // Floor 91 Deep Observatory Indigo
    : isFloor89
    ? '#261e1a' // Floor 90 Basalt & Cedar
    : isStudio
    ? '#f3f6f4' // Floor 89 Airy Nordic Studio White-Sage
    : '#1a2c38';
  const nextFloorGlowColor = isFloor90 ? '#a5b4fc' : isFloor89 ? '#fbbf24' : '#5eead4';

  const floorY = -1.66;
  const ceilingOffset = 7.22; // exact distance between consecutive Observatory slabs

  // Floor-specific accent styling that keeps the exact same architectural core DNA
  const trimWoodColor = isFloor91
    ? isStudio
      ? '#c7cdd8'
      : '#2c3552'
    : isFloor90
    ? isStudio
      ? '#4a3529'
      : '#2c1d15'
    : isFloor89
    ? isStudio
      ? '#d8c3a5'
      : '#6b5e4d'
    : isStudio
    ? '#8b5a2b'
    : '#4a2e1b';

  const metalAccentColor = isFloor91 ? '#e2c07d' : isFloor90 ? '#c2743b' : isFloor89 ? '#94a3b8' : '#b45309';
  const portalGlowColor = isFloor91 ? '#f59e0b' : isFloor90 ? '#818cf8' : isFloor89 ? '#f59e0b' : '#2dd4bf';
  const treadColor = isFloor91
    ? isStudio
      ? '#dce3ed'
      : '#3b4563'
    : isFloor90
    ? isStudio
      ? '#5b4133'
      : '#3b281e'
    : isFloor89
    ? isStudio
      ? '#decbb0'
      : '#857766'
    : isStudio
    ? '#b4845a'
    : '#7c4a27';

  const vestibuleSignTex = useMemo(
    () =>
      makeStairVestibuleSignTexture(
        stairTargetFloor,
        stairVestibuleTitle,
        stairVestibuleSubtitle,
        portalGlowColor,
        stairsUnlocked
      ),
    [stairTargetFloor, stairVestibuleTitle, stairVestibuleSubtitle, portalGlowColor, stairsUnlocked]
  );

  useEffect(() => () => vestibuleSignTex.dispose(), [vestibuleSignTex]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.08);
    const cabY = elevatorPhysicsLive.cabOffsetY;
    const velY = elevatorPhysicsLive.velocityY;

    // 1. Move panoramic elevator cab in exact lockstep with physics state
    if (cabGroupRef.current) {
      cabGroupRef.current.position.y = cabY;
    }

    // 2. Smooth proximity + transit animated glass-and-steel sliding doors (both landing & cab doors!)
    const targetDoorRatio = elevatorPhysicsLive.inTransit
      ? elevatorPhysicsLive.doorOpenRatio
      : elevatorPhysicsLive.playerNearElevator || domainComplete
      ? 1.0
      : 0.0;
    const doorOffset = 0.56 + targetDoorRatio * 0.98;
    if (leftDoorRef.current) {
      leftDoorRef.current.position.x = THREE.MathUtils.lerp(leftDoorRef.current.position.x, -doorOffset, dt * 6.5);
    }
    if (rightDoorRef.current) {
      rightDoorRef.current.position.x = THREE.MathUtils.lerp(rightDoorRef.current.position.x, doorOffset, dt * 6.5);
    }
    if (cabLeftDoorRef.current) {
      cabLeftDoorRef.current.position.x = THREE.MathUtils.lerp(cabLeftDoorRef.current.position.x, -doorOffset, dt * 6.5);
    }
    if (cabRightDoorRef.current) {
      cabRightDoorRef.current.position.x = THREE.MathUtils.lerp(cabRightDoorRef.current.position.x, doorOffset, dt * 6.5);
    }

    // 3. True Atwood-Machine Counterweight Physics: slides on rear rails in EXACT OPPOSITE direction to cab!
    if (counterweightRef.current) {
      const cwY = THREE.MathUtils.clamp(3.95 - cabY * 0.95, 0.9, 6.9);
      counterweightRef.current.position.y = cwY;
    }

    // 4. Overhead Traction Sheave Pulleys spin proportionally to linear hoist velocity (omega = v / R)
    const sheaveRadius = 0.34;
    const idleCreep = elevatorPhysicsLive.inTransit ? 0 : 0.05;
    const omega = velY / sheaveRadius + idleCreep;
    if (sheaveLeftRef.current) sheaveLeftRef.current.rotation.x += omega * dt;
    if (sheaveRightRef.current) sheaveRightRef.current.rotation.x += omega * dt;

    // 5. Dynamic Tensioned Steel Hoist Cables connecting overhead sheaves -> cab roof & counterweight
    const sheaveTopY = 6.75;
    if (cableFrontGroupRef.current) {
      const cabRoofY = 3.08 + cabY;
      const len = Math.max(0.4, sheaveTopY - cabRoofY);
      cableFrontGroupRef.current.scale.y = len;
      cableFrontGroupRef.current.position.y = cabRoofY + len / 2;
    }
    if (cableRearGroupRef.current) {
      const cwTopY = THREE.MathUtils.clamp(3.95 - cabY * 0.95, 0.9, 6.9) + 0.65;
      const len = Math.max(0.4, sheaveTopY - cwTopY);
      cableRearGroupRef.current.scale.y = len;
      cableRearGroupRef.current.position.y = cwTopY + len / 2;
    }

    // 6. Stairwell glass turnstile swings open ONLY once next floor is unlocked (or descending from Floor 91!)
    if (stairGateRef.current) {
      const targetAngle = stairsUnlocked ? -1.48 : 0;
      stairGateRef.current.rotation.y = THREE.MathUtils.lerp(stairGateRef.current.rotation.y, targetAngle, dt * 4.0);
    }

    // 7. Upper Floor Lobby Vestibule Double Glass Doors glide smoothly open once next floor is unlocked!
    const upperDoorTarget = stairsUnlocked ? 1.48 : 0.54;
    if (upperLeftDoorRef.current) {
      upperLeftDoorRef.current.position.x = THREE.MathUtils.lerp(
        upperLeftDoorRef.current.position.x,
        -upperDoorTarget,
        dt * 4.5
      );
    }
    if (upperRightDoorRef.current) {
      upperRightDoorRef.current.position.x = THREE.MathUtils.lerp(
        upperRightDoorRef.current.position.x,
        upperDoorTarget,
        dt * 4.5
      );
    }
  });

  const handleInteract = () => {
    walkToElevator();
    setTimeout(() => {
      setElevatorModalOpen(true);
    }, 320);
  };

  // On Floor 91 (the Starlight Summit Penthouse!), the lift shaft stops cleanly right at the glass dome crown!
  const coreHeight = !isFloor91 ? 10.7 : ceilingOffset;
  const coreCenterY = coreHeight / 2;
  const hasLowerShaft = activeDomain > 1;

  return (
    <group>
      {/* ================================================================================= */}
      {/* 0. UNIFIED ARCHITECTURAL TRANSIT BRIDGE CONNECTING ELEVATOR CORE <-> STAIRWELL   */}
      {/* ================================================================================= */}
      <group position={[7.0, floorY, 11.2]}>
        {/* Continuous Honed Stone Transit Threshold Slab linking Lift Lobby & Foot of Stairs */}
        <mesh position={[0, 0.025, 0.1]} receiveShadow>
          <boxGeometry args={[8.8, 0.05, 4.9]} />
          <meshStandardMaterial
            color={isFloor90 ? '#27272a' : isFloor89 ? '#e2e8f0' : isStudio ? '#d6d3d1' : '#1e293b'}
            roughness={0.34}
            metalness={0.14}
          />
        </mesh>
        {/* Brushed Metallic Inlay Seam guiding your eye cleanly from Elevator Doors -> Staircase Entry */}
        <mesh position={[0, 0.052, -1.25]}>
          <boxGeometry args={[5.8, 0.012, 0.08]} />
          <meshStandardMaterial color={metalAccentColor} metalness={0.82} roughness={0.22} />
        </mesh>
        {/* Structural Horizontal Overhead Tie-Beam unifying Elevator Core & Stairwell Enclosure */}
        <mesh position={[0.1, 3.65, 1.55]} castShadow>
          <boxGeometry args={[4.6, 0.42, 0.48]} />
          <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1e293b'} metalness={0.45} roughness={0.32} />
        </mesh>
        {/* Warm Architectural Timber Soffit Strip under the Connecting Bridge Beam */}
        <mesh position={[0.1, 3.42, 1.55]}>
          <boxGeometry args={[4.4, 0.06, 0.36]} />
          <meshStandardMaterial color={trimWoodColor} roughness={0.45} />
        </mesh>
      </group>

      {/* ================================================================================= */}
      {/* 1. PHYSICS-DRIVEN PANORAMIC GLASS ELEVATOR CORE (HOIST, COUNTERWEIGHT & CABLES)  */}
      {/* ================================================================================= */}
      <group
        position={[4.8, floorY, 12.15]}
        onClick={(e) => {
          e.stopPropagation();
          handleInteract();
        }}
      >
        {/* Full-Height Structural Core Columns rising through slab into upper floor */}
        <mesh position={[-1.62, coreCenterY, 0.65]} castShadow receiveShadow>
          <boxGeometry args={[1.0, coreHeight, 1.65]} />
          <meshStandardMaterial color={isStudio ? '#e2e8f0' : '#24324a'} roughness={0.34} metalness={0.14} />
        </mesh>
        <mesh position={[1.62, coreCenterY, 0.65]} castShadow receiveShadow>
          <boxGeometry args={[1.0, coreHeight, 1.65]} />
          <meshStandardMaterial color={isStudio ? '#e2e8f0' : '#24324a'} roughness={0.34} metalness={0.14} />
        </mesh>

        {/* Visible Lower Shaft Extension dropping below floor on Floors 89 & 90 */}
        {hasLowerShaft && (
          <group position={[0, -2.1, 0.65]}>
            <mesh position={[-1.62, 0, 0]}>
              <boxGeometry args={[1.0, 4.2, 1.65]} />
              <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1b263b'} roughness={0.4} />
            </mesh>
            <mesh position={[1.62, 0, 0]}>
              <boxGeometry args={[1.0, 4.2, 1.65]} />
              <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1b263b'} roughness={0.4} />
            </mesh>
            {[-0.84, 0.84].map((rx) => (
              <mesh key={`lrail-${rx}`} position={[rx, 0, -0.25]}>
                <boxGeometry args={[0.075, 4.2, 0.075]} />
                <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.2} />
              </mesh>
            ))}
          </group>
        )}

        {/* Warm Timber Architectural Slat Cladding Wrapping the Elevator Core Sides */}
        {[-2.14, 2.14].map((sx) => (
          <group key={`eslat-${sx}`} position={[sx, ceilingOffset / 2, 0.65]}>
            {[-0.55, -0.25, 0.05, 0.35, 0.65].map((sz, i) => (
              <mesh key={i} position={[0, 0, sz]}>
                <boxGeometry args={[0.06, ceilingOffset, 0.14]} />
                <meshStandardMaterial color={trimWoodColor} roughness={0.48} />
              </mesh>
            ))}
          </group>
        ))}

        {/* Brushed Metallic Sconce Strips Flanking the Elevator Doors */}
        {[-1.32, 1.32].map((bx) => (
          <group key={`sconce-${bx}`} position={[bx, 2.2, -0.19]}>
            <mesh>
              <boxGeometry args={[0.06, 2.4, 0.04]} />
              <meshStandardMaterial color={metalAccentColor} metalness={0.82} roughness={0.22} />
            </mesh>
            <mesh position={[0, 0, -0.025]}>
              <boxGeometry args={[0.025, 2.2, 0.02]} />
              <meshStandardMaterial
                color="#fef3c7"
                emissive={domainComplete ? '#6ee7b7' : portalGlowColor}
                emissiveIntensity={isStudio ? 0.65 : 1.45}
              />
            </mesh>
          </group>
        ))}

        {/* Upper Elevator Header Beam & Crystal-Clear Panoramic Hoist Shaft Glass */}
        <mesh position={[0, 3.55, 0.65]} castShadow>
          <boxGeometry args={[4.24, 0.85, 1.66]} />
          <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1e293b'} roughness={0.3} metalness={0.32} />
        </mesh>
        {/* Clear Architectural Hoistway Glass Pane so Hoist Cables, Sheaves & Counterweight are VISIBLE! */}
        <mesh position={[0, 5.55, -0.14]}>
          <boxGeometry args={[2.28, 3.25, 0.06]} />
          <meshPhysicalMaterial
            color="#e0f2fe"
            transparent
            opacity={0.18}
            roughness={0.06}
            metalness={0.08}
          />
        </mesh>

        {/* Continuous Brushed-Steel Guide Rails (Cab Front Rails + Counterweight Rear Rails!) */}
        {[-0.95, 0.95].map((rx) => (
          <mesh key={`cabrail-${rx}`} position={[rx, coreCenterY, 0.55]}>
            <boxGeometry args={[0.07, coreHeight, 0.08]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.18} />
          </mesh>
        ))}
        {[-0.65, 0.65].map((rx) => (
          <mesh key={`cwrail-${rx}`} position={[rx, coreCenterY, 1.24]}>
            <boxGeometry args={[0.055, coreHeight, 0.055]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}

        {/* LIVE ATWOOD-MACHINE COUNTERWEIGHT BLOCK (Moves OPPOSITE to the Elevator Cab!) */}
        <group ref={counterweightRef} position={[0, 3.95, 1.24]}>
          <mesh castShadow>
            <boxGeometry args={[1.18, 1.28, 0.2]} />
            <meshStandardMaterial color="#334155" metalness={0.78} roughness={0.28} />
          </mesh>
          {/* Machined Brass/Amber Safety Balance Plates */}
          {[-0.36, 0, 0.36].map((py, i) => (
            <mesh key={i} position={[0, py, -0.11]}>
              <boxGeometry args={[1.04, 0.14, 0.03]} />
              <meshStandardMaterial color={metalAccentColor} metalness={0.85} roughness={0.2} />
            </mesh>
          ))}
        </group>

        {/* OVERHEAD TRACTION HOIST MOTOR & DUAL SPINNING SHEAVE PULLEYS (y = 6.75) */}
        <group position={[0, 6.75, 0.85]}>
          {/* Steel Machine Beam */}
          <mesh position={[0, 0.42, 0]}>
            <boxGeometry args={[2.35, 0.16, 1.05]} />
            <meshStandardMaterial color="#1e293b" metalness={0.82} roughness={0.24} />
          </mesh>
          {/* Traction Motor Drum */}
          <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.24, 0.24, 1.35, 20]} />
            <meshStandardMaterial color="#0f172a" metalness={0.75} roughness={0.3} />
          </mesh>
          {/* Left & Right Rotating Grooved Traction Sheave Pulleys */}
          <group ref={sheaveLeftRef} position={[-0.62, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.34, 0.34, 0.12, 24]} />
              <meshStandardMaterial color={metalAccentColor} metalness={0.88} roughness={0.18} />
            </mesh>
            {/* Visual Spoke Bar so Spinning Motion is Crystal Clear */}
            <mesh>
              <boxGeometry args={[0.14, 0.62, 0.07]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>
          <group ref={sheaveRightRef} position={[0.62, 0, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.34, 0.34, 0.12, 24]} />
              <meshStandardMaterial color={metalAccentColor} metalness={0.88} roughness={0.18} />
            </mesh>
            <mesh>
              <boxGeometry args={[0.14, 0.62, 0.07]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.9} roughness={0.15} />
            </mesh>
          </group>
        </group>

        {/* DYNAMIC TENSIONED BRAIDED STEEL HOIST CABLES (Front to Cab + Rear to Counterweight) */}
        <group ref={cableFrontGroupRef} position={[0, 4.9, 0.56]}>
          {[-0.66, -0.58, 0.58, 0.66].map((cx, idx) => (
            <mesh key={`fc-${idx}`} position={[cx, 0, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 1.0, 8]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} />
            </mesh>
          ))}
        </group>
        <group ref={cableRearGroupRef} position={[0, 5.4, 1.18]}>
          {[-0.62, 0.62].map((cx, idx) => (
            <mesh key={`rc-${idx}`} position={[cx, 0, 0]}>
              <cylinderGeometry args={[0.016, 0.016, 1.0, 8]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.22} />
            </mesh>
          ))}
        </group>

        {/* Panoramic Tinted Glass Back Wall of Shaft (so fjord light softly glows behind shaft!) */}
        <mesh position={[0, coreCenterY, 1.48]}>
          <boxGeometry args={[4.24, coreHeight, 0.14]} />
          <meshPhysicalMaterial
            color={isStudio ? '#cbd5e1' : '#1e293b'}
            transparent
            opacity={0.78}
            roughness={0.22}
          />
        </mesh>

        {/* =========================================================================== */}
        {/* MOVING PHYSICS-DRIVEN ELEVATOR CAB (Rides smoothly with Camera during lift!) */}
        {/* =========================================================================== */}
        <group ref={cabGroupRef} position={[0, 0, 0]}>
          {/* Cab Floor Deck */}
          <mesh position={[0, 0.04, 0.68]} receiveShadow>
            <boxGeometry args={[2.22, 0.08, 1.38]} />
            <meshStandardMaterial color="#1e293b" roughness={0.22} metalness={0.28} />
          </mesh>
          {/* Cab Panoramic Rear Mirror-Steel & Glass Panel */}
          <mesh position={[0, 1.56, 1.32]}>
            <boxGeometry args={[2.2, 3.02, 0.07]} />
            <meshPhysicalMaterial
              color={domainComplete ? '#d1fae5' : '#334155'}
              metalness={0.76}
              roughness={0.14}
              clearcoat={1}
            />
          </mesh>
          {/* Warm Timber Cab Side Walls */}
          {[-1.08, 1.08].map((sx) => (
            <mesh key={sx} position={[sx, 1.56, 0.68]}>
              <boxGeometry args={[0.06, 3.02, 1.3]} />
              <meshStandardMaterial color={trimWoodColor} roughness={0.42} />
            </mesh>
          ))}
          {/* Brushed Metallic Cab Handrail */}
          <mesh position={[0, 1.02, 1.22]}>
            <boxGeometry args={[1.95, 0.045, 0.045]} />
            <meshStandardMaterial color={metalAccentColor} metalness={0.86} roughness={0.18} />
          </mesh>
          {/* Luminous Sky-Light Cab Ceiling + Hoist Hitch Bracket */}
          <mesh position={[0, 3.04, 0.68]}>
            <boxGeometry args={[1.92, 0.06, 1.08]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={domainComplete ? '#a7f3d0' : '#fef3c7'}
              emissiveIntensity={domainComplete ? 1.45 : 0.7}
            />
          </mesh>
          <mesh position={[0, 3.12, 0.56]}>
            <boxGeometry args={[1.55, 0.1, 0.24]} />
            <meshStandardMaterial color="#475569" metalness={0.86} roughness={0.22} />
          </mesh>

          {/* Interior Illuminated Floor Selector Panel (Fl. 88 · 89 · 90 · 91) */}
          <group position={[1.02, 1.35, 0.36]}>
            <mesh>
              <boxGeometry args={[0.04, 0.66, 0.24]} />
              <meshStandardMaterial color="#0f172a" metalness={0.75} />
            </mesh>
            {[0.2, 0.07, -0.06, -0.19].map((by, idx) => {
              const btnFloor = 91 - idx;
              const isCurrent = btnFloor === currentFloorNum;
              const isPlayable = btnFloor <= 91;
              return (
                <mesh key={idx} position={[-0.025, by, 0]} rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[0.032, 0.032, 0.02, 12]} />
                  <meshStandardMaterial
                    color={isCurrent ? '#10b981' : isPlayable ? '#38bdf8' : '#475569'}
                    emissive={isCurrent ? '#10b981' : isPlayable ? '#0284c7' : '#1e293b'}
                    emissiveIntensity={isCurrent ? 1.8 : isPlayable ? 0.7 : 0.15}
                  />
                </mesh>
              );
            })}
          </group>

          {/* Inner Glass-Framed Cab Sliding Doors */}
          <mesh ref={cabLeftDoorRef} position={[-0.56, 1.54, 0.08]}>
            <boxGeometry args={[1.08, 2.98, 0.04]} />
            <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.26} roughness={0.08} />
          </mesh>
          <mesh ref={cabRightDoorRef} position={[0.56, 1.54, 0.08]}>
            <boxGeometry args={[1.08, 2.98, 0.04]} />
            <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.26} roughness={0.08} />
          </mesh>

          <pointLight
            position={[0, 2.35, 0.62]}
            intensity={domainComplete ? 1.8 : 0.9}
            distance={7.5}
            color={domainComplete ? '#6ee7b7' : '#fef3c7'}
          />
        </group>

        {/* Outer Brushed Steel & Glass-Inset Landing Doors (Auto-Open via Proximity!) */}
        <mesh ref={leftDoorRef} position={[-0.56, 1.54, -0.02]} castShadow>
          <boxGeometry args={[1.1, 3.04, 0.07]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.2} />
        </mesh>
        <mesh ref={rightDoorRef} position={[0.56, 1.54, -0.02]} castShadow>
          <boxGeometry args={[1.1, 3.04, 0.07]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.2} />
        </mesh>

        {/* Digital Key Progress Strip (5 LEDs facing North into the observatory) */}
        <group position={[0, 3.48, -0.22]}>
          <mesh>
            <boxGeometry args={[2.2, 0.34, 0.05]} />
            <meshStandardMaterial color="#0f172a" roughness={0.25} />
          </mesh>
          {[-0.8, -0.4, 0, 0.4, 0.8].map((lx, idx) => {
            const lit = idx < solvedCount;
            return (
              <mesh key={idx} position={[lx, 0, -0.035]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
                <meshStandardMaterial
                  color={lit ? '#10b981' : '#475569'}
                  emissive={lit ? '#10b981' : '#f59e0b'}
                  emissiveIntensity={lit ? 1.7 : 0.25}
                />
              </mesh>
            );
          })}
        </group>

        {/* Exterior Call Button Panel */}
        <mesh position={[-1.48, 1.35, -0.2]}>
          <boxGeometry args={[0.24, 0.44, 0.05]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} />
        </mesh>
        <mesh position={[-1.48, 1.42, -0.23]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.02, 12]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.6} />
        </mesh>
        <mesh position={[-1.48, 1.28, -0.23]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.048, 0.048, 0.02, 12]} />
          <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.4} />
        </mesh>

        {/* Floating Elevator Status Badge */}
        <Html position={[0, 4.22, -0.15]} center zIndexRange={[5, 0]}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleInteract();
            }}
            className={`rounded-full px-3 py-1 text-[10.5px] font-extrabold tracking-wide whitespace-nowrap shadow-lg border transition hover:scale-105 ${
              domainComplete
                ? 'bg-emerald-600 text-white border-emerald-300 animate-bounce'
                : 'bg-slate-900/92 text-sky-200 border-sky-400/50'
            }`}
          >
            {domainComplete
              ? `✨ ELEVATOR · FL. 88 / 89 / 90 / 91 · ${solvedCount}/5 KEYS`
              : `🛗 ELEVATOR (FL. 88 · 89 · 90 · 91) · STEP IN OR CLICK`}
          </button>
        </Html>
      </group>

      {/* ================================================================================= */}
      {/* 2. CONNECTED MULTI-STORY FLOATING STAIRCASE (WALKABLE PHYSICS ACROSS ALL FLOORS!) */}
      {/* ================================================================================= */}
      <group position={[9.2, floorY, 8.95]}>
        {/* Architectural Timber-Slat Stairwell Enclosure Wall (East side x = +1.72, rises seamlessly into Upper Floor Vestibule!) */}
        <group position={[1.72, (isFloor91 ? ceilingOffset : ceilingOffset + 3.55) / 2, 2.35]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[0.24, isFloor91 ? ceilingOffset : ceilingOffset + 3.55, 5.1]} />
            <meshStandardMaterial color={isStudio ? '#e2e8f0' : '#1e293b'} roughness={0.45} />
          </mesh>
          {[-2.0, -1.45, -0.9, -0.35, 0.2, 0.75, 1.3, 1.85].map((sz, i) => (
            <mesh key={`stslat-${i}`} position={[-0.14, 0, sz]}>
              <boxGeometry args={[0.08, (isFloor91 ? ceilingOffset : ceilingOffset + 3.55) - 0.1, 0.16]} />
              <meshStandardMaterial color={trimWoodColor} roughness={0.46} />
            </mesh>
          ))}
        </group>

        {/* ASCENDING STAIRCASE (Floors 88->89, 89->90, 90->91) OR DESCENDING SUMMIT STAIRS (Floor 91->90)! */}
        {!isFloor91 ? (
          <>
            {/* Twin Dark-Steel Stringer Spines climbing smoothly into the upper floor landing */}
            {[-0.58, 0.58].map((sx) => (
              <mesh key={`spine-${sx}`} position={[sx, 3.45, 2.18]} rotation={[-1.02, 0, 0]} castShadow>
                <boxGeometry args={[0.16, 0.24, 7.95]} />
                <meshStandardMaterial color="#1e293b" metalness={0.78} roughness={0.25} />
              </mesh>
            ))}

            {/* 18 Floating Timber Stair Treads matching exact floorPhysics.ts tread heights! */}
            {Array.from({ length: 18 }).map((_, i) => {
              const ty = 0.24 + i * 0.39;
              const tz = 0.25 + i * 0.24;
              return (
                <group key={i} position={[0, ty, tz]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[1.95, 0.085, 0.34]} />
                    <meshStandardMaterial color={treadColor} roughness={0.44} />
                  </mesh>
                  <mesh position={[0, -0.046, -0.15]}>
                    <boxGeometry args={[1.76, 0.015, 0.02]} />
                    <meshStandardMaterial
                      color="#fef3c7"
                      emissive={isFloor89 ? '#5eead4' : '#fde68a'}
                      emissiveIntensity={isStudio ? 0.38 : 1.15}
                    />
                  </mesh>
                </group>
              );
            })}

            {/* Left & Right Full-Flight Low-Iron Glass Banisters + Handrails */}
            {[-1.02, 1.02].map((gx) => (
              <group key={gx}>
                <mesh position={[gx, 4.02, 2.18]} rotation={[-1.02, 0, 0]}>
                  <boxGeometry args={[0.045, 1.05, 7.8]} />
                  <meshPhysicalMaterial
                    color={portalGlowColor}
                    transparent
                    opacity={0.22}
                    roughness={0.08}
                  />
                </mesh>
                <mesh position={[gx, 4.55, 2.18]} rotation={[-1.02, 0, 0]}>
                  <boxGeometry args={[0.075, 0.055, 7.85]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.2} />
                </mesh>
              </group>
            ))}

            {/* =========================================================================== */}
            {/* REAL ENCLOSED UPPER FLOOR LOBBY VESTIBULE & CONNECTED MEZZANINE SKYBRIDGE! */}
            {/* Always rendered in BOTH Walk Mode & Overview Mode — stairs NEVER lead to nothing! */}
            {/* =========================================================================== */}
            <group position={[0, ceilingOffset, 4.48]}>
              {/* 1. Continuous Upper Mezzanine Landing & Lobby Floor Slab (bridges Elevator Core <-> Top of Stairs) */}
              <mesh position={[-2.1, 0.08, 1.05]} castShadow receiveShadow>
                <boxGeometry args={[8.0, 0.24, 3.3]} />
                <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1e293b'} roughness={0.38} />
              </mesh>
              {/* Next-Floor Signature Wood Flooring Finish Visible Right Inside the Upper Lobby! */}
              <mesh position={[-2.1, 0.21, 1.1]} receiveShadow>
                <boxGeometry args={[7.8, 0.04, 3.1]} />
                <meshStandardMaterial color={nextFloorWoodColor} roughness={0.44} />
              </mesh>

              {/* 2. Low-Iron Glass Safety Balustrade Along the Mezzanine Skybridge Overlooking Main Floor */}
              <mesh position={[-3.85, 0.78, -0.54]}>
                <boxGeometry args={[4.3, 1.12, 0.05]} />
                <meshPhysicalMaterial color="#bae6fd" transparent opacity={0.28} roughness={0.06} />
              </mesh>
              <mesh position={[-3.85, 1.35, -0.54]}>
                <boxGeometry args={[4.35, 0.055, 0.08]} />
                <meshStandardMaterial color={metalAccentColor} metalness={0.85} roughness={0.2} />
              </mesh>

              {/* 3. Upper Floor Elevator Core Landing Doors (Connecting Mezzanine Directly to Lift Shaft!) */}
              <group position={[-4.4, 0.2, 0.25]}>
                <mesh position={[-0.56, 1.48, 0]}>
                  <boxGeometry args={[1.08, 2.92, 0.08]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.22} />
                </mesh>
                <mesh position={[0.56, 1.48, 0]}>
                  <boxGeometry args={[1.08, 2.92, 0.08]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.82} roughness={0.22} />
                </mesh>
                {/* Glowing Upper Floor Lift Indicator */}
                <mesh position={[0, 3.06, -0.06]}>
                  <boxGeometry args={[1.1, 0.22, 0.06]} />
                  <meshStandardMaterial
                    color="#0f172a"
                    emissive={nextFloorGlowColor}
                    emissiveIntensity={0.85}
                  />
                </mesh>
                {/* Solid Back Wall Behind Upper Mezzanine Walkway */}
                <mesh position={[0.4, 1.72, 2.38]}>
                  <boxGeometry args={[4.8, 3.44, 0.18]} />
                  <meshStandardMaterial color={nextFloorWallColor} roughness={0.55} />
                </mesh>
              </group>

              {/* 4. ENCLOSED ARCHITECTURAL UPPER FLOOR LOBBY VESTIBULE ROOM (ZERO EMPTY SKY!) */}
              <group position={[0, 0.2, 0]}>
                {/* Solid Back Feature Wall of Upper Lobby (z = +2.58) */}
                <mesh position={[0, 1.65, 2.58]} castShadow receiveShadow>
                  <boxGeometry args={[3.56, 3.35, 0.2]} />
                  <meshStandardMaterial color={nextFloorWallColor} roughness={0.5} />
                </mesh>
                {/* Exterior Architectural Anodized Slate Back Cladding (clean finish from outside/Overview) */}
                <mesh position={[0, 1.65, 2.7]}>
                  <boxGeometry args={[3.64, 3.4, 0.06]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.32} />
                </mesh>

                {/* Warm Next-Floor Acoustic Timber Slats Lining the Upper Lobby Feature Wall */}
                {[-1.35, -1.05, -0.75, -0.45, -0.15, 0.15, 0.45, 0.75, 1.05, 1.35].map((sx, idx) => (
                  <mesh key={`uv-slat-${idx}`} position={[sx, 1.65, 2.45]}>
                    <boxGeometry args={[0.11, 3.15, 0.06]} />
                    <meshStandardMaterial color={nextFloorWoodColor} roughness={0.44} />
                  </mesh>
                ))}

                {/* Illuminated Architectural Lobby Directory / Horizon Art Panel on Upper Back Wall */}
                <mesh position={[0, 1.78, 2.39]}>
                  <boxGeometry args={[1.65, 1.08, 0.06]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.65} roughness={0.24} />
                </mesh>
                <mesh position={[0, 1.78, 2.35]} rotation={[0, Math.PI, 0]}>
                  <planeGeometry args={[1.5, 0.92]} />
                  <meshStandardMaterial
                    color={nextFloorGlowColor}
                    emissive={nextFloorGlowColor}
                    emissiveIntensity={isStudio ? 0.55 : 0.95}
                    roughness={0.2}
                  />
                </mesh>

                {/* Subtle Sculpted Architectural Planter Inside the Upper Lobby so it feels Alive & Real! */}
                <group position={[1.15, 0, 1.92]}>
                  <mesh position={[0, 0.32, 0]} castShadow>
                    <cylinderGeometry args={[0.24, 0.2, 0.64, 14]} />
                    <meshStandardMaterial color="#334155" roughness={0.45} />
                  </mesh>
                  <mesh position={[0, 0.95, 0]}>
                    <cylinderGeometry args={[0.04, 0.055, 0.72, 8]} />
                    <meshStandardMaterial color="#5c4033" roughness={0.8} />
                  </mesh>
                  <mesh position={[0, 1.42, 0]}>
                    <dodecahedronGeometry args={[0.38, 1]} />
                    <meshStandardMaterial color="#2d6a4f" roughness={0.72} />
                  </mesh>
                </group>

                {/* Solid East & West Side Enclosure Walls of Upper Lobby Vestibule */}
                <mesh position={[1.72, 1.65, 1.25]} castShadow receiveShadow>
                  <boxGeometry args={[0.22, 3.35, 2.75]} />
                  <meshStandardMaterial color={nextFloorWallColor} roughness={0.48} />
                </mesh>
                <mesh position={[-1.72, 1.65, 1.25]} castShadow receiveShadow>
                  <boxGeometry args={[0.22, 3.35, 2.75]} />
                  <meshStandardMaterial color={nextFloorWallColor} roughness={0.48} />
                </mesh>

                {/* Warm Vertical Architectural Wall-Wash LED Sconces Inside the Upper Vestibule */}
                {[-1.58, 1.58].map((wx) => (
                  <mesh key={`sconce-${wx}`} position={[wx, 1.72, 1.35]}>
                    <boxGeometry args={[0.04, 2.35, 0.08]} />
                    <meshStandardMaterial
                      color="#fffbeb"
                      emissive={nextFloorGlowColor}
                      emissiveIntensity={1.35}
                    />
                  </mesh>
                ))}

                {/* Brushed-Metal Portal Frame & Transom Header Right at the Top of the Stairs (z = 0.08) */}
                <mesh position={[-1.34, 1.62, 0.08]}>
                  <boxGeometry args={[0.56, 3.24, 0.26]} />
                  <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1e293b'} metalness={0.55} roughness={0.3} />
                </mesh>
                <mesh position={[1.34, 1.62, 0.08]}>
                  <boxGeometry args={[0.56, 3.24, 0.26]} />
                  <meshStandardMaterial color={isStudio ? '#cbd5e1' : '#1e293b'} metalness={0.55} roughness={0.3} />
                </mesh>
                <mesh position={[0, 3.04, 0.08]}>
                  <boxGeometry args={[3.24, 0.56, 0.3]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.28} />
                </mesh>

                {/* Crisp 3D Procedural Architectural Header Sign: FLOOR 89 / 90 / 91 */}
                <mesh position={[0, 3.04, -0.09]} rotation={[0, Math.PI, 0]}>
                  <planeGeometry args={[2.55, 0.64]} />
                  <meshStandardMaterial
                    map={vestibuleSignTex}
                    emissiveMap={vestibuleSignTex}
                    emissive="#ffffff"
                    emissiveIntensity={isStudio ? 0.52 : 0.82}
                    roughness={0.22}
                  />
                </mesh>

                {/* Animated Twin Sliding Glass Upper Lobby Doors (Slide Wide Open Once Unlocked!) */}
                <mesh ref={upperLeftDoorRef} position={[-0.54, 1.38, 0.1]}>
                  <boxGeometry args={[1.04, 2.72, 0.06]} />
                  <meshPhysicalMaterial
                    color={stairsUnlocked ? '#e0f2fe' : portalGlowColor}
                    emissive={stairsUnlocked ? nextFloorGlowColor : '#f59e0b'}
                    emissiveIntensity={stairsUnlocked ? 0.16 : 0.34}
                    transparent
                    opacity={stairsUnlocked ? 0.26 : 0.48}
                    roughness={0.1}
                  />
                </mesh>
                <mesh ref={upperRightDoorRef} position={[0.54, 1.38, 0.1]}>
                  <boxGeometry args={[1.04, 2.72, 0.06]} />
                  <meshPhysicalMaterial
                    color={stairsUnlocked ? '#e0f2fe' : portalGlowColor}
                    emissive={stairsUnlocked ? nextFloorGlowColor : '#f59e0b'}
                    emissiveIntensity={stairsUnlocked ? 0.16 : 0.34}
                    transparent
                    opacity={stairsUnlocked ? 0.26 : 0.48}
                    roughness={0.1}
                  />
                </mesh>

                {/* Warm Upper Lobby Interior Ceiling Light & Point Light Shining Down the Stairwell Shaft! */}
                <mesh position={[0, 3.24, 1.32]}>
                  <boxGeometry args={[2.4, 0.05, 0.22]} />
                  <meshStandardMaterial color="#ffffff" emissive="#fef3c7" emissiveIntensity={1.65} />
                </mesh>
                <pointLight
                  position={[0, 2.55, 1.25]}
                  color={nextFloorGlowColor}
                  intensity={isStudio ? 1.45 : 2.35}
                  distance={12}
                />
              </group>

              {/* 5. Architectural Ceiling Canopy & Upper North Parapet Sealing the Entire Stairwell Gallery */}
              <mesh position={[-2.1, 3.55, -0.65]} castShadow>
                <boxGeometry args={[8.1, 0.26, 7.2]} />
                <meshStandardMaterial color={isStudio ? '#e2e8f0' : '#1b263b'} roughness={0.55} />
              </mesh>
              {/* Solid Upper-Floor North Gallery Wall Above the Stairwell Ceiling Cutout (zero sky leak!) */}
              <mesh position={[0, 1.78, -4.18]}>
                <boxGeometry args={[3.9, 3.55, 0.2]} />
                <meshStandardMaterial color={isStudio ? '#f1f5f9' : '#1b263b'} roughness={0.58} />
              </mesh>
              {/* Warm Recessed Ceiling Cove Light Bar Above the Stairwell Shaft */}
              <mesh position={[0, 3.4, -1.65]}>
                <boxGeometry args={[2.6, 0.04, 0.18]} />
                <meshStandardMaterial color="#ffffff" emissive="#fffbeb" emissiveIntensity={1.4} />
              </mesh>
            </group>
          </>
        ) : (
          /* FLOOR 91 STARLIGHT PENTHOUSE DESCENDING STAIRCASE (Walk smoothly DOWN to Floor 90 Foundry!) */
          <>
            {/* Descending Dark-Steel Stringer Spines plunging smoothly down to Floor 90 */}
            {[-0.58, 0.58].map((sx) => (
              <mesh key={`dspine-${sx}`} position={[sx, -3.1, 2.25]} rotation={[0.96, 0, 0]} castShadow>
                <boxGeometry args={[0.16, 0.24, 7.6]} />
                <meshStandardMaterial color="#27272a" metalness={0.82} roughness={0.24} />
              </mesh>
            ))}

            {/* 18 Floating Moon-Ash Treads descending into the Floor 90 Foundry Vestibule */}
            {Array.from({ length: 18 }).map((_, i) => {
              const ty = -0.18 - i * 0.34;
              const tz = 0.25 + i * 0.24;
              return (
                <group key={i} position={[0, ty, tz]}>
                  <mesh castShadow receiveShadow>
                    <boxGeometry args={[1.95, 0.085, 0.34]} />
                    <meshStandardMaterial color={treadColor} roughness={0.42} />
                  </mesh>
                  <mesh position={[0, -0.046, -0.15]}>
                    <boxGeometry args={[1.76, 0.015, 0.02]} />
                    <meshStandardMaterial color="#fed7aa" emissive="#f59e0b" emissiveIntensity={0.85} />
                  </mesh>
                </group>
              );
            })}

            {/* Safety Glass Guardrails along Descending Stairwell Opening */}
            {[-1.02, 1.02].map((gx) => (
              <group key={gx}>
                <mesh position={[gx, 0.6, 2.2]}>
                  <boxGeometry args={[0.045, 1.1, 4.4]} />
                  <meshPhysicalMaterial color="#fed7aa" transparent opacity={0.22} roughness={0.08} />
                </mesh>
                <mesh position={[gx, 1.15, 2.2]}>
                  <boxGeometry args={[0.075, 0.055, 4.45]} />
                  <meshStandardMaterial color="#c2743b" metalness={0.85} roughness={0.2} />
                </mesh>
              </group>
            ))}

            {/* REAL ENCLOSED FLOOR 90 FOUNDRY LOWER LOBBY VESTIBULE AT BOTTOM OF FLOOR 91 STAIRS! */}
            <group position={[0, -5.85, 4.48]}>
              {/* Basalt & Smoked-Oak Lower Landing Slab */}
              <mesh position={[0, -0.12, 0.9]} receiveShadow>
                <boxGeometry args={[3.56, 0.24, 3.2]} />
                <meshStandardMaterial color="#27272a" roughness={0.36} />
              </mesh>
              {/* Solid Back Cedar-Slat Wall */}
              <mesh position={[0, 1.55, 2.45]}>
                <boxGeometry args={[3.56, 3.3, 0.2]} />
                <meshStandardMaterial color="#261e1a" roughness={0.5} />
              </mesh>
              {[-1.3, -0.9, -0.5, -0.1, 0.3, 0.7, 1.1].map((sx, idx) => (
                <mesh key={`f90-slat-${idx}`} position={[sx, 1.55, 2.32]}>
                  <boxGeometry args={[0.12, 3.05, 0.06]} />
                  <meshStandardMaterial color="#7c4a27" roughness={0.44} />
                </mesh>
              ))}
              {/* Solid Side Enclosure Walls */}
              <mesh position={[1.7, 1.55, 1.15]}>
                <boxGeometry args={[0.2, 3.3, 2.7]} />
                <meshStandardMaterial color="#261e1a" roughness={0.5} />
              </mesh>
              <mesh position={[-1.7, 1.55, 1.15]}>
                <boxGeometry args={[0.2, 3.3, 2.7]} />
                <meshStandardMaterial color="#261e1a" roughness={0.5} />
              </mesh>
              {/* Lower Vestibule Roof & Brushed-Copper Header Sign */}
              <mesh position={[0, 3.22, 1.15]}>
                <boxGeometry args={[3.6, 0.22, 2.75]} />
                <meshStandardMaterial color="#18181b" roughness={0.5} />
              </mesh>
              <mesh position={[0, 2.86, -0.05]} rotation={[0, Math.PI, 0]}>
                <planeGeometry args={[2.5, 0.62]} />
                <meshStandardMaterial
                  map={vestibuleSignTex}
                  emissiveMap={vestibuleSignTex}
                  emissive="#ffffff"
                  emissiveIntensity={0.8}
                />
              </mesh>
              {/* Warm Foundry Copper Overhead Glow */}
              <mesh position={[0, 3.06, 1.2]}>
                <boxGeometry args={[2.2, 0.05, 0.18]} />
                <meshStandardMaterial color="#fef3c7" emissive="#f59e0b" emissiveIntensity={1.6} />
              </mesh>
              <pointLight position={[0, 2.2, 0.9]} color="#fbbf24" intensity={2.4} distance={11} />
            </group>
          </>
        )}

        {/* Smoothly Swinging Open Glass Entry Gate at Foot/Top of Stairs */}
        <group ref={stairGateRef} position={[-0.96, 0, 0.05]}>
          <mesh position={[0.96, 0.65, 0]}>
            <boxGeometry args={[1.88, 1.05, 0.05]} />
            <meshPhysicalMaterial
              color={portalGlowColor}
              emissive={portalGlowColor}
              emissiveIntensity={0.28}
              transparent
              opacity={0.18}
            />
          </mesh>
          <mesh position={[0.96, 1.18, 0]}>
            <boxGeometry args={[1.9, 0.05, 0.07]} />
            <meshStandardMaterial color={metalAccentColor} metalness={0.75} />
          </mesh>
        </group>

        <Html position={[0, 1.85, -0.05]} center zIndexRange={[5, 0]}>
          <div
            className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold whitespace-nowrap shadow border ${
              stairsUnlocked
                ? 'bg-emerald-600/95 text-white border-emerald-300'
                : 'bg-slate-900/92 text-amber-300 border-amber-500/50'
            }`}
          >
            {isFloor91
              ? `↓ Walk Down Stairs to Floor ${stairTargetFloor} (${stairTargetLabel})`
              : stairsUnlocked
              ? `↑ Walk Up Stairs to Floor ${stairTargetFloor} (${stairTargetLabel})`
              : `🔒 Stairs to Floor ${stairTargetFloor} · Solve 5/5 Cases (${solvedCount}/5)`}
          </div>
        </Html>
      </group>
    </group>
  );
}
