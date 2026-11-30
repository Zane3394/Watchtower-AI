import { DomainChapter, UserRoleId } from './domainOne';

/**
 * FLOOR 91 — DOMAIN IV: AI OPERATIONS, MONITORING, INCIDENT RESPONSE & LIFECYCLE GOVERNANCE
 * Hands-On Plain-English Story Mode (5 sequential cases) + AIGP Exam Mode (5 four-option exam cases).
 * Covers: EU AI Act Art. 72 Post-Market Monitoring & ISO 42001 Clause 9, Art. 73 Serious Incident Clocks
 * (2 / 10 / 15 days) + GDPR 72-hr Breach Overlap, Art. 12/19 Log Retention & Independent Audits + CAPA,
 * EU AI Act Art. 25 Substantial Modification & Change Control, Responsible AI Decommissioning & Sunset.
 */
export const DOMAIN_FOUR_STORY_CHAPTERS: DomainChapter[] = [
  {
    id: 'd4-ch1-post-market',
    stepNumber: 1,
    episodeTag: 'DOMAIN IV · CASE 1 OF 5',
    title: 'Silent Model Decay After Launch Day',
    zoneId: 'boardroom',
    zoneName: '01 Post-Market Telemetry Dome',
    aigpTopic: 'Continuous Post-Market Monitoring & Performance KPIs',
    frameworkBadge: 'EU AI Act Art. 72 · ISO 42001 Clause 9',
    recommendedBook: 'iso-42001',
    beaconPos: [0, 0.3, -3.6],
    walkStandPos: { x: 0, z: 0.4, lookX: 0, lookY: 0.25, lookZ: -3.6 },
    whatToLookForIn3D:
      'Walk to the spinning golden Post-Market Telemetry Orrery beneath the starlight glass dome — operations wants to turn off live monitoring dashboards to save cloud costs.',
    roleLens: {
      caio: 'AI governance never ends on launch day — real-world populations shift every single week.',
      'legal-counsel': 'EU AI Act Art. 72 mandates a documented Post-Market Monitoring System for High-Risk AI.',
      'risk-lead': 'Track live accuracy, subgroup fairness drift, and human override rates continuously.',
    },
    situationBrief:
      'Your High-Risk hiring and credit AI systems have been live for 90 days. The cloud operations lead proposes shutting down live drift dashboards and only checking accuracy once a year during annual audits to save $1,200/month in cloud compute.',
    colleagueQuote: {
      speaker: 'Cloud Ops Director',
      quote: '“The model already passed testing before launch — why keep paying for live post-market monitoring?”',
    },
    coachHint:
      'Models decay silently in production as real-world data shifts! EU AI Act Art. 72 and ISO 42001 Clause 9 require active, ongoing Post-Market Monitoring with automated alerts for accuracy drops, bias drift, and abnormal human override spikes.',
    choices: [
      {
        id: 'd4-c1-shutoff',
        label: 'Turn Off Live Monitoring and Check Accuracy Once Per Year',
        summary: 'Violates EU AI Act Art. 72 & misses silent drift',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Silent Drift Went Unnoticed for 10 Months!',
        feedbackBody:
          'Without continuous monitoring, an upstream schema update silently broke income scaling, causing unfair rejections for months before anyone noticed.',
        colleagueReaction: 'Cloud Ops: “Oops — saving $1,200/month just triggered a massive regulatory inquiry!”',
        aigpTakeaway:
          'Plain-English Rule: Launch day is Day 1 of governance, not the finish line. Keep continuous Post-Market Monitoring running.',
        roleSpecificNote: {
          caio: 'Always budget for ongoing AI observability alongside training costs.',
          'legal-counsel': 'EU AI Act Art. 72 explicitly mandates proportionate post-market monitoring throughout the system’s lifetime.',
          'risk-lead': 'Silent failures are far more expensive than lightweight telemetry.',
        },
      },
      {
        id: 'd4-c1-monitor',
        label: 'Keep Continuous Post-Market Monitoring Active With Automated Drift, Bias & Override Thresholds',
        summary: 'Stabilizes the Post-Market Telemetry Orrery',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Post-Market Telemetry Dome Stabilized!',
        feedbackBody:
          'Spot on! You kept continuous observability running with clear KPIs — accuracy, subgroup fairness parity, input/concept drift, and human override spikes — plus automated alert routing to the AI owner, fully satisfying EU AI Act Art. 72 and ISO 42001 Clause 9.',
        colleagueReaction: 'Cloud Ops: “Smart call — our live alert just caught an upstream currency-format bug in 4 minutes!”',
        aigpTakeaway:
          'Key AIGP Rule: Post-Market Monitoring (EU AI Act Art. 72 & ISO 42001 Clause 9) tracks real-world accuracy, fairness drift, and human overrides continuously.',
        roleSpecificNote: {
          caio: 'Live telemetry turns reactive firefighting into proactive trust.',
          'legal-counsel': 'Provides continuous compliance proof for regulators and external auditors.',
          'risk-lead': 'Watching human override rates is one of the fastest early warnings that users stopped trusting the AI.',
        },
      },
      {
        id: 'd4-c1-uptime-only',
        label: 'Track Server Uptime (CPU/Latency) Only — Skip Accuracy & Bias Metrics',
        summary: 'Server can be 99.99% up while making terrible AI decisions',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Green Servers Can Still Ship Broken AI Predictions!',
        feedbackBody:
          'Traditional IT monitoring checks whether the server crashed, not whether the AI’s predictions drifted or became biased against a protected group.',
        colleagueReaction: 'Cloud Ops: “CPU was 100% green while our model’s false-rejection rate doubled!”',
        aigpTakeaway:
          'AI observability must monitor ML quality (drift, accuracy, fairness, overrides) — not just IT uptime.',
        roleSpecificNote: {
          caio: 'Bridge the gap between IT DevOps and AI Risk Governance.',
          'legal-counsel': 'Art. 72 requires evaluating continuous compliance of AI performance, not server pings.',
          'risk-lead': 'Always pair infrastructure telemetry with outcome-level model health KPIs.',
        },
      },
    ],
  },
  {
    id: 'd4-ch2-incident-response',
    stepNumber: 2,
    episodeTag: 'DOMAIN IV · CASE 2 OF 5',
    title: 'Dual-Clock Crisis: Serious AI Incident + Data Leak',
    zoneId: 'shadow-lounge',
    zoneName: '02 Incident Command Room',
    aigpTopic: 'AI Incident Response, EU AI Act Art. 73 Clocks & GDPR 72-Hr Overlap',
    frameworkBadge: 'EU AI Act Art. 73 · GDPR Art. 33 (72 Hours)',
    recommendedBook: 'privacy-aedts',
    beaconPos: [-10.8, 0.3, 2.4],
    walkStandPos: { x: -7.5, z: 2.2, lookX: -10.8, lookY: -0.1, lookZ: 2.4 },
    whatToLookForIn3D:
      'Walk to the West Wing Incident Command Beacon — a live AI outage just misrouted emergency alerts AND leaked EU customer phone numbers.',
    roleLens: {
      caio: 'Contain the harm first (activate fallback), then run your AI Incident Response Playbook without hiding facts.',
      'legal-counsel': 'Track BOTH clocks simultaneously: GDPR 72-hour data breach notice AND EU AI Act Art. 73 serious incident clocks (2 / 10 / 15 days)!',
      'risk-lead': 'Preserve immutable logs for root-cause forensics while restoring safe service.',
    },
    situationBrief:
      'A rogue update to your High-Risk utility-grid AI caused a 4-hour hospital backup-power misrouting (critical infrastructure disruption!) AND exposed 8,000 EU customers’ personal records in a public error log. A manager asks: "Should we quietly fix it over the next 3 weeks and stay quiet?"',
    colleagueQuote: {
      speaker: 'Incident Commander',
      quote: '“We have a critical-infrastructure AI disruption AND a personal data leak — what clocks are ticking right now?”',
    },
    coachHint:
      'TWO urgent legal clocks are ticking! (1) EU AI Act Art. 73 requires reporting widespread / critical-infrastructure serious incidents within 2 DAYS (10 days for death, 15 days max for other serious incidents), AND (2) GDPR Art. 33 requires reporting the personal data breach within 72 HOURS!',
    choices: [
      {
        id: 'd4-c2-quiet',
        label: 'Quietly Patch the Bug Over 3 Weeks Without Notifying Regulators',
        summary: 'Violates BOTH Art. 73 (2-day) & GDPR (72-hr) clocks',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Covering Up a Dual Incident Multiplies Fines!',
        feedbackBody:
          'Waiting 3 weeks blows straight past the 2-day EU AI Act Art. 73 critical-infrastructure clock AND the 72-hour GDPR Art. 33 breach deadline, turning an operational bug into a willful cover-up.',
        colleagueReaction: 'Incident Commander: “Regulators learned about the hospital grid disruption from the news — we’re in deep trouble!”',
        aigpTakeaway:
          'Plain-English Rule: Never hide serious AI incidents — statutory clocks start ticking the moment you become aware.',
        roleSpecificNote: {
          caio: 'Fast, honest incident containment protects people and company reputation.',
          'legal-counsel': 'Missing both Art. 73 and GDPR Art. 33 deadlines triggers stacked penalties.',
          'risk-lead': 'Always run tabletop drills BEFORE a real crisis hits.',
        },
      },
      {
        id: 'd4-c2-playbook',
        label: 'Activate Fallback Kill Switch, Preserve Logs, Notify EU AI Authorities (2-Day Clock) & Data Protection Authority (72-Hr GDPR Clock)',
        summary: 'Turns Incident Command Beacon into controlled emerald',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Dual-Clock AI Incident Contained & Reported!',
        feedbackBody:
          'Textbook crisis leadership! You immediately halted harm with the fallback switch, locked down the exposed error log, preserved forensic audit logs, and filed BOTH timely reports — within 2 days under EU AI Act Art. 73 (critical infrastructure) and within 72 hours under GDPR Art. 33!',
        colleagueReaction: 'Incident Commander: “Fallback stabilized power routing, leak sealed, and both legal notices filed ahead of deadline!”',
        aigpTakeaway:
          'Key AIGP Rule: Memorize the Incident Clocks! EU AI Act Art. 73 = 2 days (widespread/critical infra), 10 days (death), 15 days (general serious incident); GDPR Art. 33 = 72 hours for personal data breaches.',
        roleSpecificNote: {
          caio: 'A unified AI + Privacy + Security incident playbook eliminates confusion during emergencies.',
          'legal-counsel': 'You may file an initial incomplete notice immediately to beat the clock, followed by full root-cause findings.',
          'risk-lead': 'Preserving unaltered model logs is essential for root-cause analysis and CAPA.',
        },
      },
      {
        id: 'd4-c2-gdpr-only',
        label: 'File Only the 72-Hour GDPR Data Breach Notice — Skip the AI Regulator Report',
        summary: 'Misses the 2-day EU AI Act Art. 73 serious-incident duty',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'GDPR Notice Does Not Replace EU AI Act Reporting!',
        feedbackBody:
          'Privacy authorities and AI market-surveillance authorities enforce different laws. A critical-infrastructure AI failure carries its own strict 2-day reporting obligation under EU AI Act Art. 73.',
        colleagueReaction: 'Incident Commander: “The Privacy Regulator got our notice, but the AI Market Surveillance Authority flagged us for missing the 2-day Art. 73 clock!”',
        aigpTakeaway:
          'AI incidents that also leak personal data trigger PARALLEL reporting under both AI law (Art. 73) and privacy law (GDPR Art. 33).',
        roleSpecificNote: {
          caio: 'Coordinate DPO, CISO, and CAIO inside one shared crisis bridge.',
          'legal-counsel': 'Always map multi-regulator notification matrices in advance.',
          'risk-lead': 'Critical-infrastructure AI incidents have the shortest statutory window (2 days!).',
        },
      },
    ],
  },
  {
    id: 'd4-ch3-audit-evidence',
    stepNumber: 3,
    episodeTag: 'DOMAIN IV · CASE 3 OF 5',
    title: 'Independent AI Audit & Missing 6-Month Logs',
    zoneId: 'law-library',
    zoneName: '03 Independent Audit & Log Vault',
    aigpTopic: 'Independent Audits, Art. 12/19 Log Retention & CAPA Remediation',
    frameworkBadge: 'ISO/IEC 42001 Clause 9.2 · EU AI Act Art. 12 & 19',
    recommendedBook: 'iso-42001',
    beaconPos: [10.4, 0.3, 4.2],
    walkStandPos: { x: 7.4, z: 4.5, lookX: 10.4, lookY: 0.1, lookZ: 4.2 },
    whatToLookForIn3D:
      'Walk to the Southeast Independent Audit Vault — the model builder wants to audit their own AI and auto-delete logs every 7 days.',
    roleLens: {
      caio: 'The team that built an AI should NEVER be the sole auditor grading their own homework!',
      'legal-counsel': 'EU AI Act Art. 19/26 require keeping High-Risk AI logs for at least 6 months (unless stricter sector law applies).',
      'risk-lead': 'Close audit findings with tracked CAPA (Corrective & Preventive Actions) and verify the fix actually worked.',
    },
    situationBrief:
      'Your annual ISO 42001 & EU AI Act readiness audit is coming up. The ML team lead volunteers to run the audit on their own model ("to keep it fast") and mentions they currently wipe all High-Risk prediction logs every 7 days to save storage.',
    colleagueQuote: {
      speaker: 'Chief Internal Auditor',
      quote: '“Can the engineers who built the AI audit themselves, and is a 7-day log retention window enough?”',
    },
    coachHint:
      'Two classic governance rules! (1) Audits require INDEPENDENCE (Three Lines of Defense — 3rd Line Internal Audit or external accredited auditor, never the builder grading their own work!), and (2) EU AI Act Art. 19/26 require keeping High-Risk AI logs for AT LEAST 6 MONTHS, with formal CAPA tracking for any gaps found!',
    choices: [
      {
        id: 'd4-c3-self',
        label: 'Let the ML Team Self-Audit and Keep 7-Day Log Auto-Deletion',
        summary: 'Fails audit independence & breaks 6-month log retention',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Self-Auditing + 7-Day Logs Failed Certification!',
        feedbackBody:
          'External ISO 42001 assessors immediately flagged a conflict of interest (1st line auditing itself) and a direct EU AI Act violation for deleting High-Risk logs after 7 days instead of retaining them for at least 6 months.',
        colleagueReaction: 'Internal Auditor: “Certification paused — builders cannot grade their own homework, and our evidence logs are gone!”',
        aigpTakeaway:
          'Plain-English Rule: Audits must be independent (never self-graded!), and High-Risk AI logs must be retained for at least 6 months.',
        roleSpecificNote: {
          caio: 'Preserve clean separation between builders (1st Line), risk/governance (2nd Line), and audit (3rd Line).',
          'legal-counsel': 'EU AI Act Art. 19 & Art. 26 set a 6-month minimum retention floor for High-Risk AI logs.',
          'risk-lead': 'Without 6-month logs, you cannot reconstruct incidents or prove compliance.',
        },
      },
      {
        id: 'd4-c3-independent',
        label: 'Assign Independent 3rd-Line / External Auditors, Enforce 6-Month+ Log Retention & Track CAPA Remediation',
        summary: 'Seals the Independent Audit Vault in emerald',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Audit Independence & Evidence Vault Certified!',
        feedbackBody:
          'Flawless ISO 42001 & EU AI Act governance! Independent auditors objectively review the system, immutable High-Risk logs are retained for at least 6 months (Art. 12/19/26), and every finding gets a root-cause CAPA (Corrective & Preventive Action) plan with owner and verification date.',
        colleagueReaction: 'Internal Auditor: “Clean ISO 42001 certification achieved — immutable logs, zero conflict of interest, and every CAPA closed!”',
        aigpTakeaway:
          'Key AIGP Rule: Credible AI Audits = Independent Auditor (3rd Line or External) + 6-Month Minimum Log Retention (EU AI Act Art. 19/26) + Documented CAPA Remediation.',
        roleSpecificNote: {
          caio: 'Independent assurance gives the Board and customers real confidence.',
          'legal-counsel': 'Satisfies ISO 42001 Clause 9.2 (Internal Audit) & Clause 10 (Continual Improvement / CAPA) plus EU AI Act Art. 12/19.',
          'risk-lead': 'Always re-test after a CAPA fix to confirm the risk is truly gone.',
        },
      },
      {
        id: 'd4-c3-forever',
        label: 'Have Independent Auditors Review It, and Keep All Raw Customer PII Logs Forever (Indefinitely)',
        summary: 'Violates GDPR Storage Limitation by hoarding PII forever',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Retention Needs a Floor AND a Ceiling!',
        feedbackBody:
          'Keeping raw personal data forever breaks GDPR Storage Limitation (Art. 5(1)(e)). Retain High-Risk AI logs for the required statutory window (6 months minimum, or longer if sector law mandates), then securely delete or anonymize!',
        colleagueReaction: 'Internal Auditor: “Great on independence, but our DPO flagged keeping raw PII logs forever!”',
        aigpTakeaway:
          'Balance AI law & Privacy law: meet the 6-month AI log minimum while honoring GDPR storage-limitation ceilings.',
        roleSpecificNote: {
          caio: 'Set clear retention schedules — not too short (7 days) and not infinite.',
          'legal-counsel': 'Align EU AI Act Art. 19 (6+ months) with GDPR Art. 5(1)(e) retention schedules.',
          'risk-lead': 'Minimize PII inside operational logs wherever possible.',
        },
      },
    ],
  },
  {
    id: 'd4-ch4-change-control',
    stepNumber: 4,
    episodeTag: 'DOMAIN IV · CASE 4 OF 5',
    title: 'The "Minor" Vendor Update That Changed Everything',
    zoneId: 'vendor-bay',
    zoneName: '04 Change Control & Modification Hub',
    aigpTopic: 'Change Management, Substantial Modification & Art. 25 Re-Assessment',
    frameworkBadge: 'EU AI Act Art. 25 & 43(4) · Change Control',
    recommendedBook: 'eu-ai-act',
    beaconPos: [10.4, 0.3, -4.6],
    walkStandPos: { x: 7.2, z: -2.0, lookX: 10.4, lookY: 0.1, lookZ: -4.6 },
    whatToLookForIn3D:
      'Walk to the East Wing Change Control Hub — a team wants to repurpose a low-risk resume spell-checker into an automated candidate-ranking AI without a new risk review.',
    roleLens: {
      caio: 'Changing an AI’s intended purpose or making a major model swap requires fresh governance sign-off!',
      'legal-counsel': 'Under EU AI Act Art. 25, repurposing a low-risk AI into a High-Risk use turns YOU into the legal Provider with full Conformity duties!',
      'risk-lead': 'Enforce formal Change Control gates before any major retraining, architecture swap, or new use case goes live.',
    },
    situationBrief:
      'HR originally bought a harmless low-risk AI tool that simply fixes typos in job descriptions. Now a manager silently fine-tunes it to score and auto-reject job applicants — calling it "just a tiny v1.2 feature tweak" so they can skip governance review.',
    colleagueQuote: {
      speaker: 'AI Change Board Lead',
      quote: '“We already approved v1.0 as a typo checker — do we really need a whole new review just to let v1.2 auto-reject job applicants?”',
    },
    coachHint:
      'HUGE AIGP exam rule (EU AI Act Art. 25)! Repurposing a non-High-Risk AI into a High-Risk use (hiring/screening!) OR making a Substantial Modification outside the original pre-approved bounds triggers a FULL new Conformity Assessment — and legally makes YOUR company the Provider!',
    choices: [
      {
        id: 'd4-c4-skip',
        label: 'Treat It as a Minor Patch — Reuse v1.0’s Low-Risk Sign-Off',
        summary: 'Illegal unassessed High-Risk AI deployment (Art. 25)',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'You Just Created an Illegal Uncertified High-Risk AI!',
        feedbackBody:
          'Changing intended purpose from spell-checking to automated hiring jumps straight into Annex III High-Risk territory. Reusing v1.0’s paperwork violates EU AI Act Art. 25 and leaves your company exposed as an unregistered Provider.',
        colleagueReaction: 'Change Board: “Auditors just shut down v1.2 — repurposing into hiring made US the legal Provider!”',
        aigpTakeaway:
          'Plain-English Rule: Change the AI’s intended purpose into High-Risk = YOU become the Provider and must run a brand-new Conformity Assessment!',
        roleSpecificNote: {
          caio: 'Never let "minor version bumps" smuggle High-Risk use cases past Change Control.',
          'legal-counsel': 'EU AI Act Art. 25(1)(c) explicitly shifts full Provider duties onto any deployer who modifies intended purpose into High-Risk.',
          'risk-lead': 'Define clear "Substantial Modification" thresholds in your ML Change Control policy.',
        },
      },
      {
        id: 'd4-c4-reassess',
        label: 'Halt v1.2, Classify as Substantial Modification / New High-Risk Provider Duty & Run Full Re-Assessment + FRIA',
        summary: 'Locks Change Control Hub into compliant emerald',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Change Control & Art. 25 Gate Enforced!',
        feedbackBody:
          'Brilliant catch! Repurposing a spell-checker into candidate rejection is a textbook Art. 25 purpose change into Annex III High-Risk. You blocked the silent rollout, updated the AI Inventory, recognized your new Provider obligations, and required full High-Risk Conformity Assessment + bias testing before launch!',
        colleagueReaction: 'Change Board: “Saved us from a massive Art. 25 violation — v1.2 is queued for full High-Risk testing!”',
        aigpTakeaway:
          'Key AIGP Rule: Under EU AI Act Art. 25 & 43(4), modifying intended purpose into High-Risk OR making a Substantial Modification outside pre-determined bounds triggers a NEW Conformity Assessment and shifts Provider liability to you!',
        roleSpecificNote: {
          caio: 'Strong Change Control stops "scope creep" from quietly breaking your AI compliance.',
          'legal-counsel': 'Note the nuance: routine pre-planned retraining within pre-approved limits does NOT trigger Art. 43(4), whereas unapproved purpose changes ALWAYS do!',
          'risk-lead': 'Tie every model registry promotion to an automated Change Control risk check.',
        },
      },
      {
        id: 'd4-c4-vendor',
        label: 'Launch v1.2 Today and Tell Regulators the Original Spell-Checker Vendor Is Responsible',
        summary: 'Vendor is off the hook once YOU repurpose their tool (Art. 25)',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'You Cannot Blame the Original Vendor After Repurposing!',
        feedbackBody:
          'Under EU AI Act Art. 25(2), once you repurpose a vendor’s low-risk tool into a High-Risk system, the original vendor is relieved of Provider liability for that modified system — the legal duty transfers straight to YOU.',
        colleagueReaction: 'Change Board: “The vendor pointed straight to Art. 25 — they built a spell-checker, not a hiring engine!”',
        aigpTakeaway:
          'Repurposing a third-party AI into High-Risk transfers legal Provider duties from the original vendor onto YOUR organization.',
        roleSpecificNote: {
          caio: 'Own what you modify.',
          'legal-counsel': 'Art. 25(2) explicitly shifts Provider accountability away from the original vendor upon substantial modification.',
          'risk-lead': 'Audit how business teams actually USE approved vendor tools — not just what the invoice says.',
        },
      },
    ],
  },
  {
    id: 'd4-ch5-decommission',
    stepNumber: 5,
    episodeTag: 'DOMAIN IV · CASE 5 OF 5',
    title: 'Responsible AI Retirement & The Final Summit Gate',
    zoneId: 'conformity-gate',
    zoneName: '05 Decommissioning & Master Gate',
    aigpTopic: 'Responsible AI Decommissioning, Data/Weight Sunset & Lifecycle Closure',
    frameworkBadge: 'ISO/IEC 42001 Lifecycle · NIST MANAGE · AIGP Complete',
    recommendedBook: 'aigp-bok',
    beaconPos: [-4.2, 0.3, -7.2],
    walkStandPos: { x: -4.2, z: -3.2, lookX: -4.2, lookY: 0.25, lookZ: -7.2 },
    whatToLookForIn3D:
      'Walk to the Starlight North Window Decommissioning Gate — an obsolete legacy AI is being shut down, and IT wants to just unplug the server while leaving model weights, endpoints, and audit records scattered.',
    roleLens: {
      caio: 'End-of-life is the final phase of the AI lifecycle — retire systems cleanly, transparently, and safely.',
      'legal-counsel': 'Delete unnecessary training PII while archiving required compliance/audit documentation for statutory retention periods!',
      'risk-lead': 'Revoke API keys, sunset shadow copies of model weights, migrate dependent workflows, and update the AI Inventory.',
    },
    situationBrief:
      'Your company is retiring a 4-year-old legacy credit-scoring AI that is being replaced. The IT manager asks: "Can I just pull the power plug tonight, leave the old model weights sitting in an open S3 bucket just in case, and wipe all compliance records?"',
    colleagueQuote: {
      speaker: 'Enterprise Lifecycle Lead',
      quote: '“It’s our final step on Floor 91 — how do we responsibly retire an AI system from start to finish?”',
    },
    coachHint:
      'Responsible AI Decommissioning requires a clean sunset checklist: (1) notify & transition affected users/workflows smoothly, (2) disable endpoints & securely purge/archive old model weights + non-retained personal data so "zombie AI" cannot resurface, (3) preserve required statutory audit/technical docs (e.g., EU AI Act 10-year technical doc retention!), and (4) mark the system Retired in your AI Inventory!',
    choices: [
      {
        id: 'd4-c5-unplug',
        label: 'Just Unplug the Server, Leave Old Model Weights in S3 & Wipe All Audit Docs',
        summary: 'Creates "zombie AI" leaks & breaks statutory doc retention',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Sloppy Retirement Left Zombie AI & Destroyed Legal Records!',
        feedbackBody:
          'Leaving old weights lying around risks data leaks or unauthorized reuse ("zombie AI"), abruptly unplugging breaks downstream teams, and wiping technical documentation breaks the EU AI Act’s 10-year post-market record retention requirement!',
        colleagueReaction: 'Lifecycle Lead: “Downstream apps crashed, someone found the old weights in S3, and Legal needed those archived docs!”',
        aigpTakeaway:
          'Plain-English Rule: Never just "pull the plug" on AI — decommission cleanly while archiving statutory compliance records.',
        roleSpecificNote: {
          caio: 'Responsible governance covers the ENTIRE lifecycle — from idea to retirement.',
          'legal-counsel': 'EU AI Act Art. 18 requires Providers to keep technical documentation for 10 years after market placement!',
          'risk-lead': 'Unretired model artifacts become Shadow AI hazards.',
        },
      },
      {
        id: 'd4-c5-sunset',
        label: 'Execute Full Decommissioning Plan: Transition Users, Revoke Endpoints, Purge Unneeded PII/Weights, Archive Statutory Docs (10-Yr) & Update AI Inventory',
        summary: 'Unlocks the Final 5/5 Floor 91 Key & Watchtower Master Certification!',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Floor 91 Complete — All 4 Watchtower AI Domains Mastered! (5/5 Keys)',
        feedbackBody:
          'Absolute mastery under the stars! You transitioned dependent teams cleanly, revoked endpoints and purged unneeded model weights/PII so zero "zombie AI" can leak, preserved required statutory technical & audit dossiers (10-year EU AI Act retention), and updated the central AI Inventory to Retired. Congratulations — you conquered Watchtower AI!',
        colleagueReaction: 'Lifecycle Lead: “Cleanest AI retirement in company history — all 4 AIGP Domains certified under the Northern Lights!”',
        aigpTakeaway:
          'Key AIGP Rule: Responsible AI Decommissioning = Smooth User Transition + Endpoint/Weight Sunset + Privacy-Compliant Data Deletion + Statutory Archive Retention (10-Yr Docs) + AI Inventory Closure.',
        roleSpecificNote: {
          caio: 'You have guided the entire organization end-to-end across Domains I, II, III, and IV!',
          'legal-counsel': 'Distinguishes GDPR deletion of personal data from EU AI Act Art. 18 10-year technical documentation archiving.',
          'risk-lead': 'Zero zombie models, zero broken downstream dependencies, 100% audit trail.',
        },
      },
      {
        id: 'd4-c5-leave-running',
        label: 'Leave the Old Model Running Quietly Forever in Parallel With Zero Owner',
        summary: 'Creates an unmonitored orphaned AI liability',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Orphaned AI Systems Are Ticking Compliance Bombs!',
        feedbackBody:
          'An unowned legacy model keeps accruing security bugs, drift, and privacy exposure with nobody watching it.',
        colleagueReaction: 'Lifecycle Lead: “Six months later, an unowned legacy endpoint was still silently scoring live accounts!”',
        aigpTakeaway:
          'Every live AI needs an active accountable owner; if no longer needed, formally decommission it.',
        roleSpecificNote: {
          caio: 'Eliminate orphaned AI from your inventory.',
          'legal-counsel': 'Unmonitored live High-Risk systems continue accruing legal liability.',
          'risk-lead': 'Decommissioning shrinks your attack surface and compliance cost.',
        },
      },
    ],
  },
];

/**
 * FLOOR 91 — AIGP EXAM MODE (4-Option Plain-English Exam Vignettes)
 * Tests high-yield IAPP AIGP Domain IV exam traps!
 */
export const DOMAIN_FOUR_EXAM_CHAPTERS: DomainChapter[] = [
  {
    id: 'd4-ch1-post-market',
    stepNumber: 1,
    episodeTag: 'EXAM MODE · DOMAIN IV · CASE 1 OF 5',
    title: 'Provider vs. Deployer Post-Market Monitoring Split',
    zoneId: 'boardroom',
    zoneName: '01 Post-Market Telemetry Dome',
    aigpTopic: 'EU AI Act Art. 72 (Provider) vs. Art. 26 (Deployer) Operational Duties',
    frameworkBadge: 'EU AI Act Art. 26 & Art. 72',
    recommendedBook: 'eu-ai-act',
    beaconPos: [0, 0.3, -3.6],
    walkStandPos: { x: 0, z: 0.4, lookX: 0, lookY: 0.25, lookZ: -3.6 },
    whatToLookForIn3D:
      'Exam Mode at the Telemetry Dome: A hospital deploys a vendor-built High-Risk AI and notices strange predictions — who is responsible for what under EU AI Act Art. 26 vs. Art. 72?',
    roleLens: {
      caio: 'Know the exact hand-off between the AI Builder (Provider) and the AI User (Deployer) after launch.',
      'legal-counsel': 'Art. 72 puts the Post-Market Monitoring System on the Provider; Art. 26 requires Deployers to monitor operation, suspend risky use, and notify the Provider!',
      'risk-lead': 'Never assume the vendor sees your live hospital/customer issues unless you actively monitor and report back.',
    },
    situationBrief:
      'A hospital (Deployer) buys a High-Risk radiology AI from a software vendor (Provider). Three months into live use, doctors notice false negatives spiking on a new scanner model. The hospital argues: "Post-Market Monitoring is 100% the vendor’s job under Art. 72 — we don’t have to do anything!" What is the exact AIGP exam answer?',
    colleagueQuote: {
      speaker: 'Hospital Compliance Officer',
      quote: '“Since we’re the Deployer and not the Provider, don’t we have zero operational monitoring duties once it’s installed?”',
    },
    coachHint:
      'Classic IAPP Provider vs. Deployer split! The Provider builds and runs the formal Art. 72 Post-Market Monitoring System, BUT under Art. 26(5) the Deployer MUST monitor live operation according to instructions, inform the Provider & authorities immediately when risk appears, and SUSPEND use if it poses a risk!',
    choices: [
      {
        id: 'd4-ex1-provider-only',
        label: 'A. Correct — only Providers have post-market duties; Deployers can keep using the AI until the vendor sends a patch.',
        summary: 'Ignores mandatory EU AI Act Art. 26 Deployer duties',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Deployers Have Active Operational Duties Under Art. 26!',
        feedbackBody:
          'Under EU AI Act Art. 26, Deployers must actively monitor AI operation, verify input data relevance, immediately alert the Provider/authorities upon discovering risk, and suspend unsafe use.',
        colleagueReaction: 'Compliance Officer: “Whoa — keeping a broken scanner AI live while waiting on the vendor violates Art. 26!”',
        aigpTakeaway:
          'Exam Rule: Provider = Art. 72 Post-Market Monitoring Plan; Deployer = Art. 26 live operational monitoring, risk notification & immediate suspension if unsafe.',
        roleSpecificNote: {
          caio: 'Trustworthy AI operations is a two-way street between vendor and enterprise.',
          'legal-counsel': 'Art. 26(5) explicitly obligates Deployers to suspend use and notify Providers when serious risk arises.',
          'risk-lead': 'Hardware changes (like a new scanner!) are a top real-world trigger of covariate/input drift.',
        },
      },
      {
        id: 'd4-ex1-shared',
        label:
          'B. Incorrect — while the Provider owns the formal Art. 72 Post-Market Monitoring System, the Deployer MUST monitor live use under Art. 26, immediately suspend unsafe operation, and notify the Provider (and authorities if a serious incident occurred).',
        summary: 'Exact EU AI Act Art. 26 + Art. 72 shared-responsibility answer',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Correct — Mastered Provider vs. Deployer Operations!',
        feedbackBody:
          'Spot on! Post-market safety is a shared loop: the Provider maintains the overarching Art. 72 monitoring system, while the Deployer monitors local operation (Art. 26), ensures input data matches intended specs (like compatible scanners!), suspends risky use immediately, and feeds incidents back to the Provider.',
        colleagueReaction: 'Compliance Officer: “Paused the new scanner feed and alerted the vendor right away — crystal clear!”',
        aigpTakeaway:
          'Exam Rule: Art. 72 = Provider Post-Market Monitoring System; Art. 26 = Deployer operational monitoring, input relevance, suspension on risk & Provider notification.',
        roleSpecificNote: {
          caio: 'Clear vendor-enterprise escalation loops save lives and prevent fines.',
          'legal-counsel': 'Deployers also must keep auto-generated logs under their control for at least 6 months (Art. 26(6)).',
          'risk-lead': 'Always re-validate AI accuracy whenever upstream hardware or workflows change.',
        },
      },
      {
        id: 'd4-ex1-retrain',
        label: 'C. The hospital must re-engineer the vendor’s proprietary neural weights themselves without telling the vendor.',
        summary: 'Unapproved modification turns hospital into the legal Provider (Art. 25)',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Modifying Vendor Weights Shifts Full Provider Liability to You!',
        feedbackBody:
          'Hacking or substantially modifying a vendor’s High-Risk AI transfers full Provider conformity obligations onto the hospital under Art. 25.',
        colleagueReaction: 'Compliance Officer: “Good catch — we should suspend and escalate to the vendor, not hack their weights!”',
        aigpTakeaway:
          'Deployers should report risks and suspend unsafe use — not make unapproved modifications to vendor AI.',
        roleSpecificNote: {
          caio: 'Hold vendors accountable via SLAs and escalation clauses.',
          'legal-counsel': 'Art. 25 shifts Provider status if a deployer substantially modifies a High-Risk system.',
          'risk-lead': 'Pause unsafe feeds first, then coordinate validated updates with the vendor.',
        },
      },
      {
        id: 'd4-ex1-delete',
        label: 'D. Delete the new scanner’s logs so the hospital’s aggregate accuracy looks normal.',
        summary: 'Destroys mandatory Art. 26(6) operational logs',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Never Alter or Delete Mandatory Operational Logs!',
        feedbackBody:
          'EU AI Act Art. 26(6) requires Deployers to preserve automatically generated High-Risk AI logs under their control for at least 6 months.',
        colleagueReaction: 'Compliance Officer: “Preserving every log untouched is mandatory for investigation.”',
        aigpTakeaway:
          'Keep operational AI logs intact for at least 6 months under Art. 26(6).',
        roleSpecificNote: {
          caio: 'Honest telemetry is non-negotiable.',
          'legal-counsel': 'Tampering with compliance logs is a severe aggravating factor in enforcement.',
          'risk-lead': 'Those exact failure logs are what the vendor needs to fix the calibration bug.',
        },
      },
    ],
  },
  {
    id: 'd4-ch2-incident-response',
    stepNumber: 2,
    episodeTag: 'EXAM MODE · DOMAIN IV · CASE 2 OF 5',
    title: 'Exact EU AI Act Art. 73 Incident Clocks (2 / 10 / 15 Days)',
    zoneId: 'shadow-lounge',
    zoneName: '02 Incident Command Room',
    aigpTopic: 'Statutory Serious Incident Notification Deadlines',
    frameworkBadge: 'EU AI Act Art. 73(2)–(4)',
    recommendedBook: 'eu-ai-act',
    beaconPos: [-10.8, 0.3, 2.4],
    walkStandPos: { x: -7.5, z: 2.2, lookX: -10.8, lookY: -0.1, lookZ: 2.4 },
    whatToLookForIn3D:
      'Exam Mode at the Incident Command Room: Match the exact EU AI Act Art. 73 statutory reporting deadline when a High-Risk AI causes a fatality vs. critical-infrastructure disruption vs. a general serious incident.',
    roleLens: {
      caio: 'Know the exact 3 Art. 73 numbers cold — they are one of the highest-yield facts on the AIGP exam!',
      'legal-counsel': 'Art. 73(2)-(4): 15 days general max, 10 days death, 2 days widespread infringement or critical-infrastructure disruption!',
      'risk-lead': 'Always submit an initial incomplete report to beat the clock rather than waiting for a finished investigation.',
    },
    situationBrief:
      'A High-Risk autonomous industrial robot malfunctions and causes a worker’s death, while a separate AI outage disrupts a national electric grid. Your legal intern asks for the exact maximum reporting windows under EU AI Act Art. 73 — and asks whether you can wait until the full root-cause investigation finishes before sending the first notice. What is the exact exam answer?',
    colleagueQuote: {
      speaker: 'Regulatory Counsel',
      quote: '“Quick — what are the exact EU AI Act Art. 73 deadlines for a death, a critical-infrastructure outage, and a general serious incident?”',
    },
    coachHint:
      'Memorize "2 – 10 – 15"! 2 DAYS = widespread infringement or serious & irreversible critical-infrastructure disruption; 10 DAYS = death of a person; 15 DAYS = general serious incident max. AND Art. 73(5) explicitly allows filing an INITIAL INCOMPLETE REPORT first to meet the deadline, followed by a complete report!',
    choices: [
      {
        id: 'd4-ex2-72h',
        label: 'A. All EU AI Act serious incidents share a single flat 72-hour deadline identical to GDPR, and you must wait until investigation finishes.',
        summary: 'Confuses GDPR 72-hr rule with EU AI Act Art. 73 tiered clocks',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Don’t Confuse GDPR (72 Hours) With EU AI Act Art. 73 (2 / 10 / 15 Days)!',
        feedbackBody:
          '72 hours is GDPR Art. 33 (personal data breach). EU AI Act Art. 73 uses a three-tier clock (2 / 10 / 15 days) and allows initial incomplete notices to beat the clock.',
        colleagueReaction: 'Counsel: “Aha! GDPR is 72 hours, whereas EU AI Act Art. 73 is 2 / 10 / 15 days!”',
        aigpTakeaway:
          'Keep the two statutes separate: GDPR Breach = 72 hours; EU AI Act Serious Incident = 2 / 10 / 15 days.',
        roleSpecificNote: {
          caio: 'Precision on statutory timelines sets AIGP leaders apart.',
          'legal-counsel': 'Art. 73(2)-(5) spells out all three tiers plus initial incomplete reporting.',
          'risk-lead': 'Never delay initial notice waiting for 100% forensics.',
        },
      },
      {
        id: 'd4-ex2-21015',
        label:
          'B. 2 days for widespread / critical-infrastructure disruption, 10 days for death of a person, and 15 days max for other serious incidents — and you MUST file an initial incomplete report on time if investigation is still underway.',
        summary: 'Exact EU AI Act Art. 73(2)–(5) rule',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Correct — Nailed the 2 / 10 / 15-Day Art. 73 Clocks!',
        feedbackBody:
          '100% exact! Under EU AI Act Art. 73: immediately and no later than 2 days (widespread infringement or critical infrastructure disruption), 10 days (death), or 15 days (other serious incidents) — with Art. 73(5) permitting an initial incomplete notice followed by a full report once root cause is complete.',
        colleagueReaction: 'Counsel: “2 / 10 / 15 days locked into our crisis runbook — initial notices filed right on time!”',
        aigpTakeaway:
          'Exam Rule: EU AI Act Art. 73 Clocks = 2 days (widespread / critical infra), 10 days (death), 15 days (general serious incident). File an initial incomplete report if needed to meet the clock!',
        roleSpecificNote: {
          caio: 'Every executive incident runbook should display 72h (GDPR) and 2/10/15d (EU AI Act) side-by-side.',
          'legal-counsel': 'Note: the clock starts as soon as a causal link (or reasonable likelihood of one) between the AI and the incident is established.',
          'risk-lead': 'Rapid initial disclosure + transparent follow-up builds regulator credibility.',
        },
      },
      {
        id: 'd4-ex2-30days',
        label: 'C. 30 days for all incidents, extendable to 90 days if the AI is certified under ISO 42001.',
        summary: 'Incorrect — ISO certification does not extend Art. 73 deadlines',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'ISO 42001 Never Extends Statutory Reporting Clocks!',
        feedbackBody:
          'Voluntary ISO certification helps you manage risk well, but it never overrides or extends mandatory EU AI Act Art. 73 deadlines (2 / 10 / 15 days).',
        colleagueReaction: 'Counsel: “ISO 42001 is awesome governance, but statutory clocks are strictly 2 / 10 / 15 days.”',
        aigpTakeaway:
          'Voluntary standards (ISO 42001 / NIST RMF) support compliance but never extend hard legal reporting deadlines.',
        roleSpecificNote: {
          caio: 'Standards help you prepare; laws set hard deadlines.',
          'legal-counsel': 'Never cite ISO compliance to delay a statutory Art. 73 report.',
          'risk-lead': 'Build the exact 2/10/15-day triggers straight into your incident ticketing system.',
        },
      },
      {
        id: 'd4-ex2-wait',
        label: 'D. Wait until full forensic root-cause analysis finishes (even if it takes 45 days) before contacting authorities.',
        summary: 'Violates Art. 73(5) timely initial notification rule',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Never Wait 45 Days for a Complete Investigation!',
        feedbackBody:
          'Art. 73(5) specifically allows an initial incomplete report so authorities are alerted immediately within 2 / 10 / 15 days while investigation continues.',
        colleagueReaction: 'Counsel: “We’ll send an initial notice today and follow up with full forensics!”',
        aigpTakeaway:
          'Art. 73(5): To meet the clock, file an initial incomplete report first, then send the complete report later.',
        roleSpecificNote: {
          caio: 'Early transparency beats late perfection.',
          'legal-counsel': 'Both GDPR Art. 33(4) and EU AI Act Art. 73(5) allow phased incident reporting.',
          'risk-lead': 'Fast alerting lets authorities warn other deployers using the same AI system.',
        },
      },
    ],
  },
  {
    id: 'd4-ch3-audit-evidence',
    stepNumber: 3,
    episodeTag: 'EXAM MODE · DOMAIN IV · CASE 3 OF 5',
    title: 'ISO 42001 PDCA Loop & External vs. Internal Conformity',
    zoneId: 'law-library',
    zoneName: '03 Independent Audit & Log Vault',
    aigpTopic: 'ISO 42001 Plan-Do-Check-Act & EU AI Act Art. 43 Notified Body Trigger',
    frameworkBadge: 'ISO/IEC 42001 (PDCA) · EU AI Act Art. 43',
    recommendedBook: 'iso-42001',
    beaconPos: [10.4, 0.3, 4.2],
    walkStandPos: { x: 7.4, z: 4.5, lookX: 10.4, lookY: 0.1, lookZ: 4.2 },
    whatToLookForIn3D:
      'Exam Mode at the Independent Audit Vault: A company deploys a High-Risk biometric identification AI WITHOUT applying harmonized EU standards — can they still self-assess?',
    roleLens: {
      caio: 'Know when internal self-assessment (Annex VI) is allowed vs. when an external Notified Body (Annex VII) is mandatory!',
      'legal-counsel': 'For High-Risk biometric systems where harmonized standards are NOT applied, EU AI Act Art. 43(1) requires third-party Notified Body assessment!',
      'risk-lead': 'Tie audit findings directly into ISO 42001’s Plan-Do-Check-Act continual improvement cycle.',
    },
    situationBrief:
      'A vendor builds a High-Risk remote biometric identification AI (Annex III point 1) and chooses NOT to apply official EU harmonized standards because they prefer their own custom test method. Can they simply self-assess conformity internally under Annex VI and slap on a CE mark?',
    colleagueQuote: {
      speaker: 'Lead ISO / EU Assessor',
      quote: '“We skipped the official EU harmonized standards on our biometric AI — can we still just sign an internal Annex VI self-assessment?”',
    },
    coachHint:
      'High-yield EU AI Act Art. 43 exam trap! Most Annex III High-Risk AI systems CAN use internal self-assessment (Annex VI), EXCEPT biometric systems when harmonized standards are NOT applied (or don’t exist yet) — those MUST go through an independent third-party NOTIFIED BODY (Annex VII)!',
    choices: [
      {
        id: 'd4-ex3-self',
        label: 'A. Yes — every Annex III High-Risk AI system can always use internal self-assessment regardless of standards.',
        summary: 'Misses the mandatory Notified Body rule for biometrics',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Biometrics Without Harmonized Standards Require a Notified Body!',
        feedbackBody:
          'EU AI Act Art. 43(1) makes third-party Notified Body conformity assessment (Annex VII) mandatory for Annex III biometric systems whenever harmonized standards are not applied in full.',
        colleagueReaction: 'Assessor: “Good catch — our CE mark would have been invalid without a Notified Body!”',
        aigpTakeaway:
          'Exam Rule: Most Annex III AI = internal self-assessment (Annex VI), BUT Biometrics without harmonized standards = Mandatory External Notified Body (Annex VII)!',
        roleSpecificNote: {
          caio: 'Plan extra lead time and budget when third-party Notified Bodies are required.',
          'legal-counsel': 'Art. 43(1) specifically elevates biometric systems to third-party conformity when harmonized standards aren’t followed.',
          'risk-lead': 'Using harmonized standards streamlines audits and reduces custom-methodology risk.',
        },
      },
      {
        id: 'd4-ex3-notified',
        label:
          'B. No — because it is an Annex III biometric system not applying harmonized standards in full, EU AI Act Art. 43 requires an independent third-party Notified Body conformity assessment (Annex VII) before CE marking.',
        summary: 'Exact EU AI Act Art. 43(1) conformity rule',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Correct — Beat the Art. 43 Notified Body Trap!',
        feedbackBody:
          'Spot on! Most Annex III High-Risk AI can self-assess (Annex VI), but Biometrics without full harmonized standards (and regulated physical products like medical devices under Annex I) require an independent third-party Notified Body (Annex VII) before affixing the CE mark!',
        colleagueReaction: 'Assessor: “Engaging an accredited Notified Body now — zero risk of an invalid CE mark!”',
        aigpTakeaway:
          'Exam Rule: EU AI Act Art. 43 Conformity: Annex VI = Internal Self-Assessment (most Annex III); Annex VII = Third-Party Notified Body (Biometrics without harmonized standards + Annex I regulated safety products).',
        roleSpecificNote: {
          caio: 'Understanding conformity paths prevents costly launch delays.',
          'legal-counsel': 'Don’t forget: after Conformity Assessment, sign the EU Declaration of Conformity (Art. 47), affix CE Mark (Art. 48), and register in the EU Database (Art. 49)!',
          'risk-lead': 'Feed every Notified Body finding back into ISO 42001’s Act/CAPA loop.',
        },
      },
      {
        id: 'd4-ex3-dpo',
        label: 'C. They only need a quick email sign-off from their internal Data Protection Officer (DPO).',
        summary: 'DPO advises on privacy — cannot replace a Notified Body',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'An Internal DPO Is Not an Accredited Notified Body!',
        feedbackBody:
          'A DPO provides vital independent privacy advice, but EU AI Act Art. 43 requires an officially designated external Notified Body for Annex VII assessment.',
        colleagueReaction: 'Assessor: “Right — the DPO advises internally, whereas a Notified Body is externally accredited!”',
        aigpTakeaway:
          'Distinguish internal governance roles (DPO/CAIO) from externally designated EU Notified Bodies.',
        roleSpecificNote: {
          caio: 'Respect the legal boundaries of each assurance role.',
          'legal-counsel': 'Notified Bodies are designated by national notifying authorities under EU AI Act Chapter III Section 4.',
          'risk-lead': 'Involve your DPO early, AND engage a Notified Body when Art. 43 requires one.',
        },
      },
      {
        id: 'd4-ex3-exempt',
        label: 'D. Because they invented a custom testing method, the system is exempt from CE marking entirely.',
        summary: 'Custom methods never create an exemption from EU AI Act',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Skipping Standards Adds Scrutiny — Never an Exemption!',
        feedbackBody:
          'Skipping harmonized standards triggers MORE external oversight (Notified Body review), never an exemption from CE marking.',
        colleagueReaction: 'Assessor: “Skipping standards actually raises our audit bar rather than lowering it!”',
        aigpTakeaway:
          'Following harmonized EU standards grants a "presumption of conformity"; skipping them requires proving compliance via stricter external review.',
        roleSpecificNote: {
          caio: 'Adopt harmonized ISO/CEN-CENELEC standards whenever available.',
          'legal-counsel': 'Art. 40 explains the presumption of conformity for harmonized standards.',
          'risk-lead': 'Standardized benchmarks also make cross-vendor comparisons far cleaner.',
        },
      },
    ],
  },
  {
    id: 'd4-ch4-change-control',
    stepNumber: 4,
    episodeTag: 'EXAM MODE · DOMAIN IV · CASE 4 OF 5',
    title: 'Continuous Learning vs. Substantial Modification Nuance',
    zoneId: 'vendor-bay',
    zoneName: '04 Change Control & Modification Hub',
    aigpTopic: 'Pre-Determined Change Plans vs. Substantial Modification (Art. 43(4))',
    frameworkBadge: 'EU AI Act Art. 43(4) · FDA PCCP / MLOps',
    recommendedBook: 'eu-ai-act',
    beaconPos: [10.4, 0.3, -4.6],
    walkStandPos: { x: 7.2, z: -2.0, lookX: 10.4, lookY: 0.1, lookZ: -4.6 },
    whatToLookForIn3D:
      'Exam Mode at the Change Control Hub: Distinguish routine pre-approved retraining within bounded limits from an unapproved Substantial Modification!',
    roleLens: {
      caio: 'Pre-approve safe retraining boundaries up front so routine updates stay fast while truly risky changes hit the brake!',
      'legal-counsel': 'EU AI Act Art. 43(4) explicitly excludes pre-determined changes documented in the original technical dossier from triggering a fresh Conformity Assessment!',
      'risk-lead': 'Require guardrails, regression tests, and rollback limits inside every Pre-Determined Change Plan.',
    },
    situationBrief:
      'A certified High-Risk fraud AI was originally approved with a documented, bounded monthly retraining protocol inside its Annex IV technical dossier (same intended purpose, same features, automated safety & fairness guardrails verified each cycle). Does every routine monthly retrain inside those pre-approved limits automatically trigger a brand-new EU Conformity Assessment under Art. 43(4)?',
    colleagueQuote: {
      speaker: 'VP of MLOps Governance',
      quote: '“Our monthly retraining was already documented and bounded in our original Annex IV dossier — do we have to re-certify from scratch every 30 days?”',
    },
    coachHint:
      'Subtle A+ AIGP exam distinction! Under EU AI Act Art. 43(4), changes that were PRE-DETERMINED by the provider at the time of initial Conformity Assessment and documented in the technical dossier do NOT count as a "Substantial Modification." Only UNPLANNED major changes or intended-purpose shifts trigger a brand-new Conformity Assessment!',
    choices: [
      {
        id: 'd4-ex4-always',
        label: 'A. Yes — even a single pre-approved weight update automatically voids Conformity Assessment under EU law.',
        summary: 'Misses the Art. 43(4) pre-determined change carve-out',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Art. 43(4) Specifically Protects Pre-Determined Bounded Updates!',
        feedbackBody:
          'EU lawmakers recognized that AI systems need routine updates to fight drift. Changes that are pre-determined and bounded in the original technical documentation do NOT require starting Conformity Assessment from zero.',
        colleagueReaction: 'VP MLOps: “Phew! Pre-determined bounded updates stay agile without repeating full audits every month!”',
        aigpTakeaway:
          'Exam Rule: Art. 43(4) carves out PRE-DETERMINED changes documented in initial Annex IV docs from "Substantial Modification."',
        roleSpecificNote: {
          caio: 'Design Pre-Determined Change Control Plans (like FDA PCCP & EU Art. 43(4)) before launch!',
          'legal-counsel': 'Document exact retraining bounds, metrics, and guardrails in your initial Annex IV technical dossier.',
          'risk-lead': 'Bounded automated updates prevent both compliance paralysis AND unchecked model drift.',
        },
      },
      {
        id: 'd4-ex4-predetermined',
        label:
          'B. No — changes that were pre-determined, bounded, and documented in the initial Annex IV technical dossier do NOT constitute a Substantial Modification under Art. 43(4); only changes outside those pre-approved bounds (or purpose changes) trigger a new Conformity Assessment.',
        summary: 'Exact EU AI Act Art. 43(4) nuance',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Correct — Mastered the Art. 43(4) Change-Control Nuance!',
        feedbackBody:
          'Textbook AIGP mastery! EU AI Act Art. 43(4) explicitly states that continuous-learning updates pre-determined by the provider at initial conformity assessment (and captured in the technical documentation) are NOT substantial modifications. Stepping outside those bounds or changing intended purpose DOES trigger full re-assessment!',
        colleagueReaction: 'VP MLOps: “Crystal clear — routine bounded retrains roll smoothly, while any out-of-bounds change triggers full re-certification!”',
        aigpTakeaway:
          'Exam Rule: EU AI Act Art. 43(4) = Pre-determined, bounded changes documented in Annex IV do NOT trigger new Conformity Assessment; unplanned major changes or purpose shifts DO.',
        roleSpecificNote: {
          caio: 'This is how mature AI teams stay fast AND compliant simultaneously.',
          'legal-counsel': 'Mirrors the FDA’s Predetermined Change Control Plan (PCCP) concept for AI medical devices!',
          'risk-lead': 'Enforce automated regression checks to prove every retrain stays inside pre-approved bounds.',
        },
      },
      {
        id: 'd4-ex4-never',
        label: 'C. No change to an AI system ever triggers re-assessment once it gets its first CE mark.',
        summary: 'Ignores Substantial Modification re-assessment rules',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Unplanned Substantial Modifications DO Require Re-Assessment!',
        feedbackBody:
          'A CE mark is not a blank check forever. If you make an unplanned substantial modification or change the AI’s intended purpose, Art. 43(4) requires a brand-new Conformity Assessment.',
        colleagueReaction: 'VP MLOps: “Got it — pre-approved bounded retrains are fine, but major unplanned changes need a fresh review!”',
        aigpTakeaway:
          'Substantial modifications outside pre-approved bounds ALWAYS require a new Conformity Assessment.',
        roleSpecificNote: {
          caio: 'Draw a crisp bright line between routine maintenance and substantial modification.',
          'legal-counsel': 'Art. 43(4) sets both the trigger (substantial modification) and the carve-out (pre-determined changes).',
          'risk-lead': 'Maintain versioned model lineage so you can prove every release stayed inside bounds.',
        },
      },
      {
        id: 'd4-ex4-ban-retrain',
        label: 'D. Continuous retraining of High-Risk AI models is completely prohibited in the EU.',
        summary: 'Incorrect — bounded post-launch learning is explicitly allowed',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Bounded Continuous Learning Is Allowed Under the EU AI Act!',
        feedbackBody:
          'The EU AI Act explicitly accommodates models that continue learning after launch, provided risk controls prevent biased feedback loops (Art. 15) and pre-determined bounds are documented (Art. 43(4)).',
        colleagueReaction: 'VP MLOps: “Awesome — we just need documented guardrails against biased feedback loops!”',
        aigpTakeaway:
          'EU AI Act Art. 15(4) & 43(4) allow continuous learning when protected against biased feedback loops and bounded in docs.',
        roleSpecificNote: {
          caio: 'Guard against feedback-loop bias in self-updating models.',
          'legal-counsel': 'Art. 15(4) explicitly mentions mitigating biased outputs influencing future inputs (feedback loops).',
          'risk-lead': 'Always keep a clean holdout benchmark to detect feedback-loop degradation.',
        },
      },
    ],
  },
  {
    id: 'd4-ch5-decommission',
    stepNumber: 5,
    episodeTag: 'EXAM MODE · DOMAIN IV · CASE 5 OF 5',
    title: 'GDPR Deletion vs. EU AI Act 10-Year Archive Tension',
    zoneId: 'conformity-gate',
    zoneName: '05 Decommissioning & Master Gate',
    aigpTopic: 'Lifecycle Record Retention vs. Privacy Data Minimization at Sunset',
    frameworkBadge: 'EU AI Act Art. 18 (10 Years) · GDPR Art. 5 & 17',
    recommendedBook: 'privacy-aedts',
    beaconPos: [-4.2, 0.3, -7.2],
    walkStandPos: { x: -4.2, z: -3.2, lookX: -4.2, lookY: 0.25, lookZ: -7.2 },
    whatToLookForIn3D:
      'Final Exam Case at the Starlight Summit Gate: Resolve the exact legal tension between deleting customer personal data (GDPR) and archiving High-Risk technical documentation for 10 years (EU AI Act Art. 18)!',
    roleLens: {
      caio: 'Master the final intersection of Privacy Law and AI Law to earn your 4-Domain Watchtower AIGP mastery!',
      'legal-counsel': 'EU AI Act Art. 18 requires keeping technical docs & Conformity Declarations for 10 years — while GDPR Art. 5/17 requires deleting unnecessary personal data once purpose ends!',
      'risk-lead': 'Separate anonymized/governance compliance archives from personal training data so you satisfy BOTH laws simultaneously.',
    },
    situationBrief:
      'You are decommissioning a High-Risk EU AI product. Your Privacy Engineer says: "Under GDPR, we must delete EVERYTHING — including all Annex IV technical docs, risk logs, and the EU Declaration of Conformity today!" Your Compliance Officer says: "No! Under EU AI Act Art. 18, we must keep ALL raw customer training datasets AND all documents for 10 years!" Who is right?',
    colleagueQuote: {
      speaker: 'Joint Privacy & AI Audit Panel',
      quote: '“Final exam boss question under the stars — how do you reconcile GDPR deletion with the EU AI Act’s 10-year documentation rule at retirement?”',
    },
    coachHint:
      'BOTH extremes are wrong — and the reconciliation is pure gold! Under EU AI Act Art. 18, Providers must retain Technical Documentation, Quality Management docs, and the EU Declaration of Conformity for 10 YEARS (these are system/governance records, NOT raw customer PII!). Meanwhile, under GDPR Storage Limitation, raw personal training data & unneeded PII MUST be securely deleted or anonymized upon retirement!',
    choices: [
      {
        id: 'd4-ex5-delete-all',
        label: 'A. The Privacy Engineer is right — GDPR requires destroying the Annex IV technical docs and EU Declaration of Conformity immediately.',
        summary: 'Violates EU AI Act Art. 18 (10-year doc retention)',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Destroying System Governance Docs Violates EU AI Act Art. 18!',
        feedbackBody:
          'Technical specifications, QMS records, and Declarations of Conformity do not require raw customer PII — destroying them violates the mandatory 10-year retention duty under EU AI Act Art. 18.',
        colleagueReaction: 'Audit Panel: “GDPR protects personal data — it never forces you to shred mandatory 10-year AI compliance dossiers!”',
        aigpTakeaway:
          'EU AI Act Art. 18 mandates 10-year retention of High-Risk technical documentation & Declarations of Conformity.',
        roleSpecificNote: {
          caio: 'Keep system documentation cleanly separated from personal data from Day 1.',
          'legal-counsel': 'GDPR Art. 17(3)(b) even preserves data when retention is strictly required by Union legal obligation.',
          'risk-lead': 'Never mix raw PII into your Annex IV technical documentation.',
        },
      },
      {
        id: 'd4-ex5-keep-all',
        label: 'B. The Compliance Officer is right — keep all raw customer personal training datasets untouched for 10 years.',
        summary: 'Violates GDPR Storage Limitation by hoarding unneeded PII',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Art. 18 Does NOT Require Hoarding Raw Customer Training PII for 10 Years!',
        feedbackBody:
          'Art. 18 requires retaining technical documentation, QMS docs, and Conformity Declarations — NOT keeping live raw customer PII databases around for a decade after retirement.',
        colleagueReaction: 'Audit Panel: “Hoarding raw customer PII for 10 years after shutdown breaks GDPR Storage Limitation!”',
        aigpTakeaway:
          'Do not over-retain personal data under the excuse of AI compliance — archive governance docs, delete/anonymize unnecessary PII.',
        roleSpecificNote: {
          caio: 'Data minimization continues all the way through retirement.',
          'legal-counsel': 'GDPR Art. 5(1)(e) forbids keeping identifiable personal data longer than necessary.',
          'risk-lead': 'Deleting retired PII datasets eliminates massive future breach risk.',
        },
      },
      {
        id: 'd4-ex5-reconcile',
        label:
          'C. Neither extreme is right — securely delete or anonymize unneeded raw personal training data & retired weights to honor GDPR, while archiving PII-free Annex IV technical docs, QMS records & Conformity Declarations for 10 years under EU AI Act Art. 18.',
        summary: 'Exact Privacy + AI Law synthesis — 5/5 Floor 91 Keys & AIGP Master!',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Flawless — All 4 Watchtower AI Domains Mastered in Exam Mode! (5/5 Keys)',
        feedbackBody:
          'Absolute 10/10 AIGP mastery! You cleanly separated personal data from governance records: purging/anonymizing unneeded raw PII and retiring model weights to satisfy GDPR Storage Limitation, while archiving PII-free Annex IV technical documentation, QMS records, and the EU Declaration of Conformity for 10 years under EU AI Act Art. 18. Welcome to the summit of Watchtower AI!',
        colleagueReaction: 'Audit Panel: “Standing ovation under the Northern Lights — you conquered all 4 AIGP Domains!”',
        aigpTakeaway:
          'Final AIGP Master Rule: At AI decommissioning, purge/anonymize unnecessary personal training data (GDPR Art. 5/17) while archiving PII-free Annex IV technical docs & Conformity Declarations for 10 years (EU AI Act Art. 18)!',
        roleSpecificNote: {
          caio: 'You demonstrated executive mastery across Governance, Data/Privacy, Trustworthy Dev, and Lifecycle Ops!',
          'legal-counsel': 'Harmonizing GDPR and the EU AI Act cleanly is the hallmark of an elite AIGP professional.',
          'risk-lead': 'Zero compliance gaps, zero zombie data, complete 10-year audit trail.',
        },
      },
      {
        id: 'd4-ex5-open-source',
        label: 'D. Publish the retired model weights and raw customer training data publicly so anyone can audit them.',
        summary: 'Massive privacy & security breach',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Never Publish Raw Customer Training Data Publicly!',
        feedbackBody:
          'Releasing raw customer training data publicly is an immediate catastrophic GDPR breach and violates every data protection principle.',
        colleagueReaction: 'Audit Panel: “Definitely never publish private training data!”',
        aigpTakeaway:
          'Transparency for regulators means controlled compliance archives — never public dumps of private training data.',
        roleSpecificNote: {
          caio: 'Protect customer privacy even after a product sunsets.',
          'legal-counsel': 'Art. 18 documentation is made available to competent authorities on request, not dumped publicly with PII.',
          'risk-lead': 'Always sanitize and lock down retired assets.',
        },
      },
    ],
  },
];

export function getDomainFourChapters(mode: 'story' | 'exam', role: UserRoleId): DomainChapter[] {
  const base = mode === 'exam' ? DOMAIN_FOUR_EXAM_CHAPTERS : DOMAIN_FOUR_STORY_CHAPTERS;
  const rolePrefix = role === 'legal-counsel' ? 'LEGAL' : role === 'risk-lead' ? 'RISK' : 'CAIO';
  return base.map((ch) => ({
    ...ch,
    episodeTag: `${rolePrefix} · ${ch.episodeTag}`,
  }));
}
