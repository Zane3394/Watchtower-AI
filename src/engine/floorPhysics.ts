export interface BoxCollider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

const PLAYER_RADIUS = 0.36;

// Solid architectural furniture, partitions, elevator frame, and staircase banisters shared across Observatory floors
const OBSERVATORY_COLLIDERS: BoxCollider[] = [
  // Reception Desk + Slat Wall
  { minX: -6.7, maxX: -2.9, minZ: 9.4, maxZ: 11.4 },
  // Central Table / Vault / Foundry Plinth
  { minX: -3.25, maxX: 3.25, minZ: -5.05, maxZ: -2.55 },
  // Central Glass Side Partitions
  { minX: -4.72, maxX: -4.28, minZ: -6.15, maxZ: -1.45 },
  { minX: 4.28, maxX: 4.72, minZ: -6.15, maxZ: -1.45 },
  // West Wing Workstations
  { minX: -12.95, maxX: -11.45, minZ: -4.6, maxZ: 0.35 },
  // West Wing Sofa & Coffee Table / Lab Bench
  { minX: -14.1, maxX: -12.7, minZ: 1.25, maxZ: 5.15 },
  { minX: -11.75, maxX: -9.85, minZ: 1.65, maxZ: 3.15 },
  // Coffee / Tea / Espresso Bar Counter
  { minX: -15.2, maxX: -11.6, minZ: 8.65, maxZ: 9.8 },
  // Legal Library Walnut Desk & Executive Bookcase
  { minX: 8.75, maxX: 12.1, minZ: 3.1, maxZ: 5.35 },
  { minX: 13.75, maxX: 14.75, minZ: 2.75, maxZ: 6.45 },
  // East-North Workstation & Pedestal
  { minX: 12.05, maxX: 13.55, minZ: -1.55, maxZ: 0.55 },
  { minX: 9.15, maxX: 11.65, minZ: -5.85, maxZ: -3.35 },
  // North Gate Side Pillars (leaves center walkthrough open!)
  { minX: -5.75, maxX: -5.15, minZ: -7.55, maxZ: -6.85 },
  { minX: -3.25, maxX: -2.65, minZ: -7.55, maxZ: -6.85 },
  // Executive Elevator Bank Left Pillar, Right Pillar, Back Cab Wall
  // (Doors slide open automatically via proximity physics so players can always walk into the cab!)
  { minX: 2.75, maxX: 3.65, minZ: 11.75, maxZ: 13.85 },
  { minX: 5.95, maxX: 6.85, minZ: 11.75, maxZ: 13.85 },
  { minX: 3.4, maxX: 6.2, minZ: 13.45, maxZ: 14.05 },
  // Floating Oak & Glass Staircase Side Banisters + East Slat Enclosure Wall (x = 8.1..11.1, z = 8.9..13.85)
  { minX: 7.95, maxX: 8.22, minZ: 8.9, maxZ: 13.85 },
  { minX: 10.22, maxX: 11.15, minZ: 8.9, maxZ: 13.85 },
  // Indoor Water Basin / Hearth Sanctuary (North-East Window)
  { minX: 4.95, maxX: 7.85, minZ: -10.55, maxZ: -8.65 },
  // West Wing Lounge Hearth Bench
  { minX: -16.65, maxX: -15.45, minZ: 1.55, maxZ: 4.85 },
  // Live 3D Telemetry Wall Display (North-West Gallery)
  { minX: -10.5, maxX: -7.1, minZ: -9.6, maxZ: -8.0 },
  // Stairwell Botanical Planter Trough
  { minX: 7.05, maxX: 7.85, minZ: 9.4, maxZ: 11.8 },
];

const STAIR_LOCK_GATE: BoxCollider = { minX: 8.15, maxX: 10.25, minZ: 8.85, maxZ: 9.25 };

function hitsAnyCollider(x: number, z: number, stairsLocked: boolean): boolean {
  // Keep cleanly inside Observatory glass curtain-wall perimeter (allows stepping cleanly to z=13.4 inside stairs & lift!)
  if (x < -16.7 || x > 16.7 || z < -10.9 || z > 13.42) return true;

  // Solid Glass Security Turnstile Gate at foot of ascending stairs until all 5 scenarios on this floor are solved!
  if (
    stairsLocked &&
    x + PLAYER_RADIUS > STAIR_LOCK_GATE.minX &&
    x - PLAYER_RADIUS < STAIR_LOCK_GATE.maxX &&
    z + PLAYER_RADIUS > STAIR_LOCK_GATE.minZ &&
    z - PLAYER_RADIUS < STAIR_LOCK_GATE.maxZ
  ) {
    return true;
  }

  for (const box of OBSERVATORY_COLLIDERS) {
    if (
      x + PLAYER_RADIUS > box.minX &&
      x - PLAYER_RADIUS < box.maxX &&
      z + PLAYER_RADIUS > box.minZ &&
      z - PLAYER_RADIUS < box.maxZ
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Guaranteed anti-stuck solver: if the player ever ends up overlapping a desk, partition, or gate
 * (e.g., after cancelling an auto-walk mid-path), ejects cleanly along the shortest escape axis!
 */
export function pushOutOfColliders(
  x: number,
  z: number,
  stairsLocked = false
): { x: number; z: number } {
  let px = Math.max(-16.65, Math.min(16.65, x));
  let pz = Math.max(-10.85, Math.min(13.38, z));

  const boxes = stairsLocked ? [...OBSERVATORY_COLLIDERS, STAIR_LOCK_GATE] : OBSERVATORY_COLLIDERS;
  const eps = 0.02;

  for (let pass = 0; pass < 4; pass++) {
    let pushed = false;
    for (const box of boxes) {
      const minX = box.minX - PLAYER_RADIUS;
      const maxX = box.maxX + PLAYER_RADIUS;
      const minZ = box.minZ - PLAYER_RADIUS;
      const maxZ = box.maxZ + PLAYER_RADIUS;

      if (px > minX && px < maxX && pz > minZ && pz < maxZ) {
        const dLeft = px - minX;
        const dRight = maxX - px;
        const dNorth = pz - minZ;
        const dSouth = maxZ - pz;
        const minD = Math.min(dLeft, dRight, dNorth, dSouth);

        if (minD === dLeft) px = minX - eps;
        else if (minD === dRight) px = maxX + eps;
        else if (minD === dNorth) pz = minZ - eps;
        else pz = maxZ + eps;

        px = Math.max(-16.65, Math.min(16.65, px));
        pz = Math.max(-10.85, Math.min(13.38, pz));
        pushed = true;
      }
    }
    if (!pushed) break;
  }

  return { x: px, z: pz };
}

/** Smooth axis-separated movement collision with automatic anti-stuck push-out */
export function resolveFloorMovement(
  curX: number,
  curZ: number,
  nextX: number,
  nextZ: number,
  stairsLocked = false
): { x: number; z: number } {
  const safeStart = pushOutOfColliders(curX, curZ, stairsLocked);
  const dx = nextX - curX;
  const dz = nextZ - curZ;

  let finalX = safeStart.x;
  let finalZ = safeStart.z;

  if (!hitsAnyCollider(safeStart.x + dx, finalZ, stairsLocked)) {
    finalX = safeStart.x + dx;
  }
  if (!hitsAnyCollider(finalX, safeStart.z + dz, stairsLocked)) {
    finalZ = safeStart.z + dz;
  }
  return { x: finalX, z: finalZ };
}

export interface StairPhysicsSample {
  groundEyeY: number;
  onStairs: boolean;
  treadIndex: number;
  slopeDirection: 'up' | 'down' | 'flat';
  /** Triggered when player physically walks all the way onto the upper or lower connecting landing portal */
  portalTargetFloor: 1 | 2 | 3 | 4 | null;
}

const BASE_EYE_Y = 0.26;
const NUM_TREADS = 18;

/**
 * Computes true stepped-tread staircase elevation physics across all 4 connected floors:
 * - Floor 88 (Domain 1): 18 floating oak treads climbing UP to Floor 89 (+6.55m)
 * - Floor 89 (Domain 2): 18 floating birch treads climbing UP to Floor 90 (+6.55m)
 * - Floor 90 (Domain 3): 18 floating smoked-oak treads climbing UP to Floor 91 (+6.55m)
 * - Floor 91 (Domain 4): 18 floating moon-ash treads descending DOWN to Floor 90 (-5.85m)
 */
export function getStairPhysicsInfo(
  x: number,
  z: number,
  activeDomain: 1 | 2 | 3 | 4,
  maxUnlockedFloor: 1 | 2 | 3 | 4 = 1
): StairPhysicsSample {
  if (x >= 8.15 && x <= 10.25 && z >= 9.0 && z <= 13.55) {
    // Ascending stairs stay physically locked until next floor is earned via 5/5 scenarios!
    if (activeDomain < 4 && activeDomain >= maxUnlockedFloor) {
      return {
        groundEyeY: BASE_EYE_Y,
        onStairs: false,
        treadIndex: -1,
        slopeDirection: 'flat',
        portalTargetFloor: null,
      };
    }

    const rawProgress = Math.max(0, Math.min(1, (z - 9.05) / 4.15));
    // Realistic stepped tread profile with smooth knee-blend between individual oak treads
    const exactStep = rawProgress * NUM_TREADS;
    const treadIndex = Math.min(NUM_TREADS, Math.floor(exactStep));
    const stepFrac = exactStep - Math.floor(exactStep);
    const smoothStep = stepFrac * stepFrac * (3 - 2 * stepFrac);
    const steppedProgress = (Math.floor(exactStep) + smoothStep) / NUM_TREADS;

    if (activeDomain === 4) {
      // Floor 91 Starlight Penthouse summit staircase descends cleanly back down into Floor 90!
      return {
        groundEyeY: BASE_EYE_Y - steppedProgress * 5.85,
        onStairs: true,
        treadIndex,
        slopeDirection: 'down',
        portalTargetFloor: z >= 13.12 ? 3 : null,
      };
    }

    // Floors 88 -> 89, 89 -> 90, 90 -> 91 ascending staircases (strictly gated by maxUnlockedFloor!)
    const targetUp: 2 | 3 | 4 = activeDomain === 1 ? 2 : activeDomain === 2 ? 3 : 4;
    return {
      groundEyeY: BASE_EYE_Y + steppedProgress * 6.55,
      onStairs: true,
      treadIndex,
      slopeDirection: 'up',
      portalTargetFloor: z >= 13.12 && targetUp <= maxUnlockedFloor ? targetUp : null,
    };
  }

  return {
    groundEyeY: BASE_EYE_Y,
    onStairs: false,
    treadIndex: -1,
    slopeDirection: 'flat',
    portalTargetFloor: null,
  };
}

/** True when player is standing right near the Executive Elevator (triggers automatic proximity glass doors!) */
export function isNearElevatorDoors(x: number, z: number): boolean {
  return Math.hypot(x - 4.8, z - 12.15) < 3.6;
}

/** True when player steps physically inside the Executive Elevator cab */
export function isInsideElevatorCab(x: number, z: number): boolean {
  return x >= 3.7 && x <= 5.9 && z >= 12.18 && z <= 13.42;
}
