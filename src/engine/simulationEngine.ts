import { CONTROLS, CONTROL_LIST } from '../data/controls';
import { SCENARIOS } from '../data/scenarios';
import { STATIONS, THREAT_LIST } from '../data/threats';
import {
  ComputedGovernanceMetrics,
  ControlId,
  EuConformityItem,
  NistScores,
  ScenarioId,
  StationId,
  ThreatId,
} from '../types/governance';

export type ThreatStateMap = Record<ThreatId, { active: boolean; severity: number }>;
export type ControlStateMap = Record<ControlId, boolean>;

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function computeGovernanceMetrics(
  scenarioId: ScenarioId,
  threats: ThreatStateMap,
  controls: ControlStateMap,
  tick: number,
  triageModifier: { riskOffset: number; complianceOffset: number }
): ComputedGovernanceMetrics {
  const scenario = SCENARIOS[scenarioId];
  // Gentle deterministic micro-oscillation so live telemetry feels alive
  const wave = Math.sin(tick * 0.45) * 1.4 + Math.cos(tick * 0.23) * 0.9;

  let inherentRiskSum = 12; // Baseline inherent risk for an enterprise AI system
  let residualRiskSum = 10;
  let driftTotal = 0.04;
  let fairnessLoss = 0;
  let shadowExposure = 0;
  let interceptedUnits = 0;

  const stationDamage: Record<StationId, number> = {
    'data-vault': 0,
    'training-foundry': 0,
    'conformity-gate': 0,
    'inference-core': 0,
    'audit-monitor': 0,
  };

  for (const threat of THREAT_LIST) {
    const state = threats[threat.id];
    if (!state.active || state.severity <= 0) continue;

    const sev = state.severity / 100;
    const scenarioMult = scenario.threatMultipliers[threat.id] ?? 1;
    const rawRisk = threat.baseRiskWeight * sev * scenarioMult;
    inherentRiskSum += rawRisk;

    // Multiplicative defense-in-depth mitigation from active controls
    let residualFactor = 1.0;
    for (const control of CONTROL_LIST) {
      if (!controls[control.id]) continue;
      const strength = control.mitigationMap[threat.id] ?? 0;
      if (strength > 0) {
        residualFactor *= 1 - strength;
      }
    }

    // Even with every control, minor residual risk remains (realistic AIGP principle!)
    residualFactor = Math.max(0.11, residualFactor);

    const mitigatedRisk = rawRisk * residualFactor;
    residualRiskSum += mitigatedRisk;
    interceptedUnits += (rawRisk - mitigatedRisk) * 4.2;

    driftTotal += threat.driftImpact * sev * residualFactor * scenarioMult;
    fairnessLoss += threat.fairnessImpact * sev * residualFactor * scenarioMult;
    shadowExposure += threat.shadowImpact * sev * residualFactor * scenarioMult;

    for (const st of threat.targetStations) {
      stationDamage[st] += rawRisk * residualFactor * 1.35;
    }
  }

  // Add governance baseline reduction from active controls (proactive posture)
  const activeControlCount = CONTROL_LIST.filter((c) => controls[c.id]).length;
  const proactiveBonus = activeControlCount * 1.1;

  const inherentRisk = Math.round(clamp(inherentRiskSum + wave * 0.6, 8, 99));
  const residualRisk = Math.round(
    clamp(residualRiskSum - proactiveBonus + triageModifier.riskOffset + wave * 0.8, 5, 98)
  );
  const riskReductionPct =
    inherentRisk > 0 ? Math.round(clamp(((inherentRisk - residualRisk) / inherentRisk) * 100, 0, 95)) : 0;

  // Latency & throughput trade-offs (realistic operational governance cost)
  let addedLatency = 0;
  let throughputDrag = 0;
  for (const control of CONTROL_LIST) {
    if (controls[control.id]) {
      addedLatency += control.latencyMs;
      throughputDrag += control.throughputCostPct;
    }
  }
  const latencyMs = Math.round(scenario.baseLatencyMs + addedLatency + Math.abs(wave) * 1.8);
  const throughputRps = Math.round(
    scenario.baseThroughputRps * (1 - throughputDrag / 100) + Math.sin(tick * 0.6) * 14
  );

  // Compliance readiness combines active controls + residual risk health
  const controlCoverage = (activeControlCount / CONTROL_LIST.length) * 62;
  const riskHealthBonus = ((100 - residualRisk) / 100) * 38;
  const complianceScore = Math.round(
    clamp(controlCoverage + riskHealthBonus + triageModifier.complianceOffset, 12, 99)
  );

  const fairnessScore = Math.round(clamp(98 - fairnessLoss + (controls['bias-breaker'] ? 3 : 0) + wave * 0.4, 28, 99));
  const driftPsi = Number(clamp(driftTotal + Math.abs(Math.sin(tick * 0.35)) * 0.012, 0.02, 0.72).toFixed(2));
  const shadowPct = Math.round(clamp(shadowExposure, 0, 99));

  // Station health scores (0-100)
  const stationHealth: Record<StationId, number> = {
    'data-vault': 100,
    'training-foundry': 100,
    'conformity-gate': 100,
    'inference-core': 100,
    'audit-monitor': 100,
  };
  for (const st of STATIONS) {
    const bonus =
      (st.id === 'conformity-gate' && controls['conformity-gate'] ? 12 : 0) +
      (st.id === 'inference-core' && controls['bias-breaker'] ? 10 : 0) +
      (st.id === 'inference-core' && controls['hitl-override'] ? 8 : 0) +
      (st.id === 'audit-monitor' && controls['model-cards'] ? 14 : 0) +
      (st.id === 'data-vault' && controls['shadow-proxy'] ? 12 : 0);
    stationHealth[st.id] = Math.round(clamp(96 - stationDamage[st.id] + bonus, 15, 100));
  }

  // NIST AI RMF Function Scores
  const nistScores: NistScores = {
    GOVERN: Math.round(
      clamp(
        34 +
          (controls['conformity-gate'] ? 30 : 0) +
          (controls['shadow-proxy'] ? 24 : 0) +
          (controls['model-cards'] ? 10 : 0) -
          (threats['shadow-ai'].active && !controls['shadow-proxy'] ? 18 : 0),
        15,
        99
      )
    ),
    MAP: Math.round(
      clamp(
        36 +
          (controls['model-cards'] ? 32 : 0) +
          (controls['shadow-proxy'] ? 18 : 0) +
          (controls['conformity-gate'] ? 12 : 0) -
          (threats['vendor-opacity'].active && !controls['model-cards'] ? 16 : 0),
        15,
        99
      )
    ),
    MEASURE: Math.round(
      clamp(
        32 +
          (controls['bias-breaker'] ? 32 : 0) +
          (controls['drift-rollback'] ? 30 : 0) -
          (threats['algorithmic-bias'].active && !controls['bias-breaker'] ? 16 : 0) -
          (threats['data-drift'].active && !controls['drift-rollback'] ? 14 : 0),
        15,
        99
      )
    ),
    MANAGE: Math.round(
      clamp(
        30 +
          (controls['hitl-override'] ? 32 : 0) +
          (controls['drift-rollback'] ? 18 : 0) +
          (controls['conformity-gate'] ? 18 : 0) -
          Math.max(0, residualRisk - 45) * 0.45,
        15,
        99
      )
    ),
  };

  // EU AI Act Article-by-Article Conformity Matrix
  const euConformity: EuConformityItem[] = [
    {
      article: 'Art. 9 & 43',
      requirement: 'Risk Management & Pre-Deployment Conformity',
      linkedControl: 'conformity-gate',
      status: controls['conformity-gate']
        ? residualRisk < 48
          ? 'PASS'
          : 'PARTIAL'
        : 'FAIL',
      detail: controls['conformity-gate']
        ? 'Conformity gate actively screening deployment pipeline.'
        : 'Missing mandatory pre-deployment conformity gate.',
    },
    {
      article: 'Art. 10',
      requirement: 'Data Governance & Bias Examination',
      linkedControl: 'bias-breaker',
      status:
        controls['bias-breaker'] && fairnessScore >= 82
          ? 'PASS'
          : controls['bias-breaker'] || fairnessScore >= 78
          ? 'PARTIAL'
          : 'FAIL',
      detail:
        fairnessScore >= 82
          ? `Fairness integrity at ${fairnessScore}% within parity threshold.`
          : `Subgroup disparity active (Fairness ${fairnessScore}%).`,
    },
    {
      article: 'Art. 11 & 12',
      requirement: 'Technical Documentation & Record-Keeping',
      linkedControl: 'model-cards',
      status: controls['model-cards'] ? 'PASS' : 'FAIL',
      detail: controls['model-cards']
        ? 'Living Model Card & immutable audit ledger active.'
        : 'No automated Model Card or decision audit logging.',
    },
    {
      article: 'Art. 14',
      requirement: 'Effective Human Oversight (HITL)',
      linkedControl: 'hitl-override',
      status: controls['hitl-override'] ? 'PASS' : scenario.euTierBadge === 'HIGH-RISK' ? 'FAIL' : 'PARTIAL',
      detail: controls['hitl-override']
        ? 'HITL Review Pod intercepting high-risk edge cases.'
        : 'No human override pod deployed for high-stakes outputs.',
    },
    {
      article: 'Art. 15 & 26',
      requirement: 'Cybersecurity, DLP & Shadow AI Governance',
      linkedControl: 'shadow-proxy',
      status:
        controls['shadow-proxy'] && shadowPct < 25
          ? 'PASS'
          : controls['shadow-proxy'] || (!threats['shadow-ai'].active && !threats['pii-leakage'].active)
          ? 'PARTIAL'
          : 'FAIL',
      detail: controls['shadow-proxy']
        ? 'Guardrail proxy quarantining shadow endpoints & redacting PII.'
        : 'Shadow AI / PII egress lacks gateway enforcement.',
    },
    {
      article: 'Art. 72',
      requirement: 'Post-Market Monitoring & Drift Response',
      linkedControl: 'drift-rollback',
      status:
        controls['drift-rollback'] && driftPsi < 0.22
          ? 'PASS'
          : controls['drift-rollback'] || driftPsi < 0.16
          ? 'PARTIAL'
          : 'FAIL',
      detail: controls['drift-rollback']
        ? `Continuous PSI monitoring & canary rollback live (PSI ${driftPsi}).`
        : `Post-market drift automation disabled (PSI ${driftPsi}).`,
    },
  ];

  const overallStatus: 'OPTIMAL' | 'ELEVATED' | 'CRITICAL' =
    residualRisk >= 62 || complianceScore < 52
      ? 'CRITICAL'
      : residualRisk >= 36 || complianceScore < 75
      ? 'ELEVATED'
      : 'OPTIMAL';

  return {
    inherentRisk,
    residualRisk,
    riskReductionPct,
    complianceScore,
    fairnessScore,
    driftPsi,
    shadowExposure: shadowPct,
    latencyMs,
    throughputRps,
    interceptedRate: Math.round(interceptedUnits),
    stationHealth,
    nistScores,
    euConformity,
    overallStatus,
  };
}

export function getControlMitigationSummary(controlId: ControlId): string[] {
  const c = CONTROLS[controlId];
  return Object.entries(c.mitigationMap)
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))
    .slice(0, 3)
    .map(([k, v]) => `${k.replace('-', ' ')} (-${Math.round((v ?? 0) * 100)}%)`);
}
