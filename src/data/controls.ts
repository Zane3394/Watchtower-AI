import { ControlDefinition, ControlId } from '../types/governance';

export const CONTROLS: Record<ControlId, ControlDefinition> = {
  'conformity-gate': {
    id: 'conformity-gate',
    name: 'EU AI Act Conformity Gate',
    shortName: 'Conformity Gate',
    color: '#2563eb',
    description:
      'Pre-deployment assurance portal enforcing risk classification, technical documentation, accuracy thresholds, and sign-off before production release.',
    visualEffect: 'Raises luminous 3D holographic scan barrier at Stage 03.',
    aigpDomain: 'Domain I — Legal Frameworks & Conformity',
    euArticles: ['Art. 9', 'Art. 16', 'Art. 43'],
    nistFunction: 'GOVERN',
    latencyMs: 18,
    throughputCostPct: 6,
    mitigationMap: {
      'vendor-opacity': 0.55,
      'algorithmic-bias': 0.35,
      'prompt-injection': 0.38,
      'data-drift': 0.22,
      'pii-leakage': 0.25,
    },
  },
  'hitl-override': {
    id: 'hitl-override',
    name: 'Human-in-the-Loop (HITL) Override',
    shortName: 'HITL Override',
    color: '#10b981',
    description:
      'Routes low-confidence, high-stakes, or anomalous predictions to qualified human reviewers with kill-switch and decision-reversal authority.',
    visualEffect: 'Deploys floating 3D HITL Review Pod & intercepts flagged packets.',
    aigpDomain: 'Domain IV — Human Oversight & Contestability',
    euArticles: ['Art. 14', 'Art. 86'],
    nistFunction: 'MANAGE',
    latencyMs: 34,
    throughputCostPct: 12,
    mitigationMap: {
      'algorithmic-bias': 0.45,
      'data-drift': 0.42,
      'prompt-injection': 0.44,
      'pii-leakage': 0.22,
    },
  },
  'model-cards': {
    id: 'model-cards',
    name: 'Automated Model Cards & Audit Ledger',
    shortName: 'Model Cards',
    color: '#0ea5e9',
    description:
      'Continuously generates living Model Cards, training-data lineage manifests, and immutable decision logs ready for regulator inspection.',
    visualEffect: 'Activates Audit Ring telemetry beacon & live conformity dossier.',
    aigpDomain: 'Domain II & IV — Transparency & Record-Keeping',
    euArticles: ['Art. 11', 'Art. 12', 'Art. 13'],
    nistFunction: 'MAP',
    latencyMs: 4,
    throughputCostPct: 2,
    mitigationMap: {
      'vendor-opacity': 0.62,
      'pii-leakage': 0.32,
      'algorithmic-bias': 0.24,
      'shadow-ai': 0.22,
    },
  },
  'bias-breaker': {
    id: 'bias-breaker',
    name: 'Bias Threshold Circuit Breaker',
    shortName: 'Bias Breaker',
    color: '#06b6d4',
    description:
      'Real-time fairness monitor computing subgroup parity & four-fifths ratio; automatically quarantines inference batches breaching thresholds.',
    visualEffect: 'Wraps Production Inference Core in protective cyan energy lattice.',
    aigpDomain: 'Domain III — Fairness Assurance & Testing',
    euArticles: ['Art. 10(2)(f)', 'Art. 15'],
    nistFunction: 'MEASURE',
    latencyMs: 11,
    throughputCostPct: 4,
    mitigationMap: {
      'algorithmic-bias': 0.68,
      'data-drift': 0.26,
      'vendor-opacity': 0.18,
    },
  },
  'shadow-proxy': {
    id: 'shadow-proxy',
    name: 'Shadow AI Discovery & Guardrail Proxy',
    shortName: 'Shadow Guard',
    color: '#8b5cf6',
    description:
      'Discovers unsanctioned AI endpoints across enterprise traffic, routes prompts through a PII-redacting gateway, and enforces approved AI registry policy.',
    visualEffect: 'Fires 3D containment tether capturing & sandboxing the Rogue Shadow AI node.',
    aigpDomain: 'Domain I & II — Shadow AI Governance & DLP',
    euArticles: ['Art. 26 (Deployers)', 'ISO 42001 §8'],
    nistFunction: 'GOVERN',
    latencyMs: 9,
    throughputCostPct: 3,
    mitigationMap: {
      'shadow-ai': 0.82,
      'pii-leakage': 0.64,
      'prompt-injection': 0.48,
    },
  },
  'drift-rollback': {
    id: 'drift-rollback',
    name: 'Continuous Drift Monitor & Rollback',
    shortName: 'Drift Rollback',
    color: '#14b8a6',
    description:
      'Tracks PSI, calibration shift, and error telemetry post-deployment; automatically reverts to last verified canary weights when drift breaches SLA.',
    visualEffect: 'Adds orbital calibration rings around Data Vault & Inference Core.',
    aigpDomain: 'Domain IV — Post-Market Monitoring & Incident Response',
    euArticles: ['Art. 72', 'Art. 73'],
    nistFunction: 'MEASURE',
    latencyMs: 6,
    throughputCostPct: 2,
    mitigationMap: {
      'data-drift': 0.74,
      'vendor-opacity': 0.34,
      'prompt-injection': 0.22,
    },
  },
};

export const CONTROL_LIST: ControlDefinition[] = Object.values(CONTROLS);
