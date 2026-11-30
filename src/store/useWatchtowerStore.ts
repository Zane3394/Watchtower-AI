import { create } from 'zustand';
import { CONTROLS } from '../data/controls';
import { DOMAIN_ONE_CHAPTERS, DomainChapter, DomainZoneId, ROLES, UserRoleId } from '../data/domainOne';
import { DOMAIN_ONE_EXAM_CHAPTERS } from '../data/domainOneExam';
import { LEGAL_COUNSEL_CHAPTERS, RISK_LEAD_CHAPTERS } from '../data/domainOneRoles';
import { getDomainFourChapters } from '../data/domainFour';
import { getDomainThreeChapters } from '../data/domainThree';
import { getDomainTwoChapters } from '../data/domainTwo';
import { LawBookId } from '../data/lawBooks';
import { audioEngine } from '../engine/audioEngine';
import { AtmosphereMode, ControlId } from '../types/governance';

export type WeatherMode = 'clear' | 'rain' | 'storm' | 'snow';
export type DifficultyMode = 'story' | 'exam';
export type PlayableFloor = 1 | 2 | 3 | 4;

export interface ElevatorRideState {
  fromFloor: PlayableFloor;
  toFloor: PlayableFloor;
  startTimeMs: number;
  durationMs: number;
  swappedFloor: boolean;
}

export interface StairArrivalCue {
  id: number;
  x: number;
  z: number;
  yaw: number;
}

export function getActiveDomainOneChapters(mode: DifficultyMode, role: UserRoleId = 'caio'): DomainChapter[] {
  if (mode === 'exam') {
    const prefix = role === 'legal-counsel' ? 'LEGAL EXAM' : role === 'risk-lead' ? 'RISK EXAM' : 'CAIO EXAM';
    return DOMAIN_ONE_EXAM_CHAPTERS.map((ch) => ({
      ...ch,
      episodeTag: `${prefix} · CASE ${ch.stepNumber} OF 5`,
    }));
  }
  if (role === 'legal-counsel') return LEGAL_COUNSEL_CHAPTERS;
  if (role === 'risk-lead') return RISK_LEAD_CHAPTERS;
  return DOMAIN_ONE_CHAPTERS;
}

/** Single unified chapter lookup supporting Floors 88 (D1), 89 (D2), 90 (D3), AND 91 (D4) */
export function getActiveChapters(
  domain: 1 | 2 | 3 | 4,
  mode: DifficultyMode,
  role: UserRoleId = 'caio'
): DomainChapter[] {
  if (domain === 2) return getDomainTwoChapters(mode, role);
  if (domain === 3) return getDomainThreeChapters(mode, role);
  if (domain === 4) return getDomainFourChapters(mode, role);
  return getActiveDomainOneChapters(mode, role);
}

export interface DomainDecisionRecord {
  chapterId: string;
  stepNumber: number;
  title: string;
  choiceId: string;
  choiceLabel: string;
  isOptimal: boolean;
  scoreDelta: number;
  feedbackTitle: string;
  feedbackBody: string;
  colleagueReaction: string;
  aigpTakeaway: string;
  roleNote: string;
  timestamp: string;
}

export interface NearbyInteractable {
  type: 'zone' | 'desk' | 'book' | 'miles' | 'elevator' | 'zane';
  zoneId?: DomainZoneId;
  chapterIndex?: number;
  bookId?: LawBookId;
  locked?: boolean;
  label: string;
  actionHint: string;
}

interface WalkDestination {
  x: number;
  z: number;
  lookX: number;
  lookY: number;
  lookZ: number;
}

interface FloorSnapshot {
  zaneBriefed: boolean;
  highestUnlockedIndex: number;
  currentChapterIndex: number;
  solvedChapters: Record<string, DomainDecisionRecord>;
  attemptsCount: number;
  domainComplete: boolean;
  domainScore: number;
}

function emptyFloorSnapshot(): FloorSnapshot {
  return {
    zaneBriefed: false,
    highestUnlockedIndex: 0,
    currentChapterIndex: 0,
    solvedChapters: {},
    attemptsCount: 0,
    domainComplete: false,
    domainScore: 0,
  };
}

interface WatchtowerDomainStore {
  hasStarted: boolean;
  userRole: UserRoleId;
  activeDomain: PlayableFloor;
  maxUnlockedFloor: PlayableFloor;
  difficultyMode: DifficultyMode;

  // Preserved progress per floor (Floor 88 = 1, Floor 89 = 2, Floor 90 = 3, Floor 91 = 4)
  floorProgress: Record<PlayableFloor, FloorSnapshot>;

  // Active floor mirrored fields
  zaneBriefed: boolean;
  highestUnlockedIndex: number;
  currentChapterIndex: number;
  solvedChapters: Record<string, DomainDecisionRecord>;
  attemptsCount: number;
  domainComplete: boolean;
  domainScore: number;

  // Physics-Driven Elevator Ride & Connected Staircase Arrival
  elevatorRide: ElevatorRideState | null;
  stairArrivalCue: StairArrivalCue | null;

  // Modals & Interactive HUD
  zaneIntroOpen: boolean;
  activeMissionModal: boolean;
  lastFeedback: DomainDecisionRecord | null;
  coachOpen: boolean;
  activeBook: LawBookId | null;
  mapOpen: boolean;
  elevatorModalOpen: boolean;
  roleSwitchOpen: boolean;

  // Visual / Navigation State (Fixed-to-Screen 360° Pointer Lock Look-While-Moving)
  atmosphere: AtmosphereMode;
  weather: WeatherMode;
  audioEnabled: boolean;
  musicVolume: number;
  sfxVolume: number;
  cameraMode: 'walk' | 'overview';
  mouseSensitivity: 'low' | 'med' | 'high';
  pointerLocked: boolean;
  nearbyTarget: NearbyInteractable | null;
  walkTarget: WalkDestination | null;

  // Live 3D Floor 88 (Domain I) Visual States
  charterEstablished: boolean;
  shadowContained: boolean;
  euClassified: boolean;
  vendorTransparent: boolean;
  gateLocked: boolean;

  // Live 3D Floor 89 (Domain II) Visual States
  vaultLawful: boolean;
  piiScrubbed: boolean;
  lineageVerified: boolean;
  transfersCompliant: boolean;
  dataGateLocked: boolean;

  // Live 3D Floor 90 (Domain III) Visual States
  architectureVerified: boolean;
  fairnessAudited: boolean;
  redTeamHardened: boolean;
  xaiOversightReady: boolean;
  deployGateLocked: boolean;

  // Live 3D Floor 91 (Domain IV — Starlight Observatory Penthouse) Visual States
  postMarketActive: boolean;
  incidentReady: boolean;
  auditCertified: boolean;
  changeControlled: boolean;
  decommissionLocked: boolean;

  controls: Record<ControlId, boolean>;

  // Actions
  selectRole: (role: UserRoleId) => void;
  setDifficultyMode: (mode: DifficultyMode) => void;
  startDomainOne: (role: UserRoleId) => void;
  enterFloor: (domain: PlayableFloor, via?: 'elevator' | 'stairs') => void;
  completeElevatorFloorSwap: () => void;
  finishElevatorRide: () => void;
  clearStairArrivalCue: () => void;
  restartCurrentFloor: () => void;
  restartDomainOne: () => void;
  openWelcome: () => void;

  toggleAtmosphere: () => void;
  cycleWeather: () => void;
  setWeather: (weather: WeatherMode) => void;
  toggleAudio: () => void;
  setMusicVolume: (vol: number) => void;
  setSfxVolume: (vol: number) => void;
  setCameraMode: (mode: 'walk' | 'overview') => void;
  cycleMouseSensitivity: () => void;
  setPointerLocked: (locked: boolean) => void;

  setZaneIntroOpen: (open: boolean) => void;
  completeZaneBriefing: () => void;
  walkToZane: () => void;
  setActiveMissionModal: (open: boolean) => void;
  dismissFeedback: () => void;
  retryCurrentChapter: () => void;
  toggleCoach: () => void;
  setActiveBook: (book: LawBookId | null) => void;
  setMapOpen: (open: boolean) => void;
  setElevatorModalOpen: (open: boolean) => void;
  setRoleSwitchOpen: (open: boolean) => void;
  switchRole: (role: UserRoleId, scope: 'current-floor' | 'full-reset') => void;

  setNearbyTarget: (target: NearbyInteractable | null) => void;
  walkToPoint: (dest: WalkDestination | null) => void;
  walkToCurrentObjective: () => void;
  walkToChapter: (index: number) => void;
  walkToLawDesk: () => void;
  walkToElevator: () => void;

  submitChapterChoice: (chapterId: string, choiceId: string) => void;
  toggleControlFromBook: (controlId: ControlId) => void;
}

function nowTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function buildFloorResetFlags(dom: PlayableFloor) {
  if (dom === 1) {
    return {
      charterEstablished: false,
      shadowContained: false,
      euClassified: false,
      vendorTransparent: false,
      gateLocked: false,
    };
  }
  if (dom === 2) {
    return {
      vaultLawful: false,
      piiScrubbed: false,
      lineageVerified: false,
      transfersCompliant: false,
      dataGateLocked: false,
    };
  }
  if (dom === 3) {
    return {
      architectureVerified: false,
      fairnessAudited: false,
      redTeamHardened: false,
      xaiOversightReady: false,
      deployGateLocked: false,
    };
  }
  return {
    postMarketActive: false,
    incidentReady: false,
    auditCertified: false,
    changeControlled: false,
    decommissionLocked: false,
  };
}

export const useWatchtowerStore = create<WatchtowerDomainStore>((set, get) => ({
  hasStarted: false,
  userRole: 'caio',
  activeDomain: 1,
  maxUnlockedFloor: 1,
  difficultyMode: 'story',

  floorProgress: {
    1: emptyFloorSnapshot(),
    2: emptyFloorSnapshot(),
    3: emptyFloorSnapshot(),
    4: emptyFloorSnapshot(),
  },

  zaneBriefed: false,
  highestUnlockedIndex: 0,
  currentChapterIndex: 0,
  solvedChapters: {},
  attemptsCount: 0,
  domainComplete: false,
  domainScore: 0,

  elevatorRide: null,
  stairArrivalCue: null,

  zaneIntroOpen: false,
  activeMissionModal: false,
  lastFeedback: null,
  coachOpen: false,
  activeBook: null,
  mapOpen: false,
  elevatorModalOpen: false,
  roleSwitchOpen: false,

  atmosphere: 'studio',
  weather: 'clear',
  audioEnabled: true,
  musicVolume: 0.75,
  sfxVolume: 0.85,
  cameraMode: 'walk',
  mouseSensitivity: 'med',
  pointerLocked: false,
  nearbyTarget: null,
  walkTarget: null,

  charterEstablished: false,
  shadowContained: false,
  euClassified: false,
  vendorTransparent: false,
  gateLocked: false,

  vaultLawful: false,
  piiScrubbed: false,
  lineageVerified: false,
  transfersCompliant: false,
  dataGateLocked: false,

  architectureVerified: false,
  fairnessAudited: false,
  redTeamHardened: false,
  xaiOversightReady: false,
  deployGateLocked: false,

  postMarketActive: false,
  incidentReady: false,
  auditCertified: false,
  changeControlled: false,
  decommissionLocked: false,

  controls: {
    'conformity-gate': false,
    'hitl-override': false,
    'model-cards': false,
    'bias-breaker': false,
    'shadow-proxy': false,
    'drift-rollback': false,
  },

  selectRole: (role) => {
    audioEngine.playSelect();
    set({ userRole: role });
  },

  setDifficultyMode: (mode) => {
    const st = get();
    if (st.difficultyMode === mode) return;
    audioEngine.playSelect();
    const fresh1 = emptyFloorSnapshot();
    const fresh2 = emptyFloorSnapshot();
    const fresh3 = emptyFloorSnapshot();
    const fresh4 = emptyFloorSnapshot();
    set({
      difficultyMode: mode,
      activeDomain: 1,
      maxUnlockedFloor: 1,
      floorProgress: { 1: fresh1, 2: fresh2, 3: fresh3, 4: fresh4 },
      ...fresh1,
      zaneIntroOpen: true,
      activeMissionModal: false,
      lastFeedback: null,
      coachOpen: false,
      elevatorModalOpen: false,
      charterEstablished: false,
      shadowContained: false,
      euClassified: false,
      vendorTransparent: false,
      gateLocked: false,
      vaultLawful: false,
      piiScrubbed: false,
      lineageVerified: false,
      transfersCompliant: false,
      dataGateLocked: false,
      architectureVerified: false,
      fairnessAudited: false,
      redTeamHardened: false,
      xaiOversightReady: false,
      deployGateLocked: false,
      postMarketActive: false,
      incidentReady: false,
      auditCertified: false,
      changeControlled: false,
      decommissionLocked: false,
    });
  },

  startDomainOne: (role) => {
    audioEngine.startOfficeAmbience();
    audioEngine.setWeatherSound(get().weather);
    audioEngine.playResolve();
    const fresh1 = emptyFloorSnapshot();
    const fresh2 = emptyFloorSnapshot();
    const fresh3 = emptyFloorSnapshot();
    const fresh4 = emptyFloorSnapshot();
    set({
      hasStarted: true,
      userRole: role,
      activeDomain: 1,
      maxUnlockedFloor: 1,
      floorProgress: { 1: fresh1, 2: fresh2, 3: fresh3, 4: fresh4 },
      ...fresh1,
      elevatorRide: null,
      stairArrivalCue: null,
      zaneIntroOpen: true,
      activeMissionModal: false,
      lastFeedback: null,
      coachOpen: false,
      activeBook: null,
      mapOpen: false,
      elevatorModalOpen: false,
      cameraMode: 'walk',
      walkTarget: null,
      charterEstablished: false,
      shadowContained: false,
      euClassified: false,
      vendorTransparent: false,
      gateLocked: false,
      vaultLawful: false,
      piiScrubbed: false,
      lineageVerified: false,
      transfersCompliant: false,
      dataGateLocked: false,
      architectureVerified: false,
      fairnessAudited: false,
      redTeamHardened: false,
      xaiOversightReady: false,
      deployGateLocked: false,
      postMarketActive: false,
      incidentReady: false,
      auditCertified: false,
      changeControlled: false,
      decommissionLocked: false,
      controls: {
        'conformity-gate': false,
        'hitl-override': false,
        'model-cards': false,
        'bias-breaker': false,
        'shadow-proxy': false,
        'drift-rollback': false,
      },
    });
  },

  /**
   * Transitions seamlessly between Floor 88 (1), Floor 89 (2), and Floor 90 (3):
   * - via === 'elevator' (default): launches a physics-driven panoramic elevator ride with closing doors,
   *   S-curve vertical kinematics, counterweight motion, spinning traction sheaves, and arrival chime!
   * - via === 'stairs': seamless physical walk-through transition emerging at the connected stairwell landing!
   */
  enterFloor: (targetDomain, via = 'elevator') => {
    const st = get();
    if (st.activeDomain === targetDomain) {
      set({ elevatorModalOpen: false });
      return;
    }

    // STRICT PROGRESSION GATE: Cannot advance to a higher floor until every scenario on the preceding floor is completed!
    if (targetDomain > st.maxUnlockedFloor) {
      audioEngine.playAlert();
      return;
    }

    if (via === 'stairs') {
      const curDom = st.activeDomain;
      const savedCur: FloorSnapshot = {
        zaneBriefed: st.zaneBriefed,
        highestUnlockedIndex: st.highestUnlockedIndex,
        currentChapterIndex: st.currentChapterIndex,
        solvedChapters: st.solvedChapters,
        attemptsCount: st.attemptsCount,
        domainComplete: st.domainComplete,
        domainScore: st.domainScore,
      };
      const nextProgress = { ...st.floorProgress, [curDom]: savedCur };
      const targetSnap = nextProgress[targetDomain] ?? emptyFloorSnapshot();

      audioEngine.playElevatorChime(targetDomain > curDom ? 'up' : 'down');
      set({
        activeDomain: targetDomain,
        floorProgress: nextProgress,
        ...targetSnap,
        elevatorRide: null,
        stairArrivalCue: {
          id: Date.now(),
          x: 9.2,
          z: 8.35,
          yaw: 0.28,
        },
        // Mandatory first step on every newly entered floor: Zane briefs you based on your role!
        zaneIntroOpen: !targetSnap.zaneBriefed,
        activeMissionModal: false,
        lastFeedback: null,
        coachOpen: false,
        activeBook: null,
        mapOpen: false,
        elevatorModalOpen: false,
        cameraMode: 'walk',
        walkTarget: null,
      });
      return;
    }

    // Physics-driven panoramic glass elevator ride!
    const floorsDelta = Math.abs(targetDomain - st.activeDomain);
    const durationMs = floorsDelta > 1 ? 2450 : 1850;
    audioEngine.playElevatorDoorSlide();
    set({
      cameraMode: 'walk',
      zaneIntroOpen: false,
      activeMissionModal: false,
      lastFeedback: null,
      coachOpen: false,
      activeBook: null,
      mapOpen: false,
      elevatorModalOpen: false,
      walkTarget: null,
      elevatorRide: {
        fromFloor: st.activeDomain,
        toFloor: targetDomain,
        startTimeMs: performance.now(),
        durationMs,
        swappedFloor: false,
      },
    });
  },

  /** Called automatically by CameraRig at the exact midpoint (t = 0.5) of the elevator ride to swap floor geometry cleanly */
  completeElevatorFloorSwap: () => {
    const st = get();
    const ride = st.elevatorRide;
    if (!ride || ride.swappedFloor) return;

    const curDom = st.activeDomain;
    const savedCur: FloorSnapshot = {
      zaneBriefed: st.zaneBriefed,
      highestUnlockedIndex: st.highestUnlockedIndex,
      currentChapterIndex: st.currentChapterIndex,
      solvedChapters: st.solvedChapters,
      attemptsCount: st.attemptsCount,
      domainComplete: st.domainComplete,
      domainScore: st.domainScore,
    };
    const nextProgress = { ...st.floorProgress, [curDom]: savedCur };
    const targetSnap = nextProgress[ride.toFloor] ?? emptyFloorSnapshot();

    set({
      activeDomain: ride.toFloor,
      floorProgress: nextProgress,
      ...targetSnap,
      elevatorRide: { ...ride, swappedFloor: true },
    });
  },

  /** Called automatically by CameraRig once elevator settles onto the destination floor and doors glide open */
  finishElevatorRide: () => {
    const st = get();
    const ride = st.elevatorRide;
    if (!ride) return;
    audioEngine.playElevatorChime(ride.toFloor > ride.fromFloor ? 'up' : 'down');
    audioEngine.playElevatorDoorSlide();
    set({
      elevatorRide: null,
      // Auto-open Zane's role-specific briefing on your first visit to this floor!
      zaneIntroOpen: !st.zaneBriefed,
      walkTarget: !st.zaneBriefed
        ? { x: 0.6, z: 9.4, lookX: -1.65, lookY: 0.25, lookZ: 7.25 }
        : { x: 4.2, z: 9.8, lookX: 0, lookY: 0.25, lookZ: -3.5 },
    });
  },

  clearStairArrivalCue: () => set({ stairArrivalCue: null }),

  restartCurrentFloor: () => {
    const st = get();
    const dom = st.activeDomain;
    const fresh = emptyFloorSnapshot();
    audioEngine.playSelect();
    set({
      floorProgress: { ...st.floorProgress, [dom]: fresh },
      ...fresh,
      activeMissionModal: false,
      lastFeedback: null,
      elevatorModalOpen: false,
      ...buildFloorResetFlags(dom),
    });
  },

  restartDomainOne: () => {
    get().restartCurrentFloor();
  },

  openWelcome: () => {
    audioEngine.playSelect();
    set({
      hasStarted: false,
      zaneIntroOpen: false,
      activeMissionModal: false,
      activeBook: null,
      lastFeedback: null,
      elevatorModalOpen: false,
      roleSwitchOpen: false,
      elevatorRide: null,
    });
  },

  setRoleSwitchOpen: (open) => {
    audioEngine.playSelect();
    set({ roleSwitchOpen: open });
  },

  switchRole: (role, scope) => {
    if (scope === 'full-reset') {
      // Full restart from the very beginning of Floor 88 (Domain I) with all 4 floors cleared
      get().startDomainOne(role);
      set({ roleSwitchOpen: false });
      return;
    }

    // Current-floor-only role switch: resets ONLY the active floor and triggers Zane's role briefing,
    // preserving unlocked floors & solved cases on all other floors!
    const st = get();
    const dom = st.activeDomain;
    const fresh = emptyFloorSnapshot();
    audioEngine.playResolve();
    set({
      userRole: role,
      floorProgress: { ...st.floorProgress, [dom]: fresh },
      ...fresh,
      roleSwitchOpen: false,
      zaneIntroOpen: true,
      activeMissionModal: false,
      lastFeedback: null,
      coachOpen: false,
      activeBook: null,
      mapOpen: false,
      elevatorModalOpen: false,
      walkTarget: null,
      ...buildFloorResetFlags(dom),
    });
  },

  toggleAtmosphere: () => {
    audioEngine.playSelect();
    set((s) => ({ atmosphere: s.atmosphere === 'studio' ? 'ops' : 'studio' }));
  },

  cycleWeather: () => {
    const order: WeatherMode[] = ['clear', 'rain', 'storm', 'snow'];
    const next = order[(order.indexOf(get().weather) + 1) % order.length];
    audioEngine.playSelect();
    audioEngine.setWeatherSound(next);
    set({ weather: next });
  },

  setWeather: (weather) => {
    audioEngine.playSelect();
    audioEngine.setWeatherSound(weather);
    set({ weather });
  },

  toggleAudio: () => {
    set((s) => {
      const next = !s.audioEnabled;
      audioEngine.setMuted(!next);
      if (next) audioEngine.playSelect();
      return { audioEnabled: next };
    });
  },

  setMusicVolume: (vol) => {
    const clamped = Math.max(0, Math.min(1, vol));
    if (clamped > 0 && !get().audioEnabled) {
      audioEngine.setMuted(false);
      set({ audioEnabled: true });
    }
    audioEngine.setMusicVolume(clamped);
    set({ musicVolume: clamped });
  },

  setSfxVolume: (vol) => {
    const clamped = Math.max(0, Math.min(1, vol));
    if (clamped > 0 && !get().audioEnabled) {
      audioEngine.setMuted(false);
      set({ audioEnabled: true });
    }
    audioEngine.setSfxVolume(clamped);
    set({ sfxVolume: clamped });
  },

  setCameraMode: (mode) => {
    audioEngine.playSelect();
    set({ cameraMode: mode, walkTarget: null });
  },

  cycleMouseSensitivity: () => {
    audioEngine.playSelect();
    set((s) => ({
      mouseSensitivity:
        s.mouseSensitivity === 'low' ? 'med' : s.mouseSensitivity === 'med' ? 'high' : 'low',
    }));
  },

  setPointerLocked: (locked) => set({ pointerLocked: locked }),

  setZaneIntroOpen: (open) => {
    if (open) audioEngine.playSelect();
    set({ zaneIntroOpen: open, activeMissionModal: false, activeBook: null, elevatorModalOpen: false });
  },

  completeZaneBriefing: () => {
    const st = get();
    const dom = st.activeDomain;
    audioEngine.playResolve();
    set({
      zaneBriefed: true,
      zaneIntroOpen: false,
      floorProgress: {
        ...st.floorProgress,
        [dom]: { ...st.floorProgress[dom], zaneBriefed: true },
      },
    });
  },

  walkToZane: () => {
    audioEngine.playSelect();
    set({
      cameraMode: 'walk',
      activeBook: null,
      activeMissionModal: false,
      lastFeedback: null,
      elevatorModalOpen: false,
      walkTarget: { x: -0.6, z: 9.3, lookX: -1.65, lookY: 0.25, lookZ: 7.25 },
    });
  },

  setActiveMissionModal: (open) => {
    const st = get();
    if (open && !st.zaneBriefed) {
      audioEngine.playAlert();
      set({ zaneIntroOpen: true, activeMissionModal: false });
      return;
    }
    if (open) audioEngine.playSelect();
    set({ activeMissionModal: open, activeBook: null, elevatorModalOpen: false });
  },

  dismissFeedback: () => {
    audioEngine.playSelect();
    set({ lastFeedback: null });
  },

  retryCurrentChapter: () => {
    audioEngine.playSelect();
    set({ lastFeedback: null, activeMissionModal: true });
  },

  toggleCoach: () => {
    audioEngine.playSelect();
    set((s) => ({ coachOpen: !s.coachOpen }));
  },

  setActiveBook: (book) => {
    if (book) audioEngine.playPageTurn();
    set({ activeBook: book, activeMissionModal: false, elevatorModalOpen: false });
  },

  setMapOpen: (open) => {
    audioEngine.playSelect();
    set({ mapOpen: open });
  },

  setElevatorModalOpen: (open) => {
    if (open) audioEngine.playSelect();
    set({ elevatorModalOpen: open, activeMissionModal: false, activeBook: null });
  },

  setNearbyTarget: (target) => set({ nearbyTarget: target }),

  walkToPoint: (dest) => set({ walkTarget: dest }),

  walkToCurrentObjective: () => {
    const st = get();
    if (!st.zaneBriefed) {
      st.walkToZane();
      set({ zaneIntroOpen: true });
      return;
    }
    if (st.domainComplete) {
      st.walkToElevator();
      return;
    }
    const idx = Math.min(st.currentChapterIndex, st.highestUnlockedIndex);
    st.walkToChapter(idx);
  },

  walkToChapter: (index) => {
    const st = get();
    if (!st.zaneBriefed) {
      audioEngine.playAlert();
      st.walkToZane();
      set({ zaneIntroOpen: true });
      return;
    }
    if (index > st.highestUnlockedIndex) {
      audioEngine.playAlert();
      return;
    }
    const chapters = getActiveChapters(st.activeDomain, st.difficultyMode, st.userRole);
    const ch = chapters[index];
    if (!ch) return;
    audioEngine.playSelect();
    set({
      cameraMode: 'walk',
      currentChapterIndex: index,
      activeBook: null,
      zaneIntroOpen: false,
      activeMissionModal: false,
      lastFeedback: null,
      elevatorModalOpen: false,
      walkTarget: ch.walkStandPos,
    });
  },

  walkToLawDesk: () => {
    audioEngine.playSelect();
    set({
      cameraMode: 'walk',
      zaneIntroOpen: false,
      activeMissionModal: false,
      lastFeedback: null,
      elevatorModalOpen: false,
      walkTarget: { x: 6.4, z: 4.8, lookX: 10.2, lookY: -0.3, lookZ: 3.8 },
    });
  },

  walkToElevator: () => {
    audioEngine.playSelect();
    set({
      cameraMode: 'walk',
      zaneIntroOpen: false,
      activeMissionModal: false,
      lastFeedback: null,
      activeBook: null,
      walkTarget: { x: 4.8, z: 9.6, lookX: 4.8, lookY: 0.35, lookZ: 12.6 },
    });
  },

  submitChapterChoice: (chapterId, choiceId) => {
    const state = get();
    if (!state.zaneBriefed) return;
    const chapters = getActiveChapters(state.activeDomain, state.difficultyMode, state.userRole);
    const chIndex = chapters.findIndex((c) => c.id === chapterId);
    if (chIndex < 0 || chIndex > state.highestUnlockedIndex) return;
    const chapter = chapters[chIndex];
    const choice = chapter.choices.find((c) => c.id === choiceId);
    if (!choice) return;

    const record: DomainDecisionRecord = {
      chapterId: chapter.id,
      stepNumber: chapter.stepNumber,
      title: chapter.title,
      choiceId: choice.id,
      choiceLabel: choice.label,
      isOptimal: choice.isOptimal,
      scoreDelta: choice.scoreDelta,
      feedbackTitle: choice.feedbackTitle,
      feedbackBody: choice.feedbackBody,
      colleagueReaction: choice.colleagueReaction,
      aigpTakeaway: choice.aigpTakeaway,
      roleNote: choice.roleSpecificNote[state.userRole],
      timestamp: nowTime(),
    };

    const dom = state.activeDomain;

    if (!choice.isOptimal) {
      audioEngine.playAlert();
      const nextAttempts = state.attemptsCount + 1;
      set({
        attemptsCount: nextAttempts,
        floorProgress: {
          ...state.floorProgress,
          [dom]: { ...state.floorProgress[dom], attemptsCount: nextAttempts },
        },
        zaneIntroOpen: false,
        activeMissionModal: false,
        lastFeedback: record,
      });
      return;
    }

    const nextSolved = { ...state.solvedChapters, [chapter.id]: record };
    const totalScore = Object.values(nextSolved).reduce((acc, r) => acc + r.scoreDelta, 0);
    const allDone = chapters.every((c) => Boolean(nextSolved[c.id]));
    const nextHighest = Math.min(chapters.length - 1, Math.max(state.highestUnlockedIndex, chIndex + 1));
    const nextChapterIdx = allDone ? chapters.length - 1 : nextHighest;
    const nextAttempts = state.attemptsCount + 1;
    const nextScore = Math.min(100, totalScore);

    const nextControls = { ...state.controls };
    let charterEstablished = state.charterEstablished;
    let shadowContained = state.shadowContained;
    let euClassified = state.euClassified;
    let vendorTransparent = state.vendorTransparent;
    let gateLocked = state.gateLocked;

    let vaultLawful = state.vaultLawful;
    let piiScrubbed = state.piiScrubbed;
    let lineageVerified = state.lineageVerified;
    let transfersCompliant = state.transfersCompliant;
    let dataGateLocked = state.dataGateLocked;

    let architectureVerified = state.architectureVerified;
    let fairnessAudited = state.fairnessAudited;
    let redTeamHardened = state.redTeamHardened;
    let xaiOversightReady = state.xaiOversightReady;
    let deployGateLocked = state.deployGateLocked;

    let postMarketActive = state.postMarketActive;
    let incidentReady = state.incidentReady;
    let auditCertified = state.auditCertified;
    let changeControlled = state.changeControlled;
    let decommissionLocked = state.decommissionLocked;

    if (dom === 1) {
      if (chapter.id === 'ch1-charter') charterEstablished = true;
      if (chapter.id === 'ch2-shadow-ai') {
        shadowContained = true;
        nextControls['shadow-proxy'] = true;
      }
      if (chapter.id === 'ch3-eu-classification') {
        euClassified = true;
        nextControls['bias-breaker'] = true;
        nextControls['hitl-override'] = true;
      }
      if (chapter.id === 'ch4-vendor-blackbox') {
        vendorTransparent = true;
        nextControls['model-cards'] = true;
      }
      if (chapter.id === 'ch5-conformity-gate') {
        gateLocked = true;
        nextControls['conformity-gate'] = true;
      }
    } else if (dom === 2) {
      if (chapter.id === 'd2-ch1-lawful-basis') vaultLawful = true;
      if (chapter.id === 'd2-ch2-pii-scrubbing') {
        piiScrubbed = true;
        nextControls['shadow-proxy'] = true;
      }
      if (chapter.id === 'd2-ch3-ip-synthetic') {
        lineageVerified = true;
        nextControls['model-cards'] = true;
      }
      if (chapter.id === 'd2-ch4-cross-border') {
        transfersCompliant = true;
        nextControls['hitl-override'] = true;
      }
      if (chapter.id === 'd2-ch5-data-quality-gate') {
        dataGateLocked = true;
        nextControls['bias-breaker'] = true;
      }
    } else if (dom === 3) {
      if (chapter.id === 'd3-ch1-architecture') {
        architectureVerified = true;
        nextControls['model-cards'] = true;
      }
      if (chapter.id === 'd3-ch2-bias-fairness') {
        fairnessAudited = true;
        nextControls['bias-breaker'] = true;
      }
      if (chapter.id === 'd3-ch3-red-teaming') {
        redTeamHardened = true;
        nextControls['shadow-proxy'] = true;
      }
      if (chapter.id === 'd3-ch4-xai-oversight') {
        xaiOversightReady = true;
        nextControls['hitl-override'] = true;
      }
      if (chapter.id === 'd3-ch5-deploy-gate') {
        deployGateLocked = true;
        nextControls['drift-rollback'] = true;
      }
    } else {
      if (chapter.id === 'd4-ch1-post-market') {
        postMarketActive = true;
        nextControls['drift-rollback'] = true;
      }
      if (chapter.id === 'd4-ch2-incident-response') {
        incidentReady = true;
        nextControls['hitl-override'] = true;
      }
      if (chapter.id === 'd4-ch3-audit-evidence') {
        auditCertified = true;
        nextControls['model-cards'] = true;
      }
      if (chapter.id === 'd4-ch4-change-control') {
        changeControlled = true;
        nextControls['conformity-gate'] = true;
      }
      if (chapter.id === 'd4-ch5-decommission') {
        decommissionLocked = true;
        nextControls['conformity-gate'] = true;
        nextControls['drift-rollback'] = true;
      }
    }

    audioEngine.playResolve();

    const updatedSnap: FloorSnapshot = {
      zaneBriefed: true,
      highestUnlockedIndex: nextHighest,
      currentChapterIndex: nextChapterIdx,
      solvedChapters: nextSolved,
      attemptsCount: nextAttempts,
      domainComplete: allDone,
      domainScore: nextScore,
    };

    const nextMaxUnlockedFloor = allDone
      ? (Math.max(state.maxUnlockedFloor, Math.min(4, dom + 1)) as PlayableFloor)
      : state.maxUnlockedFloor;

    set({
      ...updatedSnap,
      maxUnlockedFloor: nextMaxUnlockedFloor,
      floorProgress: { ...state.floorProgress, [dom]: updatedSnap },
      zaneIntroOpen: false,
      activeMissionModal: false,
      lastFeedback: record,
      charterEstablished,
      shadowContained,
      euClassified,
      vendorTransparent,
      gateLocked,
      vaultLawful,
      piiScrubbed,
      lineageVerified,
      transfersCompliant,
      dataGateLocked,
      architectureVerified,
      fairnessAudited,
      redTeamHardened,
      xaiOversightReady,
      deployGateLocked,
      postMarketActive,
      incidentReady,
      auditCertified,
      changeControlled,
      decommissionLocked,
      controls: nextControls,
    });
  },

  toggleControlFromBook: (controlId) => {
    const def = CONTROLS[controlId];
    if (!def) return;
    audioEngine.playToggle(!get().controls[controlId], false);
    set((s) => ({
      controls: { ...s.controls, [controlId]: !s.controls[controlId] },
    }));
  },
}));

export function getRoleMeta(role: UserRoleId) {
  return ROLES[role];
}
