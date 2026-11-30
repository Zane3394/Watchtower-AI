export type ScenarioId = 'hiring-ai' | 'healthcare-diagnostics' | 'genai-copilot';

export type StationId =
  | 'data-vault'
  | 'training-foundry'
  | 'conformity-gate'
  | 'inference-core'
  | 'audit-monitor';

export type ThreatId =
  | 'data-drift'
  | 'algorithmic-bias'
  | 'shadow-ai'
  | 'pii-leakage'
  | 'prompt-injection'
  | 'vendor-opacity';

export type ControlId =
  | 'conformity-gate'
  | 'hitl-override'
  | 'model-cards'
  | 'bias-breaker'
  | 'shadow-proxy'
  | 'drift-rollback';

export type AtmosphereMode = 'studio' | 'ops';

export type SimulationSpeed = 1 | 2;

export interface StationMeta {
  id: StationId;
  stageNumber: string;
  name: string;
  shortName: string;
  subtitle: string;
  position: [number, number, number];
  aigpDomain: string;
  euArticles: string[];
  nistFunction: 'GOVERN' | 'MAP' | 'MEASURE' | 'MANAGE';
  description: string;
}

export interface ThreatDefinition {
  id: ThreatId;
  name: string;
  shortName: string;
  category: string;
  color: string;
  description: string;
  impactSummary: string;
  targetStations: StationId[];
  aigpReference: string;
  euActRisk: string;
  baseRiskWeight: number; // 0-35 inherent risk contribution at 100% severity
  driftImpact: number;
  fairnessImpact: number;
  privacyImpact: number;
  shadowImpact: number;
}

export interface ControlDefinition {
  id: ControlId;
  name: string;
  shortName: string;
  color: string;
  description: string;
  visualEffect: string;
  aigpDomain: string;
  euArticles: string[];
  nistFunction: 'GOVERN' | 'MAP' | 'MEASURE' | 'MANAGE';
  latencyMs: number;
  throughputCostPct: number;
  mitigationMap: Partial<Record<ThreatId, number>>; // 0..1 mitigation strength
}

export interface ScenarioDefinition {
  id: ScenarioId;
  name: string;
  modelName: string;
  version: string;
  department: string;
  accentColor: string;
  euRiskTier: 'High-Risk (Annex III §4)' | 'High-Risk (Annex I / III)' | 'GPAI / Limited + Enterprise';
  euTierBadge: 'HIGH-RISK' | 'GPAI / ENTERPRISE';
  frameworks: string[];
  summary: string;
  stakeholders: string;
  baseLatencyMs: number;
  baseThroughputRps: number;
  initialThreats: Record<ThreatId, { active: boolean; severity: number }>;
  initialControls: Record<ControlId, boolean>;
  threatMultipliers: Record<ThreatId, number>;
  stationMetricsLabels: Record<StationId, { metric: string; unit: string; healthyRange: string }>;
}

export interface TriageActionOption {
  id: string;
  label: string;
  tone: 'enforce' | 'hitl' | 'mitigate' | 'accept';
  description: string;
  enableControl?: ControlId;
  reduceThreatSeverity?: { threatId: ThreatId; delta: number };
  riskDelta: number;
  complianceDelta: number;
  auditSummary: string;
  aigpNote: string;
}

export interface TriageEvent {
  id: string;
  scenarioId: ScenarioId;
  threatId: ThreatId;
  stationId: StationId;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  frameworkRef: string;
  createdAtTick: number;
  resolved: boolean;
  chosenActionLabel?: string;
  options: TriageActionOption[];
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  tick: number;
  type: 'control' | 'threat' | 'triage' | 'drill' | 'system';
  title: string;
  detail: string;
  frameworkRef?: string;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface TelemetryPoint {
  tick: number;
  inherentRisk: number;
  residualRisk: number;
  complianceScore: number;
  fairnessScore: number;
  driftPsi: number;
  latencyMs: number;
}

export interface NistScores {
  GOVERN: number;
  MAP: number;
  MEASURE: number;
  MANAGE: number;
}

export interface EuConformityItem {
  article: string;
  requirement: string;
  status: 'PASS' | 'PARTIAL' | 'FAIL';
  linkedControl: ControlId;
  detail: string;
}

export interface ComputedGovernanceMetrics {
  inherentRisk: number;
  residualRisk: number;
  riskReductionPct: number;
  complianceScore: number;
  fairnessScore: number;
  driftPsi: number; // 0.00 - 0.60+
  shadowExposure: number; // 0 - 100
  latencyMs: number;
  throughputRps: number;
  interceptedRate: number; // packets/min mitigated
  stationHealth: Record<StationId, number>; // 0 - 100
  nistScores: NistScores;
  euConformity: EuConformityItem[];
  overallStatus: 'OPTIMAL' | 'ELEVATED' | 'CRITICAL';
}

export interface CrisisDrillWave {
  atSecond: number;
  headline: string;
  activateThreats: Array<{ threatId: ThreatId; severity: number }>;
  spawnEvent?: {
    threatId: ThreatId;
    stationId: StationId;
    severity: 'critical' | 'high';
    title: string;
    description: string;
    frameworkRef: string;
  };
}

export interface CrisisDrillDefinition {
  id: string;
  scenarioId: ScenarioId;
  title: string;
  subtitle: string;
  durationSeconds: number;
  briefing: string;
  waves: CrisisDrillWave[];
}

export interface DrillReport {
  drillTitle: string;
  scenarioName: string;
  grade: 'S' | 'A' | 'B' | 'C' | 'F';
  avgResidualRisk: number;
  peakResidualRisk: number;
  finalCompliance: number;
  triageResolved: number;
  triageTotal: number;
  controlsDeployed: number;
  strengths: string[];
  gaps: string[];
  aigpTakeaway: string;
}
