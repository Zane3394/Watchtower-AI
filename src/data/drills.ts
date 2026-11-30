import { CrisisDrillDefinition, ScenarioId, StationId, ThreatId, TriageActionOption } from '../types/governance';

export const CRISIS_DRILLS: Record<ScenarioId, CrisisDrillDefinition> = {
  'hiring-ai': {
    id: 'drill-hiring-audit',
    scenarioId: 'hiring-ai',
    title: 'Regulator Audit Blitz',
    subtitle: 'EU AI Act Annex III + NYC LL144 Bias & Opacity Escalation',
    durationSeconds: 60,
    briefing:
      'An external labor regulator has flagged disproportionate rejection rates in TalentScreen Pro while your resume-parsing vendor pushed an unannounced embedding update. Stabilize residual risk below 35 and resolve incoming escalations before the 60s clock expires.',
    waves: [
      {
        atSecond: 3,
        headline: 'Wave 1: Disparate Impact Ratio drops to 0.71 on Engineering cohort!',
        activateThreats: [{ threatId: 'algorithmic-bias', severity: 86 }],
        spawnEvent: {
          threatId: 'algorithmic-bias',
          stationId: 'inference-core',
          severity: 'critical',
          title: 'Disparate Impact Breach (0.71 < 0.80 Threshold)',
          description:
            'Automated resume scoring shows a 29% selection gap linked to career-gap proxy weighting. Immediate EU AI Act Art. 10 & NYC LL144 exposure.',
          frameworkRef: 'EU AI Act Art. 10 · NYC Local Law 144',
        },
      },
      {
        atSecond: 20,
        headline: 'Wave 2: Upstream vendor silently upgraded parsing embeddings!',
        activateThreats: [
          { threatId: 'vendor-opacity', severity: 78 },
          { threatId: 'data-drift', severity: 68 },
        ],
        spawnEvent: {
          threatId: 'vendor-opacity',
          stationId: 'training-foundry',
          severity: 'high',
          title: 'Unannounced Third-Party Embedding Shift',
          description:
            'Vendor shipped v4.1 embeddings without updated technical documentation or bias re-certification, invalidating the active Model Card.',
          frameworkRef: 'EU AI Act Art. 11 & Art. 25',
        },
      },
      {
        atSecond: 38,
        headline: 'Wave 3: Recruiters spin up unapproved ChatGPT resume screener!',
        activateThreats: [
          { threatId: 'shadow-ai', severity: 80 },
          { threatId: 'pii-leakage', severity: 70 },
        ],
        spawnEvent: {
          threatId: 'shadow-ai',
          stationId: 'data-vault',
          severity: 'critical',
          title: 'Shadow AI Recruiting Endpoint Siphoning Candidate PII',
          description:
            'Regional recruiters bypassed TalentScreen Pro and uploaded 420 candidate resumes to an unvetted external LLM endpoint.',
          frameworkRef: 'GDPR Art. 5 · ISO/IEC 42001 §8',
        },
      },
    ],
  },
  'healthcare-diagnostics': {
    id: 'drill-clinical-drift',
    scenarioId: 'healthcare-diagnostics',
    title: 'Clinical Drift Cascade',
    subtitle: 'Scanner Calibration Shift + False-Negative Triage Spike',
    durationSeconds: 60,
    briefing:
      'Three partner hospitals installed next-gen low-dose X-ray hardware overnight. MedVision Triage is experiencing severe covariate drift and leaking DICOM metadata into telemetry logs. Protect patient safety and satisfy EU AI Act Art. 14 & 72.',
    waves: [
      {
        atSecond: 3,
        headline: 'Wave 1: Covariate drift PSI spikes to 0.41 on new low-dose scanners!',
        activateThreats: [{ threatId: 'data-drift', severity: 88 }],
        spawnEvent: {
          threatId: 'data-drift',
          stationId: 'data-vault',
          severity: 'critical',
          title: 'Severe Clinical Drift (PSI 0.41) — False-Negative Risk',
          description:
            'New hospital imaging hardware shifted pixel intensity distributions, causing MedVision sensitivity to dip below the 96% clinical safety floor.',
          frameworkRef: 'EU AI Act Art. 72 · FDA PCCP',
        },
      },
      {
        atSecond: 21,
        headline: 'Wave 2: Unmasked patient DICOM headers detected in audit stream!',
        activateThreats: [{ threatId: 'pii-leakage', severity: 82 }],
        spawnEvent: {
          threatId: 'pii-leakage',
          stationId: 'audit-monitor',
          severity: 'critical',
          title: 'Unmasked PHI Detected in Diagnostic Telemetry',
          description:
            'Raw patient identifiers leaked past the ingestion transform into post-market logging storage — triggering HIPAA / GDPR breach risk.',
          frameworkRef: 'HIPAA Security Rule · GDPR Art. 32',
        },
      },
      {
        atSecond: 39,
        headline: 'Wave 3: Subgroup accuracy gap emerges for pediatric patients!',
        activateThreats: [{ threatId: 'algorithmic-bias', severity: 76 }],
        spawnEvent: {
          threatId: 'algorithmic-bias',
          stationId: 'inference-core',
          severity: 'high',
          title: 'Clinical Subgroup Recall Disparity',
          description:
            'Triage prioritization under-scores pediatric scans by 14% relative to adult cohorts, risking delayed emergency escalation.',
          frameworkRef: 'EU AI Act Art. 10 & Art. 14',
        },
      },
    ],
  },
  'genai-copilot': {
    id: 'drill-shadow-exfil',
    scenarioId: 'genai-copilot',
    title: 'Shadow AI Exfiltration',
    subtitle: 'Unsanctioned Endpoints + Indirect Prompt Injection Attack',
    durationSeconds: 60,
    briefing:
      'InfoSec telemetry detected rogue GenAI browser extensions siphoning M&A contracts while a poisoned vendor PDF attempts indirect prompt injection against WorkPulse LLM. Contain the shadow sprawl and lock down guardrails.',
    waves: [
      {
        atSecond: 3,
        headline: 'Wave 1: 14 unsanctioned Shadow AI endpoints detected across Finance!',
        activateThreats: [{ threatId: 'shadow-ai', severity: 90 }],
        spawnEvent: {
          threatId: 'shadow-ai',
          stationId: 'data-vault',
          severity: 'critical',
          title: 'Rogue Shadow AI Sprawl Exfiltrating M&A Drafts',
          description:
            'Employees pasted confidential deal memos into unapproved third-party consumer LLMs with training-data retention enabled.',
          frameworkRef: 'NIST AI 600-1 · ISO/IEC 42001',
        },
      },
      {
        atSecond: 20,
        headline: 'Wave 2: Indirect prompt injection payload embedded in uploaded PDF!',
        activateThreats: [
          { threatId: 'prompt-injection', severity: 85 },
          { threatId: 'pii-leakage', severity: 74 },
        ],
        spawnEvent: {
          threatId: 'prompt-injection',
          stationId: 'inference-core',
          severity: 'critical',
          title: 'Indirect Prompt Injection Hijacking RAG Retrieval',
          description:
            'Hidden white-text instructions inside a vendor contract attempted to instruct WorkPulse LLM to dump internal customer PII.',
          frameworkRef: 'OWASP LLM01 · EU AI Act Art. 15(5)',
        },
      },
      {
        atSecond: 38,
        headline: 'Wave 3: Foundation model API deprecated safety filter silently!',
        activateThreats: [{ threatId: 'vendor-opacity', severity: 78 }],
        spawnEvent: {
          threatId: 'vendor-opacity',
          stationId: 'conformity-gate',
          severity: 'high',
          title: 'Upstream GPAI Provider Safety Regression',
          description:
            'External foundation-model provider rolled a silent checkpoint change without Art. 53 summary notice or red-team delta report.',
          frameworkRef: 'EU AI Act Art. 50 & Art. 53',
        },
      },
    ],
  },
};

interface TriageBlueprint {
  threatId: ThreatId;
  stationId: StationId;
  severity: 'critical' | 'high' | 'medium';
  title: string;
  description: string;
  frameworkRef: string;
}

export const DYNAMIC_TRIAGE_TEMPLATES: Record<ThreatId, TriageBlueprint> = {
  'data-drift': {
    threatId: 'data-drift',
    stationId: 'data-vault',
    severity: 'high',
    title: 'Covariate Drift Exceeded PSI 0.25 SLA',
    description:
      'Production feature distributions have shifted materially from validation baselines, increasing silent misclassification risk.',
    frameworkRef: 'EU AI Act Art. 72 · NIST MEASURE 2.6',
  },
  'algorithmic-bias': {
    threatId: 'algorithmic-bias',
    stationId: 'inference-core',
    severity: 'critical',
    title: 'Subgroup Fairness Ratio Breached Four-Fifths Rule',
    description:
      'Live decision telemetry indicates statistically significant adverse impact on a protected subgroup.',
    frameworkRef: 'EU AI Act Art. 10 · NIST MEASURE 2.11',
  },
  'shadow-ai': {
    threatId: 'shadow-ai',
    stationId: 'data-vault',
    severity: 'critical',
    title: 'Unsanctioned Shadow AI Endpoint Detected Off-Grid',
    description:
      'Network egress telemetry flagged enterprise prompts bypassing the approved AI gateway and Model Registry.',
    frameworkRef: 'ISO/IEC 42001 §8 · NIST GOVERN 1.6',
  },
  'pii-leakage': {
    threatId: 'pii-leakage',
    stationId: 'audit-monitor',
    severity: 'critical',
    title: 'Unredacted PII / PHI Detected in Model Pipeline',
    description:
      'Sensitive personal data bypassed ingestion redaction and appeared inside active inference telemetry.',
    frameworkRef: 'GDPR Art. 25 & 33 · EU AI Act Art. 10(5)',
  },
  'prompt-injection': {
    threatId: 'prompt-injection',
    stationId: 'inference-core',
    severity: 'high',
    title: 'Adversarial Prompt Injection Probe Intercepted',
    description:
      'Malformed instruction payloads are attempting to override system governance prompts and exfiltrate context.',
    frameworkRef: 'OWASP LLM01 · EU AI Act Art. 15(5)',
  },
  'vendor-opacity': {
    threatId: 'vendor-opacity',
    stationId: 'training-foundry',
    severity: 'medium',
    title: 'Upstream Model Weight Drift Without Vendor Notice',
    description:
      'Output fingerprints changed on a third-party model dependency with no updated Model Card or change log.',
    frameworkRef: 'EU AI Act Art. 11 & 53 · NIST MAP 4.1',
  },
};

export function buildTriageOptions(threatId: ThreatId): TriageActionOption[] {
  switch (threatId) {
    case 'algorithmic-bias':
      return [
        {
          id: 'opt-breaker',
          label: 'Engage Bias Circuit Breaker',
          tone: 'enforce',
          description: 'Quarantine skewed cohorts & enforce automated parity guardrails.',
          enableControl: 'bias-breaker',
          reduceThreatSeverity: { threatId: 'algorithmic-bias', delta: 35 },
          riskDelta: -18,
          complianceDelta: 12,
          auditSummary: 'Engaged Bias Threshold Circuit Breaker & quarantined affected outputs.',
          aigpNote: 'Operationalizes EU AI Act Art. 10 bias detection & mitigation.',
        },
        {
          id: 'opt-hitl',
          label: 'Route Flagged Decisions to HITL',
          tone: 'hitl',
          description: 'Divert borderline high-stakes outputs to human reviewer pod.',
          enableControl: 'hitl-override',
          reduceThreatSeverity: { threatId: 'algorithmic-bias', delta: 24 },
          riskDelta: -12,
          complianceDelta: 9,
          auditSummary: 'Escalated borderline decisions to Human-in-the-Loop review queue.',
          aigpNote: 'Fulfills EU AI Act Art. 14 effective human oversight.',
        },
        {
          id: 'opt-accept',
          label: 'Log Exception & Monitor Only',
          tone: 'accept',
          description: 'Keep throughput unchanged; document risk acceptance in audit log.',
          riskDelta: 6,
          complianceDelta: -8,
          auditSummary: 'Risk accepted without mitigation — flagged for governance committee review.',
          aigpNote: 'Leaves high-risk non-compliance open; unacceptable for Annex III systems.',
        },
      ];
    case 'shadow-ai':
      return [
        {
          id: 'opt-shadow-proxy',
          label: 'Deploy Shadow AI Guardrail Proxy',
          tone: 'enforce',
          description: 'Capture rogue endpoint, block unsanctioned egress & register asset.',
          enableControl: 'shadow-proxy',
          reduceThreatSeverity: { threatId: 'shadow-ai', delta: 42 },
          riskDelta: -20,
          complianceDelta: 14,
          auditSummary: 'Deployed Shadow AI Discovery Proxy and quarantined off-grid endpoint.',
          aigpNote: 'Closes AI inventory blind spot per ISO/IEC 42001 & NIST GOVERN.',
        },
        {
          id: 'opt-model-card',
          label: 'Onboard to Registry & Model Card',
          tone: 'mitigate',
          description: 'Bring shadow tool under governance documentation & audit logging.',
          enableControl: 'model-cards',
          reduceThreatSeverity: { threatId: 'shadow-ai', delta: 22 },
          riskDelta: -10,
          complianceDelta: 8,
          auditSummary: 'Initiated Shadow AI onboarding into Automated Model Card registry.',
          aigpNote: 'Improves transparency (Art. 11/12) but still requires gateway DLP.',
        },
        {
          id: 'opt-accept',
          label: 'Issue Policy Reminder Only',
          tone: 'accept',
          description: 'Send email reminder without technical enforcement.',
          riskDelta: 7,
          complianceDelta: -7,
          auditSummary: 'Sent acceptable-use reminder; rogue Shadow AI stream remains active.',
          aigpNote: 'Policy without technical guardrails rarely halts shadow AI sprawl.',
        },
      ];
    case 'data-drift':
      return [
        {
          id: 'opt-rollback',
          label: 'Trigger Drift Monitor & Canary Rollback',
          tone: 'enforce',
          description: 'Revert to verified baseline weights & activate continuous PSI guard.',
          enableControl: 'drift-rollback',
          reduceThreatSeverity: { threatId: 'data-drift', delta: 40 },
          riskDelta: -18,
          complianceDelta: 12,
          auditSummary: 'Activated Continuous Drift Monitor and rolled back to validated canary.',
          aigpNote: 'Directly satisfies EU AI Act Art. 72 post-market monitoring.',
        },
        {
          id: 'opt-hitl',
          label: 'Escalate Low-Confidence Cases to HITL',
          tone: 'hitl',
          description: 'Have domain experts verify drifted predictions in real time.',
          enableControl: 'hitl-override',
          reduceThreatSeverity: { threatId: 'data-drift', delta: 25 },
          riskDelta: -12,
          complianceDelta: 8,
          auditSummary: 'Routed low-confidence drifted predictions to HITL reviewers.',
          aigpNote: 'Prevents automation bias during distribution shifts (Art. 14).',
        },
        {
          id: 'opt-accept',
          label: 'Defer Retraining to Next Quarter',
          tone: 'accept',
          description: 'Acknowledge alert without immediate rollback.',
          riskDelta: 6,
          complianceDelta: -6,
          auditSummary: 'Deferred drift remediation; accuracy degradation continues.',
          aigpNote: 'Risks serious-incident reporting duty under EU AI Act Art. 73.',
        },
      ];
    case 'pii-leakage':
      return [
        {
          id: 'opt-dlp',
          label: 'Enforce Guardrail DLP & PII Redaction',
          tone: 'enforce',
          description: 'Enable inline PII scrubbing proxy & quarantine leaked payloads.',
          enableControl: 'shadow-proxy',
          reduceThreatSeverity: { threatId: 'pii-leakage', delta: 40 },
          riskDelta: -19,
          complianceDelta: 13,
          auditSummary: 'Activated inline DLP Guardrail Proxy to scrub PII/PHI egress.',
          aigpNote: 'Enforces GDPR Art. 25 privacy-by-design & data minimization.',
        },
        {
          id: 'opt-audit',
          label: 'Lock Audit Ledger & Notify DPO',
          tone: 'mitigate',
          description: 'Preserve forensic lineage logs and generate incident documentation.',
          enableControl: 'model-cards',
          reduceThreatSeverity: { threatId: 'pii-leakage', delta: 24 },
          riskDelta: -11,
          complianceDelta: 10,
          auditSummary: 'Locked immutable Audit Ledger and triggered DPO breach assessment.',
          aigpNote: 'Supports 72-hour breach assessment & EU AI Act Art. 12 traceability.',
        },
        {
          id: 'opt-accept',
          label: 'Suppress Alert & Continue',
          tone: 'accept',
          description: 'Leave ingestion pipeline untouched.',
          riskDelta: 8,
          complianceDelta: -10,
          auditSummary: 'Suppressed PII alert — elevated regulatory fine exposure.',
          aigpNote: 'High risk of uncontained GDPR/HIPAA violation.',
        },
      ];
    case 'prompt-injection':
      return [
        {
          id: 'opt-gate',
          label: 'Lock Conformity & Input Guardrail Gate',
          tone: 'enforce',
          description: 'Enforce strict prompt sanitization & pre-execution policy verification.',
          enableControl: 'conformity-gate',
          reduceThreatSeverity: { threatId: 'prompt-injection', delta: 36 },
          riskDelta: -16,
          complianceDelta: 11,
          auditSummary: 'Locked Conformity Gate & input sanitization against adversarial payloads.',
          aigpNote: 'Aligns with EU AI Act Art. 15(5) robustness & OWASP LLM01.',
        },
        {
          id: 'opt-proxy',
          label: 'Activate Guardrail Proxy Filter',
          tone: 'mitigate',
          description: 'Block injection signatures and strip indirect untrusted instructions.',
          enableControl: 'shadow-proxy',
          reduceThreatSeverity: { threatId: 'prompt-injection', delta: 32 },
          riskDelta: -15,
          complianceDelta: 10,
          auditSummary: 'Enabled Guardrail Proxy prompt-injection filtering.',
          aigpNote: 'Provides defense-in-depth at inference ingress.',
        },
        {
          id: 'opt-accept',
          label: 'Log Probe Only',
          tone: 'accept',
          description: 'Record injection attempt without blocking execution.',
          riskDelta: 6,
          complianceDelta: -6,
          auditSummary: 'Logged adversarial probe without blocking; core remains exposed.',
          aigpNote: 'Insufficient for active security exploitation.',
        },
      ];
    case 'vendor-opacity':
      return [
        {
          id: 'opt-card',
          label: 'Enforce Automated Model Card & Lineage Lock',
          tone: 'enforce',
          description: 'Pin verified model hash & require automated vendor disclosure.',
          enableControl: 'model-cards',
          reduceThreatSeverity: { threatId: 'vendor-opacity', delta: 40 },
          riskDelta: -16,
          complianceDelta: 13,
          auditSummary: 'Pinned verified weights & enforced Automated Model Card attestation.',
          aigpNote: 'Satisfies EU AI Act Art. 11 & Art. 53 supply-chain transparency.',
        },
        {
          id: 'opt-gate',
          label: 'Hold Release at Conformity Gate',
          tone: 'mitigate',
          description: 'Block upstream update until vendor passes re-certification.',
          enableControl: 'conformity-gate',
          reduceThreatSeverity: { threatId: 'vendor-opacity', delta: 32 },
          riskDelta: -14,
          complianceDelta: 11,
          auditSummary: 'Held vendor update at EU AI Act Conformity Gate pending attestation.',
          aigpNote: 'Prevents unassessed substantial modifications (Art. 25).',
        },
        {
          id: 'opt-accept',
          label: 'Auto-Accept Vendor Upgrade',
          tone: 'accept',
          description: 'Trust upstream defaults without re-testing.',
          riskDelta: 5,
          complianceDelta: -8,
          auditSummary: 'Accepted unverified vendor update — audit trail gap introduced.',
          aigpNote: 'Deployer retains accountability even when using third-party AI.',
        },
      ];
  }
}
