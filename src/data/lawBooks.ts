import { ControlId, StationId } from '../types/governance';

export type LawBookId = 'eu-ai-act' | 'nist-rmf' | 'aigp-bok' | 'privacy-aedts' | 'iso-42001';

export interface LawBookSection {
  heading: string;
  articleRef: string;
  plainEnglish: string;
  operationalControl: ControlId;
  linkedStation: StationId;
}

export interface ExamTrapItem {
  label: string;
  detail: string;
}

export interface LawBookDefinition {
  id: LawBookId;
  title: string;
  shortTitle: string;
  subtitle: string;
  spineColor: string;
  accentColor: string;
  badge: string;
  overview: string;
  whyItMatters: string;
  sections: LawBookSection[];
  examTraps: ExamTrapItem[];
}

export const LAW_BOOKS: Record<LawBookId, LawBookDefinition> = {
  'eu-ai-act': {
    id: 'eu-ai-act',
    title: 'EU AI Act (Regulation 2024/1689)',
    shortTitle: 'EU AI Act',
    subtitle: 'Risk-Based Legal Framework for AI Systems in Europe',
    spineColor: '#1d4ed8',
    accentColor: '#2563eb',
    badge: 'LAW · BINDING REGULATION',
    overview:
      'The world’s first comprehensive horizontal AI law. It classifies AI systems by risk tier (Unacceptable, High-Risk, Limited/Transparency, Minimal) and imposes strict lifecycle duties on High-Risk systems like Hiring AI and Medical Diagnostics.',
    whyItMatters:
      'Non-compliance carries fines up to €35M or 7% of global turnover for prohibited practices, and up to €15M or 3% for High-Risk obligation breaches.',
    sections: [
      {
        heading: 'Risk Management & Pre-Deployment Conformity',
        articleRef: 'Articles 9, 16 & 43',
        plainEnglish:
          'High-Risk AI cannot ship blindly. Providers must maintain a continuous risk management system and pass conformity checks before production release.',
        operationalControl: 'conformity-gate',
        linkedStation: 'conformity-gate',
      },
      {
        heading: 'Data Governance & Bias Examination',
        articleRef: 'Article 10',
        plainEnglish:
          'Training, validation, and testing datasets must be relevant, representative, and actively examined for biases affecting fundamental rights.',
        operationalControl: 'bias-breaker',
        linkedStation: 'training-foundry',
      },
      {
        heading: 'Effective Human Oversight (HITL)',
        articleRef: 'Article 14',
        plainEnglish:
          'High-Risk systems must allow qualified humans to monitor outputs, resist automation bias, intervene, or override decisions at any time.',
        operationalControl: 'hitl-override',
        linkedStation: 'inference-core',
      },
      {
        heading: 'Post-Market Monitoring & Incident Reporting',
        articleRef: 'Articles 72 & 73',
        plainEnglish:
          'Governance doesn’t end at launch. Organizations must continuously monitor live drift and report serious incidents to market surveillance authorities.',
        operationalControl: 'drift-rollback',
        linkedStation: 'audit-monitor',
      },
    ],
    examTraps: [
      {
        label: 'The 3 Fine Tiers (Memorize!)',
        detail: 'Up to €35M or 7% of global sales (Banned AI) · €15M or 3% (High-Risk / GPAI mistakes) · €7.5M or 1% (giving regulators false info).',
      },
      {
        label: 'Workplace Emotion Scan Exception',
        detail: 'Reading emotions at work or school is BANNED — EXCEPT for genuine medical or safety reasons (like keeping a sleepy truck driver awake).',
      },
      {
        label: 'The "Profiling" Override (Art. 6(3))',
        detail: 'Small helper tools can sometimes skip High-Risk rules — UNLESS they profile/score people. Profiling people is ALWAYS High-Risk.',
      },
      {
        label: 'When a User Flips Into the "Provider" (Art. 25)',
        detail: 'Put your logo on an AI, make a big change, or turn general AI into High-Risk → YOU are now the legal Provider. Also: giant models >10^25 FLOPs = Systemic Risk (no open-source pass!).',
      },
      {
        label: 'Rights Check (FRIA) & Incident Deadlines',
        detail: 'Governments + private banks (credit) & insurers MUST run a FRIA rights check before launch. Serious incident reporting: 2 days (major/critical), 10 days (death), 15 days (standard).',
      },
    ],
  },
  'nist-rmf': {
    id: 'nist-rmf',
    title: 'NIST AI Risk Management Framework 1.0',
    shortTitle: 'NIST AI RMF',
    subtitle: 'GOVERN · MAP · MEASURE · MANAGE + GenAI Profile (AI 600-1)',
    spineColor: '#0f766e',
    accentColor: '#0d9488',
    badge: 'FRAMEWORK · US & GLOBAL STANDARD',
    overview:
      'A voluntary, outcomes-based engineering and governance framework from NIST that organizes trustworthy AI operations into four continuous core functions: GOVERN, MAP, MEASURE, and MANAGE.',
    whyItMatters:
      'Widely adopted by U.S. enterprises, regulators, and Fortune 500 boards as the operational blueprint for proving due diligence across predictive and generative AI.',
    sections: [
      {
        heading: 'GOVERN — Policies, Accountability & AI Inventory',
        articleRef: 'GOVERN 1.1 – 6.2',
        plainEnglish:
          'Establish clear roles, acceptable-use boundaries, third-party procurement rules, and visibility over every AI system — eliminating Shadow AI.',
        operationalControl: 'shadow-proxy',
        linkedStation: 'data-vault',
      },
      {
        heading: 'MAP — Context, Intended Use & Lineage',
        articleRef: 'MAP 1.1 – 5.2',
        plainEnglish:
          'Document who is impacted, foreseeable misuse, dataset provenance, and upstream vendor dependencies before training or deploying.',
        operationalControl: 'model-cards',
        linkedStation: 'audit-monitor',
      },
      {
        heading: 'MEASURE — Fairness, Drift & Red-Teaming',
        articleRef: 'MEASURE 2.1 – 2.13',
        plainEnglish:
          'Quantify disparate impact, population stability (PSI), accuracy degradation, and adversarial prompt-injection resilience continuously.',
        operationalControl: 'bias-breaker',
        linkedStation: 'training-foundry',
      },
      {
        heading: 'MANAGE — Prioritizing & Mitigating Live Risks',
        articleRef: 'MANAGE 1.1 – 4.3',
        plainEnglish:
          'Deploy circuit breakers, human overrides, canary rollbacks, and documented incident triage when live metrics breach tolerance.',
        operationalControl: 'hitl-override',
        linkedStation: 'inference-core',
      },
    ],
    examTraps: [
      {
        label: 'GOVERN Never Turns Off',
        detail: 'GOVERN isn’t a one-time Step 1 — it runs nonstop in the background guiding MAP, MEASURE, and MANAGE at all times.',
      },
      {
        label: 'Easy Way to Split MAP vs. MEASURE',
        detail: 'MAP = Planning & sketching who could be affected BEFORE testing. MEASURE = Running actual tests, bias scores, and red-teaming.',
      },
      {
        label: 'Voluntary Playbook (Not a Certificate)',
        detail: 'NIST AI RMF is a free, voluntary playbook — you don’t get "NIST certified" (unlike ISO 42001). NIST AI 600-1 adds GenAI risks like fake facts & data leaks.',
      },
    ],
  },
  'aigp-bok': {
    id: 'aigp-bok',
    title: 'IAPP AIGP Body of Knowledge',
    shortTitle: 'AIGP BoK',
    subtitle: 'Artificial Intelligence Governance Professional Core Domains',
    spineColor: '#b45309',
    accentColor: '#d97706',
    badge: 'CERTIFICATION · 4 CORE DOMAINS',
    overview:
      'The practitioner blueprint for operationalizing trustworthy AI across an enterprise — bridging legal compliance, data privacy, ML lifecycle engineering, and ongoing risk monitoring.',
    whyItMatters:
      'Watchtower AI maps every single AIGP domain directly to physical stations in this office so you can experience how abstract governance theory works in production.',
    sections: [
      {
        heading: 'Domain I — Foundations & Governance Frameworks',
        articleRef: 'AIGP Domain I',
        plainEnglish:
          'Align AI strategy with risk tiers, enterprise accountability, Shadow AI discovery, and pre-deployment release gates.',
        operationalControl: 'conformity-gate',
        linkedStation: 'conformity-gate',
      },
      {
        heading: 'Domain II — AI Data Governance & Privacy',
        articleRef: 'AIGP Domain II',
        plainEnglish:
          'Enforce lawful basis, PII/PHI minimization, data lineage, and DLP guardrails so sensitive data never leaks into models or logs.',
        operationalControl: 'shadow-proxy',
        linkedStation: 'data-vault',
      },
      {
        heading: 'Domain III — Safe AI Development & Testing',
        articleRef: 'AIGP Domain III',
        plainEnglish:
          'Run fairness audits, adversarial red-teaming, explainability checks, and third-party model vetting prior to release.',
        operationalControl: 'bias-breaker',
        linkedStation: 'training-foundry',
      },
      {
        heading: 'Domain IV — Deployment, Oversight & Monitoring',
        articleRef: 'AIGP Domain IV',
        plainEnglish:
          'Maintain living Model Cards, Human-in-the-Loop escalation paths, drift rollbacks, and regulator-ready audit trails.',
        operationalControl: 'model-cards',
        linkedStation: 'audit-monitor',
      },
    ],
    examTraps: [
      {
        label: '3 Lines of Defense (Sports Analogy)',
        detail: '1st Line = Players (Builders) · 2nd Line = Coaches (Legal/Risk/AI Committee setting rules) · 3rd Line = Referees (Internal Audit — NEVER approve launches!).',
      },
      {
        label: 'RAG ("Open Book") vs. Fine-Tuning ("Baked Cake")',
        detail: 'Fine-tuning bakes private data into the AI’s brain (hard to erase!). RAG looks up files on demand so folder locks & instant deletion still work.',
      },
      {
        label: 'Where OECD Principles Fit',
        detail: 'OECD Principles are big-picture guiding values ("be fair, safe, accountable") — they inspire laws, but aren’t legally binding checklists by themselves.',
      },
    ],
  },
  'privacy-aedts': {
    id: 'privacy-aedts',
    title: 'GDPR · HIPAA · NYC Local Law 144',
    shortTitle: 'Privacy & Bias Laws',
    subtitle: 'Data Protection, Clinical Privacy & Automated Employment Audits',
    spineColor: '#be123c',
    accentColor: '#e11d48',
    badge: 'SECTOR LAWS · PRIVACY & EMPLOYMENT',
    overview:
      'Real-world AI rarely faces just one law. Employment AI triggers NYC Local Law 144 bias audits, Healthcare AI triggers HIPAA PHI safeguards, and any personal data triggers GDPR.',
    whyItMatters:
      'Demonstrating cross-framework awareness shows hiring managers you can govern global products without leaving blind spots between privacy and AI safety teams.',
    sections: [
      {
        heading: 'NYC Local Law 144 (Automated Employment Decision Tools)',
        articleRef: 'NYC Admin Code §20-871',
        plainEnglish:
          'Requires annual independent bias audits (impact ratios by sex & ethnicity) and public candidate notice before using AI in hiring.',
        operationalControl: 'bias-breaker',
        linkedStation: 'training-foundry',
      },
      {
        heading: 'GDPR Privacy-by-Design & Automated Profiling',
        articleRef: 'GDPR Art. 5, 22, 25 & 33',
        plainEnglish:
          'Mandates data minimization, human intervention rights for solely automated significant decisions, and 72-hour breach notification.',
        operationalControl: 'hitl-override',
        linkedStation: 'inference-core',
      },
      {
        heading: 'HIPAA Security & De-Identification for Clinical AI',
        articleRef: '45 CFR §164.514 (Safe Harbor)',
        plainEnglish:
          'Requires stripping 18 PHI identifiers (including DICOM imaging metadata) before training or post-market telemetry logging.',
        operationalControl: 'shadow-proxy',
        linkedStation: 'data-vault',
      },
    ],
    examTraps: [
      {
        label: 'GDPR Art. 22 ("Rubber-Stamping" Trap)',
        detail: 'People have a right to a real human review for big automated decisions (loans, jobs). If a human just clicks "Accept" blindly without real power to say no, it still counts as solely automated!',
      },
      {
        label: 'US Laws: Colorado AI Act & FTC',
        detail: 'Colorado requires "reasonable care" & impact checks to stop unfair bias in High-Risk AI; the FTC goes after companies making fake AI marketing promises.',
      },
      {
        label: 'NYC Hiring Bias Law (Local Law 144)',
        detail: 'Companies using AI to screen NYC job applicants must run an INDEPENDENT bias audit every year, post the results publicly, and give 10 business days’ notice.',
      },
    ],
  },
  'iso-42001': {
    id: 'iso-42001',
    title: 'ISO/IEC 42001 — AI Management System',
    shortTitle: 'ISO 42001',
    subtitle: 'Certifiable Enterprise AI Management System (AIMS) Standard',
    spineColor: '#5b21b6',
    accentColor: '#7c3aed',
    badge: 'CERTIFIABLE ISO STANDARD',
    overview:
      'The international certifiable management-system standard for AI (analogous to ISO 27001 for InfoSec). It focuses on repeatable governance processes, asset inventories, and Annex A controls.',
    whyItMatters:
      'Enterprise buyers increasingly require ISO 42001 readiness during vendor procurement to prove AI controls aren’t ad-hoc.',
    sections: [
      {
        heading: 'AI System Inventory & Shadow AI Prevention',
        articleRef: 'ISO 42001 Clause 6 & Annex A.4',
        plainEnglish:
          'Maintain a living registry of every approved AI model, dataset, and vendor endpoint — preventing shadow tools from escaping oversight.',
        operationalControl: 'shadow-proxy',
        linkedStation: 'data-vault',
      },
      {
        heading: 'Living Documentation & Audit Traceability',
        articleRef: 'ISO 42001 Clause 7.5 & Annex A.6',
        plainEnglish:
          'Automate Model Cards, change logs, and decision audit trails so external auditors can verify conformity at any moment.',
        operationalControl: 'model-cards',
        linkedStation: 'audit-monitor',
      },
      {
        heading: 'Continual Improvement & Corrective Action',
        articleRef: 'ISO 42001 Clause 10',
        plainEnglish:
          'Treat drift spikes and bias incidents as structured non-conformities with automated rollback and root-cause remediation.',
        operationalControl: 'drift-rollback',
        linkedStation: 'conformity-gate',
      },
    ],
    examTraps: [
      {
        label: 'ISO 42001 vs. ISO 23894',
        detail: 'ISO 42001 = the one you CAN get officially certified for (your AI management system). ISO 23894 = helpful risk-management guide (no certificate).',
      },
      {
        label: 'What Goes in Your AI Inventory?',
        detail: 'EVERYTHING: custom in-house models, vendor APIs, open-source downloads, AND built-in AI buttons inside everyday software (like HR or CRM apps).',
      },
      {
        label: 'ISO 42001 ≠ Legal Pass for EU AI Act',
        detail: 'Getting ISO 42001 certified is awesome preparation, but it NEVER legally replaces your required EU AI Act CE Mark, EU Database listing, or FRIA.',
      },
    ],
  },
};

export const LAW_BOOK_LIST: LawBookDefinition[] = Object.values(LAW_BOOKS);
