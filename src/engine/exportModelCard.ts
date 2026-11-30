import { CONTROL_LIST } from '../data/controls';
import { SCENARIOS } from '../data/scenarios';
import { THREAT_LIST } from '../data/threats';
import { AuditEntry, ComputedGovernanceMetrics, ControlId, ScenarioId, ThreatId } from '../types/governance';

export function generateModelCardMarkdown(params: {
  scenarioId: ScenarioId;
  threats: Record<ThreatId, { active: boolean; severity: number }>;
  controls: Record<ControlId, boolean>;
  metrics: ComputedGovernanceMetrics;
  auditLog: AuditEntry[];
}): string {
  const { scenarioId, threats, controls, metrics, auditLog } = params;
  const scenario = SCENARIOS[scenarioId];
  const now = new Date().toISOString();

  const activeThreats = THREAT_LIST.filter((t) => threats[t.id].active);
  const activeControls = CONTROL_LIST.filter((c) => controls[c.id]);

  return `# Watchtower AI — Automated Model Card & AIGP Governance Dossier

- **System Name:** ${scenario.modelName} (${scenario.version})
- **Business Scenario:** ${scenario.name} — ${scenario.department}
- **EU AI Act Risk Classification:** ${scenario.euRiskTier}
- **Applicable Frameworks:** ${scenario.frameworks.join(', ')}
- **Generated At:** ${now}
- **Overall Governance Posture:** ${metrics.overallStatus}

---

## 1. Executive Risk & Performance Telemetry
| Metric | Current Value |
| :--- | :--- |
| Inherent Risk Score | ${metrics.inherentRisk} / 100 |
| Residual Risk Score | ${metrics.residualRisk} / 100 |
| Risk Reduction via Controls | ${metrics.riskReductionPct}% |
| Compliance Readiness | ${metrics.complianceScore}% |
| Fairness / Safety Integrity | ${metrics.fairnessScore}% |
| Population Stability Index (Drift PSI) | ${metrics.driftPsi} |
| Shadow AI Exposure | ${metrics.shadowExposure}% |
| End-to-End Governance Latency | ${metrics.latencyMs} ms |
| Effective Throughput | ${metrics.throughputRps} req/s |

---

## 2. NIST AI RMF Posture
- **GOVERN:** ${metrics.nistScores.GOVERN}%
- **MAP:** ${metrics.nistScores.MAP}%
- **MEASURE:** ${metrics.nistScores.MEASURE}%
- **MANAGE:** ${metrics.nistScores.MANAGE}%

---

## 3. EU AI Act Conformity Matrix
${metrics.euConformity
  .map((item) => `- **[${item.status}] ${item.article} — ${item.requirement}:** ${item.detail}`)
  .join('\n')}

---

## 4. Active Risk Vectors (${activeThreats.length})
${
  activeThreats.length === 0
    ? '- None active at snapshot time.'
    : activeThreats
        .map(
          (t) =>
            `- **${t.name}** (Severity: ${threats[t.id].severity}%) — ${t.euActRisk} (${t.aigpReference})`
        )
        .join('\n')
}

---

## 5. Deployed Governance Controls (${activeControls.length} / ${CONTROL_LIST.length})
${
  activeControls.length === 0
    ? '- No governance controls currently active.'
    : activeControls
        .map((c) => `- **${c.name}** (${c.euArticles.join(', ')}) — Latency cost: +${c.latencyMs}ms`)
        .join('\n')
}

---

## 6. Immutable Governance Audit Trail (Latest 12 Events)
${auditLog
  .slice(0, 12)
  .map((e) => `- \`${e.timestamp}\` **[${e.type.toUpperCase()}]** ${e.title} — ${e.detail}`)
  .join('\n')}
`;
}

export function downloadTextFile(filename: string, content: string, mime = 'text/markdown') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
