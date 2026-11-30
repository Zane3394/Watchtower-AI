import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { audioEngine } from '../../engine/audioEngine';
import {
  getStairPhysicsInfo,
  isInsideElevatorCab,
  isNearElevatorDoors,
  pushOutOfColliders,
  resolveFloorMovement,
} from '../../engine/floorPhysics';
import { getActiveChapters, NearbyInteractable, useWatchtowerStore } from '../../store/useWatchtowerStore';
import { elevatorPhysicsLive } from './ElevatorAndStairs';
import { getDeskBooksWorldPositions } from './LegalLibraryDesk';
import { milesLivePos } from './OfficeCompanions';

const DESK_BOOKS_WORLD = getDeskBooksWorldPositions();

const OVERVIEW_POS = new THREE.Vector3(0, 15.5, 23.5);
const OVERVIEW_TARGET = new THREE.Vector3(0, -0.4, 0.5);
const WALK_EYE_Y = 0.26;
const WALK_START_POS = new THREE.Vector3(0, WALK_EYE_Y, 10.6);
const LAW_DESK_POS = new THREE.Vector3(10.4, WALK_EYE_Y, 4.2);
const ELEVATOR_POS = new THREE.Vector3(4.8, WALK_EYE_Y, 12.6);
const ZANE_POS = new THREE.Vector3(-1.65, WALK_EYE_Y, 7.25);

const SENS_SCALE: Record<'low' | 'med' | 'high', number> = {
  low: 0.55,
  med: 1.0,
  high: 1.55,
};

function safeRequestLock(dom: HTMLElement) {
  if (!dom.requestPointerLock || document.pointerLockElement === dom) return;
  try {
    const maybePromise = dom.requestPointerLock() as unknown as Promise<void> | undefined;
    if (maybePromise && typeof maybePromise.catch === 'function') {
      maybePromise.catch(() => {});
    }
  } catch {
    // Gracefully ignore in restricted/embedded webviews
  }
}

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera, gl } = useThree();

  const cameraMode = useWatchtowerStore((s) => s.cameraMode);
  const walkTarget = useWatchtowerStore((s) => s.walkTarget);
  const walkToPoint = useWatchtowerStore((s) => s.walkToPoint);
  const setNearbyTarget = useWatchtowerStore((s) => s.setNearbyTarget);
  const setPointerLocked = useWatchtowerStore((s) => s.setPointerLocked);

  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const zaneIntroOpen = useWatchtowerStore((s) => s.zaneIntroOpen);
  const activeMissionModal = useWatchtowerStore((s) => s.activeMissionModal);
  const activeBook = useWatchtowerStore((s) => s.activeBook);
  const lastFeedback = useWatchtowerStore((s) => s.lastFeedback);
  const mapOpen = useWatchtowerStore((s) => s.mapOpen);
  const elevatorModalOpen = useWatchtowerStore((s) => s.elevatorModalOpen);
  const roleSwitchOpen = useWatchtowerStore((s) => s.roleSwitchOpen);
  const stairArrivalCue = useWatchtowerStore((s) => s.stairArrivalCue);
  const clearStairArrivalCue = useWatchtowerStore((s) => s.clearStairArrivalCue);

  // Target vs smoothed orientation for silky-smooth, zero-jitter 1:1 mouse-look
  const targetYawRef = useRef(0);
  const currentYawRef = useRef(0);
  const targetPitchRef = useRef(-0.04);
  const currentPitchRef = useRef(-0.04);

  // Real vertical gravity / damped-spring step physics state
  const verticalVelRef = useRef(0);
  const lastTreadIdxRef = useRef(-1);
  const stairPortalCooldownRef = useRef(0);

  const keysRef = useRef<Record<string, boolean>>({});
  const walkPhaseRef = useRef(0);
  const lastNearbyKeyRef = useRef<string>('none');
  const wasInsideCabRef = useRef(false);

  // When arriving on a new floor by physically walking up/down the stairs, emerge smoothly at the stairwell portal!
  useEffect(() => {
    if (!stairArrivalCue) return;
    camera.position.set(stairArrivalCue.x, WALK_EYE_Y, stairArrivalCue.z);
    targetYawRef.current = stairArrivalCue.yaw;
    currentYawRef.current = stairArrivalCue.yaw;
    targetPitchRef.current = -0.03;
    currentPitchRef.current = -0.03;
    verticalVelRef.current = 0;
    lastTreadIdxRef.current = -1;
    stairPortalCooldownRef.current = 1.6;
    clearStairArrivalCue();
  }, [stairArrivalCue, camera, clearStairArrivalCue]);

  // Auto-release pointer lock whenever any modal/dialog opens so clicking buttons is effortless
  useEffect(() => {
    const modalOpen =
      !hasStarted ||
      zaneIntroOpen ||
      activeMissionModal ||
      activeBook !== null ||
      lastFeedback !== null ||
      mapOpen ||
      elevatorModalOpen ||
      roleSwitchOpen;
    if (modalOpen && document.pointerLockElement === gl.domElement) {
      document.exitPointerLock();
    }
  }, [hasStarted, zaneIntroOpen, activeMissionModal, activeBook, lastFeedback, mapOpen, elevatorModalOpen, roleSwitchOpen, gl]);

  // Listen for explicit lock/toggle requests from HUD & Welcome button
  useEffect(() => {
    const onLock = () => {
      const st = useWatchtowerStore.getState();
      if (st.cameraMode === 'walk') {
        safeRequestLock(gl.domElement);
      }
    };
    const onToggle = () => {
      const dom = gl.domElement;
      if (document.pointerLockElement === dom) {
        document.exitPointerLock();
      } else {
        safeRequestLock(dom);
      }
    };
    window.addEventListener('watchtower-lock-fps', onLock);
    window.addEventListener('watchtower-toggle-fps-lock', onToggle);
    return () => {
      window.removeEventListener('watchtower-lock-fps', onLock);
      window.removeEventListener('watchtower-toggle-fps-lock', onToggle);
    };
  }, [gl]);

  // Switch cleanly between Walk Mode and Overview Mode
  useEffect(() => {
    if (cameraMode === 'walk') {
      if (camera.position.y > 4.0) {
        camera.position.copy(WALK_START_POS);
        targetYawRef.current = 0;
        currentYawRef.current = 0;
        targetPitchRef.current = -0.04;
        currentPitchRef.current = -0.04;
      }
    } else {
      if (document.pointerLockElement === gl.domElement) {
        document.exitPointerLock();
      }
      camera.position.copy(OVERVIEW_POS);
      if (controlsRef.current) {
        controlsRef.current.target.copy(OVERVIEW_TARGET);
        controlsRef.current.update();
      }
    }
  }, [cameraMode, camera, gl]);

  // Keyboard: WASD walk, ArrowUp/Down walk, ArrowLeft/Right smooth turn, E interact, L toggle lock
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      const st = useWatchtowerStore.getState();
      if (!st.hasStarted) return;

      const k = e.key.toLowerCase();
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
        keysRef.current[k] = true;
        if (st.walkTarget) st.walkToPoint(null);
      }

      if (k === 'l' && st.cameraMode === 'walk') {
        const uiBlocking =
          st.activeMissionModal ||
          st.activeBook !== null ||
          st.lastFeedback !== null ||
          st.mapOpen ||
          st.elevatorModalOpen ||
          st.roleSwitchOpen;
        if (!uiBlocking) {
          window.dispatchEvent(new Event('watchtower-toggle-fps-lock'));
        }
      }

      if (
        k === 'e' &&
        !st.zaneIntroOpen &&
        !st.activeMissionModal &&
        !st.activeBook &&
        !st.elevatorModalOpen &&
        !st.roleSwitchOpen &&
        !st.elevatorRide
      ) {
        if (st.nearbyTarget?.type === 'miles') {
          window.dispatchEvent(new Event('watchtower-pet-miles'));
          return;
        }
        if (document.pointerLockElement === gl.domElement) {
          document.exitPointerLock();
        }
        if (st.nearbyTarget?.type === 'zone' && !st.nearbyTarget.locked) {
          if (typeof st.nearbyTarget.chapterIndex === 'number') {
            useWatchtowerStore.setState({ currentChapterIndex: st.nearbyTarget.chapterIndex });
          }
          st.setActiveMissionModal(true);
        } else if (st.nearbyTarget?.type === 'book' && st.nearbyTarget.bookId) {
          st.setActiveBook(st.nearbyTarget.bookId);
        } else if (st.nearbyTarget?.type === 'desk') {
          st.setActiveBook('eu-ai-act');
        } else if (st.nearbyTarget?.type === 'elevator') {
          st.setElevatorModalOpen(true);
        } else if (st.nearbyTarget?.type === 'zane') {
          st.setZaneIntroOpen(true);
        }
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };

    const onWindowBlur = () => {
      keysRef.current = {};
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('blur', onWindowBlur);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [gl]);

  // Fixed-to-Screen Pointer Lock 360° Mouse Look
  useEffect(() => {
    const dom = gl.domElement;

    const onPointerLockChange = () => {
      setPointerLocked(document.pointerLockElement === dom);
    };

    const onMouseMove = (e: MouseEvent) => {
      const st = useWatchtowerStore.getState();
      if (st.cameraMode !== 'walk' || !st.hasStarted) return;

      const uiBlocking =
        st.zaneIntroOpen ||
        st.activeMissionModal ||
        st.activeBook !== null ||
        st.lastFeedback !== null ||
        st.mapOpen ||
        st.elevatorModalOpen ||
        st.roleSwitchOpen;
      if (uiBlocking) return;

      if (document.pointerLockElement !== dom) return;

      const sens = SENS_SCALE[st.mouseSensitivity];
      const mx = Math.max(-75, Math.min(75, e.movementX));
      const my = Math.max(-75, Math.min(75, e.movementY));

      targetYawRef.current -= mx * 0.0018 * sens;
      // Allow tilting head higher upward (+0.95 rad) on Floor 91 to gaze straight up through the Starlight Glass Dome!
      const maxPitchUp = st.activeDomain === 4 ? 0.95 : 0.65;
      targetPitchRef.current = Math.max(-0.55, Math.min(maxPitchUp, targetPitchRef.current - my * 0.0015 * sens));
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.target !== dom) return;
      const st = useWatchtowerStore.getState();
      if (st.cameraMode !== 'walk' || !st.hasStarted) return;

      const uiBlocking =
        st.zaneIntroOpen ||
        st.activeMissionModal ||
        st.activeBook !== null ||
        st.lastFeedback !== null ||
        st.mapOpen ||
        st.elevatorModalOpen ||
        st.roleSwitchOpen;
      if (uiBlocking) return;

      // Cancel any automated walk target so clicking to lock mouse NEVER moves the player forward!
      if (st.walkTarget) st.walkToPoint(null);

      if (document.pointerLockElement !== dom) {
        safeRequestLock(dom);
      }
    };

    const onContextMenu = (e: MouseEvent) => {
      if (e.target === dom && useWatchtowerStore.getState().cameraMode === 'walk') {
        e.preventDefault();
      }
    };

    document.addEventListener('pointerlockchange', onPointerLockChange);
    window.addEventListener('mousemove', onMouseMove);
    dom.addEventListener('mousedown', onMouseDown);
    dom.addEventListener('contextmenu', onContextMenu);

    return () => {
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('mousemove', onMouseMove);
      dom.removeEventListener('mousedown', onMouseDown);
      dom.removeEventListener('contextmenu', onContextMenu);
    };
  }, [gl, setPointerLocked]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.08);
    const st = useWatchtowerStore.getState();

    // Gentle scenic slow drift on Welcome / Hello screen
    if (!st.hasStarted) {
      const t = state.clock.getElapsedTime() * 0.12;
      camera.position.set(Math.sin(t) * 5.2, 1.35, 11.4 + Math.cos(t) * 1.4);
      camera.lookAt(0, -0.1, -2.5);
      return;
    }

    if (cameraMode !== 'walk') return;

    // =========================================================================
    // 1. REAL PHYSICS-DRIVEN PANORAMIC GLASS ELEVATOR RIDE KINEMATICS!
    // =========================================================================
    if (st.elevatorRide) {
      const ride = st.elevatorRide;
      const elapsed = performance.now() - ride.startTimeMs;
      const t = Math.max(0, Math.min(1, elapsed / ride.durationMs));
      const dir: 1 | -1 = ride.toFloor > ride.fromFloor ? 1 : -1;
      const travelHalf = 3.65; // half-story displacement across floor slab

      elevatorPhysicsLive.inTransit = true;
      elevatorPhysicsLive.direction = dir;

      let cabY = 0;
      let velY = 0;
      let doorRatio = 0;

      if (t < 0.16) {
        // Phase A: Step into glass cab & doors smoothly close
        const u = t / 0.16;
        doorRatio = 1 - u;
        cabY = 0;
        velY = 0;
      } else if (t < 0.84) {
        // Phase B: S-Curve Smoothstep Trapezoidal Hoist Acceleration -> Cruise -> Deceleration
        const u = (t - 0.16) / 0.68;
        const s = u * u * (3 - 2 * u); // 0 -> 1 smoothstep
        const dsdt = (6 * u * (1 - u)) / ((ride.durationMs * 0.68) / 1000); // instantaneous normalized velocity

        if (u < 0.5) {
          cabY = dir * (s * 2) * travelHalf;
        } else {
          if (!ride.swappedFloor) {
            st.completeElevatorFloorSwap();
          }
          cabY = -dir * (1 - (s - 0.5) * 2) * travelHalf;
        }
        velY = dir * dsdt * travelHalf * 2;
        doorRatio = 0;
      } else {
        // Phase C: Realistic Damped Suspension Cable Spring Settle + Doors Glide Open!
        if (!ride.swappedFloor) {
          st.completeElevatorFloorSwap();
        }
        const settleU = (t - 0.84) / 0.16;
        cabY = dir * Math.sin(settleU * Math.PI * 2.2) * Math.exp(-settleU * 4.8) * 0.048;
        velY = 0;
        doorRatio = Math.min(1, settleU * 1.15);
      }

      elevatorPhysicsLive.cabOffsetY = cabY;
      elevatorPhysicsLive.velocityY = velY;
      elevatorPhysicsLive.doorOpenRatio = doorRatio;
      elevatorPhysicsLive.displayFloor =
        87 + (t < 0.5 ? ride.fromFloor : ride.toFloor);

      // Smoothly position rider inside the panoramic glass cab looking straight out at the Nordic Fjord!
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, 4.8, Math.min(1, dt * 10));
      camera.position.z = THREE.MathUtils.lerp(camera.position.z, 12.68, Math.min(1, dt * 10));
      camera.position.y = WALK_EYE_Y + cabY;

      const yawDiff = ((0 - targetYawRef.current + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      targetYawRef.current += yawDiff * Math.min(1, dt * 7);
      targetPitchRef.current = THREE.MathUtils.lerp(targetPitchRef.current, -0.02, Math.min(1, dt * 7));
      currentYawRef.current = THREE.MathUtils.lerp(currentYawRef.current, targetYawRef.current, Math.min(1, dt * 12));
      currentPitchRef.current = THREE.MathUtils.lerp(currentPitchRef.current, targetPitchRef.current, Math.min(1, dt * 12));

      camera.rotation.order = 'YXZ';
      camera.rotation.y = currentYawRef.current;
      camera.rotation.x = currentPitchRef.current;
      camera.rotation.z = 0;

      if (t >= 1) {
        elevatorPhysicsLive.cabOffsetY = 0;
        elevatorPhysicsLive.velocityY = 0;
        elevatorPhysicsLive.doorOpenRatio = 1;
        elevatorPhysicsLive.inTransit = false;
        elevatorPhysicsLive.direction = 0;
        // Prevent auto-reopening the elevator modal while stepping out of the cab upon arrival!
        wasInsideCabRef.current = true;
        st.finishElevatorRide();
      }
      return;
    }

    // Idle elevator physics state when not riding
    elevatorPhysicsLive.inTransit = false;
    elevatorPhysicsLive.cabOffsetY = THREE.MathUtils.lerp(elevatorPhysicsLive.cabOffsetY, 0, Math.min(1, dt * 8));
    elevatorPhysicsLive.velocityY = 0;
    elevatorPhysicsLive.displayFloor = 87 + st.activeDomain;
    elevatorPhysicsLive.playerNearElevator = isNearElevatorDoors(camera.position.x, camera.position.z);

    if (stairPortalCooldownRef.current > 0) {
      stairPortalCooldownRef.current = Math.max(0, stairPortalCooldownRef.current - dt);
    }

    const uiBlocking =
      st.zaneIntroOpen ||
      st.activeMissionModal ||
      st.activeBook !== null ||
      st.lastFeedback !== null ||
      st.mapOpen ||
      st.elevatorModalOpen ||
      st.roleSwitchOpen;
    const sens = SENS_SCALE[st.mouseSensitivity];
    const keys = keysRef.current;

    // Movement input
    const forwardInput = !uiBlocking
      ? (keys['w'] || keys['arrowup'] ? 1 : 0) - (keys['s'] || keys['arrowdown'] ? 1 : 0)
      : 0;
    const strafeInput = !uiBlocking ? (keys['d'] ? 1 : 0) - (keys['a'] ? 1 : 0) : 0;

    // Keyboard smooth turning with Left/Right Arrows
    if (!uiBlocking) {
      const arrowTurn = (keys['arrowleft'] ? 1 : 0) - (keys['arrowright'] ? 1 : 0);
      if (arrowTurn !== 0) {
        targetYawRef.current += arrowTurn * 1.55 * sens * dt;
      }
    }

    let isMoving = false;

    // Slightly calmer uphill climbing speed on stairs for physical realism
    const stairsLocked = st.activeDomain < 4 && st.activeDomain >= st.maxUnlockedFloor;
    const preStairInfo = getStairPhysicsInfo(camera.position.x, camera.position.z, st.activeDomain, st.maxUnlockedFloor);

    if (forwardInput !== 0 || strafeInput !== 0) {
      isMoving = true;
      const moveSpeed = preStairInfo.onStairs ? 4.3 : 6.0;
      const speed = moveSpeed * dt;
      const sinY = Math.sin(currentYawRef.current);
      const cosY = Math.cos(currentYawRef.current);

      const desiredX = camera.position.x + (-sinY * forwardInput + cosY * strafeInput) * speed;
      const desiredZ = camera.position.z + (-cosY * forwardInput - sinY * strafeInput) * speed;

      const resolved = resolveFloorMovement(
        camera.position.x,
        camera.position.z,
        desiredX,
        desiredZ,
        stairsLocked
      );
      camera.position.x = resolved.x;
      camera.position.z = resolved.z;
    } else if (walkTarget) {
      const dest = new THREE.Vector3(walkTarget.x, WALK_EYE_Y, walkTarget.z);
      const dist = Math.hypot(dest.x - camera.position.x, dest.z - camera.position.z);

      const lookDx = walkTarget.lookX - camera.position.x;
      const lookDz = walkTarget.lookZ - camera.position.z;
      const lookDy = walkTarget.lookY - WALK_EYE_Y;
      const horizDist = Math.max(0.25, Math.hypot(lookDx, lookDz));
      const destYaw = Math.atan2(-lookDx, -lookDz);
      const destPitch = Math.max(-0.38, Math.min(0.35, Math.atan2(lookDy, horizDist)));

      const yawDiff = ((destYaw - targetYawRef.current + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      targetYawRef.current += yawDiff * Math.min(1, dt * 6.5);
      targetPitchRef.current = THREE.MathUtils.lerp(targetPitchRef.current, destPitch, Math.min(1, dt * 6.5));

      if (dist > 0.16) {
        isMoving = true;
        const step = Math.min(dist, 7.6 * dt);
        camera.position.x += ((dest.x - camera.position.x) / dist) * step;
        camera.position.z += ((dest.z - camera.position.z) / dist) * step;
      } else {
        walkToPoint(null);
      }
    } else {
      // Anti-stuck safeguard: if ever overlapping a desk/partition (e.g., cancelled auto-walk), smoothly free player!
      const safePos = pushOutOfColliders(camera.position.x, camera.position.z, stairsLocked);
      camera.position.x = safePos.x;
      camera.position.z = safePos.z;
    }

    // Silky exponential damping on camera rotation
    const smooth = 1 - Math.exp(-16 * dt);
    currentYawRef.current += (targetYawRef.current - currentYawRef.current) * smooth;
    currentPitchRef.current += (targetPitchRef.current - currentPitchRef.current) * smooth;

    // =========================================================================
    // 2. TRUE STEPPED-TREAD STAIRCASE GRAVITY & SPRING PHYSICS + FLOOR PORTAL!
    // =========================================================================
    const stairInfo = getStairPhysicsInfo(
      camera.position.x,
      camera.position.z,
      st.activeDomain,
      st.maxUnlockedFloor
    );

    if (stairInfo.onStairs && stairInfo.treadIndex !== lastTreadIdxRef.current) {
      if (lastTreadIdxRef.current !== -1) {
        const climbingUp =
          (stairInfo.slopeDirection === 'up' && stairInfo.treadIndex > lastTreadIdxRef.current) ||
          (stairInfo.slopeDirection === 'down' && stairInfo.treadIndex < lastTreadIdxRef.current);
        audioEngine.playStairFootstep(climbingUp);
        // Subtle tactile upward step impulse when stepping onto a higher oak tread
        verticalVelRef.current += climbingUp ? 0.55 : -0.35;
      }
      lastTreadIdxRef.current = stairInfo.treadIndex;
    } else if (!stairInfo.onStairs) {
      lastTreadIdxRef.current = -1;
    }

    // Walking physically all the way through the upper/lower connected stairwell portal switches floors seamlessly!
    if (stairInfo.portalTargetFloor && stairPortalCooldownRef.current <= 0) {
      stairPortalCooldownRef.current = 1.8;
      st.enterFloor(stairInfo.portalTargetFloor, 'stairs');
      return;
    }

    // Footstep bob + damped spring-gravity settling onto floor or oak stair tread
    if (isMoving) {
      walkPhaseRef.current += dt * (stairInfo.onStairs ? 10.5 : 9.5);
      if (!stairInfo.onStairs) audioEngine.playFootstep();
    }
    const bob = isMoving ? Math.sin(walkPhaseRef.current) * (stairInfo.onStairs ? 0.032 : 0.042) : 0;
    const targetEyeY = stairInfo.groundEyeY + bob;

    // Real critically-damped vertical spring-gravity solver (k = 120, c = 20)
    const springK = 125;
    const dampingC = 21;
    const accelY = (targetEyeY - camera.position.y) * springK - verticalVelRef.current * dampingC;
    verticalVelRef.current += accelY * dt;
    camera.position.y += verticalVelRef.current * dt;

    // Stepping physically inside the open panoramic Elevator cab opens the Floor Selector Panel!
    const insideCab = isInsideElevatorCab(camera.position.x, camera.position.z);
    if (insideCab && !wasInsideCabRef.current && !st.elevatorModalOpen) {
      st.setElevatorModalOpen(true);
    }
    wasInsideCabRef.current = insideCab;

    camera.rotation.order = 'YXZ';
    camera.rotation.y = currentYawRef.current;
    camera.rotation.x = currentPitchRef.current;
    camera.rotation.z = 0;

    // =========================================================================
    // 3. PROXIMITY DETECTION ACROSS ALL ZONES, LAW BOOKS, ELEVATOR, ZANE & MILES
    // =========================================================================
    let closestKey = 'none';
    let closestDist = 5.4;
    let nextNearby: NearbyInteractable | null = null;

    const activeChapters = getActiveChapters(st.activeDomain, st.difficultyMode, st.userRole);
    const domainRoman =
      st.activeDomain === 4
        ? 'Domain IV'
        : st.activeDomain === 3
        ? 'Domain III'
        : st.activeDomain === 2
        ? 'Domain II'
        : 'Domain I';
    activeChapters.forEach((ch, idx) => {
      const d = Math.hypot(camera.position.x - ch.beaconPos[0], camera.position.z - ch.beaconPos[2]);
      if (d < closestDist) {
        closestDist = d;
        const isLocked = !st.zaneBriefed || idx > st.highestUnlockedIndex;
        closestKey = `zone:${st.activeDomain}:${ch.zoneId}:${isLocked ? 'L' : 'U'}:${st.zaneBriefed ? 'B' : 'N'}`;
        nextNearby = {
          type: 'zone',
          zoneId: ch.zoneId,
          chapterIndex: idx,
          locked: isLocked,
          label: `Step ${ch.stepNumber}: ${ch.zoneName}`,
          actionHint: !st.zaneBriefed
            ? 'Talk to Zane First to Unlock Floor Briefing'
            : isLocked
            ? `Locked — Solve Step ${st.highestUnlockedIndex + 1} First`
            : st.solvedChapters[ch.id]
            ? 'Review Solved Case'
            : `Solve ${domainRoman} Case`,
        };
      }
    });

    // Closest Law Book on the Reference Desk
    const deskDist = Math.hypot(camera.position.x - LAW_DESK_POS.x, camera.position.z - LAW_DESK_POS.z);
    if (deskDist < Math.min(closestDist, 4.4)) {
      let bestBook = DESK_BOOKS_WORLD[0];
      let bestBookDist = Infinity;
      for (const b of DESK_BOOKS_WORLD) {
        const bd = Math.hypot(camera.position.x - b.x, camera.position.z - b.z);
        if (bd < bestBookDist) {
          bestBookDist = bd;
          bestBook = b;
        }
      }
      closestDist = deskDist;
      closestKey = `book:${bestBook.bookId}`;
      nextNearby = {
        type: 'book',
        bookId: bestBook.bookId,
        label: `Law Book: ${bestBook.title}`,
        actionHint: `Read ${bestBook.title}`,
      };
    }

    const elevDist = Math.hypot(camera.position.x - ELEVATOR_POS.x, camera.position.z - ELEVATOR_POS.z);
    if (elevDist < Math.min(closestDist, 4.6)) {
      closestDist = elevDist;
      closestKey = `elevator:${st.activeDomain}`;
      nextNearby = {
        type: 'elevator',
        label: 'Panoramic Elevator (Fl. 88 · 89 · 90 · 91)',
        actionHint: 'Select Floor & Ride Lift',
      };
    }

    const zaneDist = Math.hypot(camera.position.x - ZANE_POS.x, camera.position.z - ZANE_POS.z);
    if (zaneDist < Math.min(closestDist, 3.6)) {
      closestDist = zaneDist;
      closestKey = 'zane';
      nextNearby = {
        type: 'zane',
        label: 'Zane (Watchtower Host)',
        actionHint: 'Talk to Zane',
      };
    }

    const milesDist = Math.hypot(camera.position.x - milesLivePos.x, camera.position.z - milesLivePos.z);
    if (milesDist < Math.min(closestDist, 3.2)) {
      closestKey = 'miles';
      nextNearby = {
        type: 'miles',
        label: '🐈‍⬛ Miles (Zane’s Cat)',
        actionHint: 'Pet Miles',
      };
    }

    if (closestKey !== lastNearbyKeyRef.current) {
      lastNearbyKeyRef.current = closestKey;
      setNearbyTarget(nextNearby);
    }
  });

  if (cameraMode === 'walk') return null;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      minDistance={6}
      maxDistance={46}
      maxPolarAngle={Math.PI / 2 - 0.05}
      minPolarAngle={0.2}
    />
  );
}
