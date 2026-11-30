import { DomainChapter, UserRoleId } from './domainOne';

/**
 * FLOOR 89 — DOMAIN II: AI DATA GOVERNANCE & PRIVACY STUDIO
 * Plain-English hands-on Story Mode scenarios (with role-adapted quotes/lenses)
 * + Plain-English AIGP Exam Mode 4-option vignettes!
 */
export const DOMAIN_TWO_STORY_CHAPTERS: DomainChapter[] = [
  {
    id: 'd2-ch1-lawful-basis',
    stepNumber: 1,
    zoneId: 'boardroom',
    zoneName: 'Data Vault & Consent Rotunda',
    title: 'Can We Train AI on Old Customer Support Chats?',
    episodeTag: 'FLOOR 89 · DOMAIN II · CASE 1 OF 5',
    aigpTopic: 'Lawful Basis · Purpose Limitation · Notice & Consent',
    frameworkBadge: 'GDPR Art. 5 & 6 · CCPA/CPRA · Purpose Limitation',
    recommendedBook: 'privacy-aedts',
    colleagueQuote: {
      speaker: 'Head of Data Science (Data Vault Rotunda)',
      quote:
        '"We have 3 million old customer billing-support chats sitting in our vault! Customers agreed to let us help fix their bills — can we silently reuse all those chats to train a brand-new sales chatbot?"',
    },
    beaconPos: [0, 0.4, -3.6],
    walkStandPos: { x: 0, z: 1.8, lookX: 0, lookY: 0.4, lookZ: -3.6 },
    situationBrief:
      'Welcome to Floor 89! Just because your company already collected data for ONE reason (fixing a customer’s bill) doesn’t automatically mean you can reuse it for a totally different AI project (training a new sales bot). That’s the core rule of **Purpose Limitation**!',
    whatToLookForIn3D:
      'Walk straight into the circular glass **Data Vault Rotunda**: the pulsing amber Vault Core needs a valid Lawful Basis & Consent rule before training begins.',
    coachHint:
      'Simple Privacy Rule: If you want to reuse customer data for a brand-new AI purpose they never expected, you must check your **Lawful Basis** (like clear opt-in consent or a documented compatible-use check), update your Privacy Notice, and give customers an easy opt-out!',
    roleLens: {
      caio: 'Build customer trust by never secretly repurposing support data for unexpected AI training.',
      'legal-counsel': 'GDPR Art. 5(1)(b) (Purpose Limitation) & Art. 6 (Lawful Basis) strictly forbid silent secondary repurposing without a valid legal ground.',
      'risk-lead': 'Enforce a Purpose-Check gate right at the Data Vault before any training pipeline pulls raw customer tables.',
    },
    choices: [
      {
        id: 'd2-c1-lawful',
        label: 'Verify Lawful Basis, Update Customer Privacy Notice, Offer Clear Opt-Out/Consent & Strip Unneeded Personal Details First',
        summary: 'Confirm legal permission for secondary AI training, notify customers transparently, respect opt-outs, and minimize personal data before training.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Floor 89 Key 1/5 Earned — Data Vault Consent Gate Live!',
        feedbackBody:
          'Watch the circular Data Vault Rotunda shift into calm emerald! Customers now know clearly how their data is used, opt-outs are automatically excluded, and only lawful, minimized records enter training.',
        colleagueReaction: 'Head of Data Science: "Awesome — clean consent tags and automated opt-out filtering right at the vault!"',
        aigpTakeaway:
          'AIGP Domain II Golden Rule: Collecting data for Purpose A does NOT give a free pass to train AI for Purpose B — always verify Lawful Basis, Transparency, Opt-Outs, and Minimization.',
        roleSpecificNote: {
          caio: 'Protected brand trust while unlocking lawful training data.',
          'legal-counsel': 'Satisfied GDPR Art. 5(1)(b), Art. 6, and CCPA notice requirements.',
          'risk-lead': 'Locked automated purpose-tag filtering into the Data Vault.',
        },
      },
      {
        id: 'd2-c1-silent',
        label: 'Quietly Train on All 3 Million Chats — We Already Own the Database Anyway!',
        summary: 'Skip updating the privacy notice because the chats are already stored on company servers.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Classic Privacy Mistake — Storing Data ≠ Owning Blank Permission!',
        feedbackBody:
          'Holding customer data for billing help does NOT give you permission to secretly train a new sales AI. Regulators call this unlawful secondary processing — try again!',
        colleagueReaction: 'Privacy Officer: "Regulators have fined major companies millions for secretly training AI on old support logs!"',
        aigpTakeaway:
          'Never confuse having technical access to a database with having a legal basis to train AI on it.',
        roleSpecificNote: {
          caio: 'High public backlash & regulator enforcement risk.',
          'legal-counsel': 'Direct breach of GDPR Purpose Limitation (Art. 5(1)(b)).',
          'risk-lead': 'Zero purpose-binding controls on training pipelines.',
        },
      },
      {
        id: 'd2-c1-fineprint',
        label: 'Hide a Single Sentence on Page 42 of the Terms Saying "We May Use Anything for AI Forever"',
        summary: 'Bury broad AI training permission deep inside tiny fine print with no real opt-out.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Buried Fine Print Fails FTC & GDPR Fairness Rules!',
        feedbackBody:
          'Both the FTC (US) and GDPR (EU) explicitly reject sneaky retroactive fine-print edits. Consent and notice must be plain, upfront, and give people real choice!',
        colleagueReaction: 'Legal Counsel: "The FTC literally calls silent retroactive fine-print changes a deceptive practice!"',
        aigpTakeaway:
          'Privacy notices for AI training must be clear, plain-language, and upfront — never buried silently in retroactive fine print.',
        roleSpecificNote: {
          caio: 'Destroys customer trust the moment it hits the news.',
          'legal-counsel': 'Triggers FTC Section 5 deception & GDPR transparency penalties.',
          'risk-lead': 'Invalid consent records taint the entire trained model.',
        },
      },
    ],
  },
  {
    id: 'd2-ch2-pii-scrubbing',
    stepNumber: 2,
    zoneId: 'shadow-lounge',
    zoneName: 'PII & HIPAA Scrubbing Lab',
    title: 'The X-Ray & Doctor Notes De-Identification Trap',
    episodeTag: 'FLOOR 89 · DOMAIN II · CASE 2 OF 5',
    aigpTopic: 'HIPAA Safe Harbor (18 Identifiers) · True Anonymization vs. Pseudonymization',
    frameworkBadge: 'HIPAA §164.514 · GDPR Art. 5(1)(c) · Data Minimization',
    recommendedBook: 'privacy-aedts',
    colleagueQuote: {
      speaker: 'Clinical AI Researcher (West Scrubbing Lab)',
      quote:
        '"We deleted the patients’ names from 50,000 hospital X-rays and doctor notes — though their exact birthdates, ZIP codes, and hidden X-ray file headers (DICOM metadata) are still inside. That counts as totally anonymous, right?"',
    },
    beaconPos: [-10.8, 0.3, 2.2],
    walkStandPos: { x: -6.4, z: 2.4, lookX: -10.8, lookY: 0.1, lookZ: 2.2 },
    situationBrief:
      'Step into the West Wing Scrubbing Lab! Just deleting someone’s name is NOT true anonymization — studies show **87% of Americans can be uniquely identified using just their ZIP code, birthdate, and gender!** Plus, medical image files hide patient IDs inside invisible header tags!',
    whatToLookForIn3D:
      'Look at the glowing Glass Scrubbing Tubes in the West Lab: red/amber raw patient PII particles are leaking straight through until you activate full 18-identifier Safe Harbor + metadata scrubbing!',
    coachHint:
      'Easy way to remember for the AIGP: Deleting just the name = **Pseudonymization** (still protected personal data under GDPR/HIPAA!). True **HIPAA Safe Harbor De-Identification** strips ALL **18 identifiers** (including exact dates, small ZIP codes, device IDs, and hidden DICOM image metadata)!',
    roleLens: {
      caio: 'Protect sensitive health data before it ever touches a model training cluster.',
      'legal-counsel': 'Under HIPAA 45 CFR §164.514, leaving exact dates or hidden DICOM tags means the dataset is STILL regulated PHI!',
      'risk-lead': 'Deploy automated PII/PHI scrubbing pipelines (including unstructured text & image headers) BEFORE training.',
    },
    choices: [
      {
        id: 'd2-c2-safeharbor',
        label: 'Run Full Automated HIPAA Safe Harbor (Strip All 18 Identifiers, Generalize Dates/ZIPs & Wipe Hidden DICOM Metadata)',
        summary: 'Scrub structured fields, free-text doctor notes, AND hidden image metadata headers before releasing data to the AI lab.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Floor 89 Key 2/5 Earned — Scrubbing Lab Running Emerald Clean!',
        feedbackBody:
          'Look at the West Lab glass scrubber tubes — those red/amber PII streams just turned crystal-clean emerald! Stripping all 18 identifiers AND hidden DICOM image tags protects patients for real.',
        colleagueReaction: 'Clinical Researcher: "Whoa — our automated scan found 14,000 patient names hidden inside the X-ray DICOM headers! All scrubbed clean now!"',
        aigpTakeaway:
          'AIGP Domain II Essential: Removing only names is weak pseudonymization. True de-identification must strip indirect identifiers (ZIP + DOB), free-text PII, AND hidden file metadata.',
        roleSpecificNote: {
          caio: 'Unlocked safe clinical AI research with zero patient exposure.',
          'legal-counsel': 'Achieved genuine HIPAA Safe Harbor de-identification (§164.514).',
          'risk-lead': 'Automated scrubbing prevents accidental PHI leakage into model weights.',
        },
      },
      {
        id: 'd2-c2-name-only',
        label: 'Deleting Names Is Good Enough — Replacing Names With "Patient #4821" Makes It Completely Anonymous',
        summary: 'Keep exact birthdates, full ZIP codes, and raw X-ray files as long as the name column is replaced with an ID number.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Classic AIGP Trap! That’s Pseudonymization — NOT Anonymization!',
        feedbackBody:
          'Replacing a name with "Patient #4821" while keeping exact birthdates, ZIP codes, and hidden X-ray headers leaves patients super easy to re-identify — meaning full HIPAA & GDPR breach rules STILL apply!',
        colleagueReaction: 'Privacy Engineer: "I just re-identified 3 patients in 30 seconds using just their birthdate + ZIP code!"',
        aigpTakeaway:
          'Memorize the difference: Pseudonymized data is STILL personal data under GDPR/HIPAA; truly anonymized data cannot be traced back to an individual.',
        roleSpecificNote: {
          caio: 'High breach notification & clinical trust risk.',
          'legal-counsel': 'Fails HIPAA Safe Harbor & GDPR Recital 26 anonymization.',
          'risk-lead': 'Indirect identifiers remain exposed.',
        },
      },
      {
        id: 'd2-c2-promise',
        label: 'Keep Raw Unscrubbed Patient Files, But Make Data Scientists Sign a Promise Not to Peek',
        summary: 'Skip technical scrubbing to save compute time and rely on employee honor pledges.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Honor Pledges Don’t Stop Models From Memorizing Patient Data!',
        feedbackBody:
          'Even if every scientist is 100% honest, AI models can memorize raw patient details from unscrubbed doctor notes and leak them later in outputs (membership/extraction attacks)!',
        colleagueReaction: 'Security Lead: "An honor pledge won’t stop the neural network from memorizing SSNs inside doctor notes!"',
        aigpTakeaway:
          'Always enforce technical Data Minimization & Scrubbing BEFORE training — never rely solely on employee pledges.',
        roleSpecificNote: {
          caio: 'Leaves massive sensitive health data inside AI training pipelines.',
          'legal-counsel': 'Violates HIPAA Minimum Necessary & GDPR Data Minimization.',
          'risk-lead': 'Zero technical preventive safeguard.',
        },
      },
    ],
  },
  {
    id: 'd2-ch3-ip-synthetic',
    stepNumber: 3,
    zoneId: 'law-library',
    zoneName: 'IP, Scraping & Synthetic Data Studio',
    title: 'Web Scraping Opt-Outs & The "100% Synthetic Data" Myth',
    episodeTag: 'FLOOR 89 · DOMAIN II · CASE 3 OF 5',
    aigpTopic: 'Data Provenance · Copyright Opt-Outs · Synthetic Data Limits (Model Collapse)',
    frameworkBadge: 'EU AI Act Art. 53 · Copyright TDM Opt-Out · Data Lineage',
    recommendedBook: 'aigp-bok',
    colleagueQuote: {
      speaker: 'Data Acquisition Lead (South-East Studio)',
      quote:
        '"Two quick ideas to grow our training set: (1) Scrape 2 million paid news articles while ignoring their ‘Do Not Scrape’ robots.txt tags, OR (2) feed our AI’s own synthetic outputs back into itself forever so we never need real human data again!"',
    },
    beaconPos: [10.4, 0.3, 3.8],
    walkStandPos: { x: 6.4, z: 4.8, lookX: 10.4, lookY: 0.1, lookZ: 3.8 },
    situationBrief:
      'Two massive modern AI Data Governance pitfalls at once! Scraping copyrighted sites that opted out triggers giant copyright lawsuits & violates EU AI Act Art. 53 — while blindly retraining an AI on 100% of its own synthetic outputs causes **"Model Collapse"** (like photocopying a photocopy until it turns to blurry gibberish!).',
    whatToLookForIn3D:
      'Look at the spinning **Data Lineage Prism** beside the Birch Reference Desk in the South-East Studio — click any gold-embossed Law Book if you want a quick hint!',
    coachHint:
      'Balanced AIGP Strategy: Use **licensed / lawfully sourced data** that respects website opt-outs (`robots.txt` / TDM reservations) + track data lineage cleanly — AND use **synthetic data carefully as a supplement** (validated against real data so it doesn’t cause Model Collapse or copy private outliers)!',
    roleLens: {
      caio: 'Clean data provenance prevents multi-million-dollar copyright injunctions that can force you to delete a trained model.',
      'legal-counsel': 'EU AI Act Art. 53 explicitly requires respecting copyright Text & Data Mining (TDM) opt-outs AND publishing a training-data summary.',
      'risk-lead': 'Track dataset lineage (Datasheets for Datasets) and test synthetic data for quality drift and privacy leakage.',
    },
    choices: [
      {
        id: 'd2-c3-provenance',
        label: 'Use Lawfully Licensed Data Respecting Opt-Outs (With Lineage Docs) + Validate Synthetic Data as a Careful Supplement',
        summary: 'Honor robots.txt/copyright opt-outs, log dataset provenance cleanly, and blend validated synthetic data without causing model collapse.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Floor 89 Key 3/5 Earned — Clean Data Lineage Verified!',
        feedbackBody:
          'The Data Lineage Prism just aligned into clear sapphire-emerald! Your datasets respect copyright opt-outs, carry full provenance records, and use validated synthetic data safely without risking Model Collapse.',
        colleagueReaction: 'Data Acquisition Lead: "Clean licenses, opt-outs honored, and synthetic edge-cases validated against real data!"',
        aigpTakeaway:
          'AIGP Domain II Core: Respect copyright/TDM opt-outs, keep clear Dataset Lineage (Datasheets), and treat synthetic data as a validated supplement — never an unchecked infinite loop.',
        roleSpecificNote: {
          caio: 'Shielded the AI product from copyright model-destruction lawsuits.',
          'legal-counsel': 'Satisfied EU AI Act Art. 53 copyright & training summary rules.',
          'risk-lead': 'Prevented Model Collapse and undocumented data contamination.',
        },
      },
      {
        id: 'd2-c3-scrape-all',
        label: 'Ignore robots.txt — If a Webpage Is Public on the Internet, It’s Free to Scrape for AI!',
        summary: 'Scrape all 2 million paywalled and opted-out articles because the internet is public.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Huge Legal Myth — "Public" Does NOT Mean Free for AI Scraping!',
        feedbackBody:
          'Ignoring copyright opt-outs (`robots.txt` / EU DSM Art. 4 TDM reservations) and scraping public personal data violates copyright law, EU AI Act Art. 53, AND privacy laws — courts can even order "algorithmic disgorgement" (deleting your entire trained model!).',
        colleagueReaction: 'IP Counsel: "Look up ‘Algorithmic Disgorgement’ — the FTC and courts can force us to DELETE the entire model!"',
        aigpTakeaway:
          'Publicly viewable data is STILL protected by copyright, Terms of Service, and privacy laws — always honor opt-outs and verify provenance.',
        roleSpecificNote: {
          caio: 'Risks losing months of GPU training to a court-ordered model deletion.',
          'legal-counsel': 'Direct breach of EU AI Act Art. 53(1)(c) copyright policy.',
          'risk-lead': 'Tainted training lineage across downstream models.',
        },
      },
      {
        id: 'd2-c3-pure-synth',
        label: 'Switch to 100% Unchecked Synthetic Data Loops Forever — Zero Real Data Needed!',
        summary: 'Let the AI generate its own training data over and over with no real-world checks.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Hello, "Model Collapse" — Photocopy of a Photocopy!',
        feedbackBody:
          'Training an AI endlessly on its own synthetic outputs amplifies tiny errors and erases rare real-world edge cases until the model degrades into gibberish ("Model Collapse"). Plus, poorly built synthetic data can still accidentally memorize real outliers!',
        colleagueReaction: 'ML Lead: "After 3 rounds of pure synthetic retraining, our model forgot every rare edge case and started hallucinating!"',
        aigpTakeaway:
          'Synthetic data is great for filling gaps and protecting privacy, but MUST be validated against real data to prevent Model Collapse and hidden bias amplification.',
        roleSpecificNote: {
          caio: 'Degrades product accuracy over time.',
          'legal-counsel': 'Unchecked synthetic data can still fail privacy re-identification checks.',
          'risk-lead': 'Introduces severe silent quality degradation.',
        },
      },
    ],
  },
  {
    id: 'd2-ch4-cross-border',
    stepNumber: 4,
    zoneId: 'vendor-bay',
    zoneName: 'Cross-Border Data Residency Hub',
    title: 'Overseas GPU Transfers & The "Rubber-Stamp" Human Trap',
    episodeTag: 'FLOOR 89 · DOMAIN II · CASE 4 OF 5',
    aigpTopic: 'Cross-Border Data Transfers (SCCs / Adequacy) · GDPR Art. 22 Meaningful Review',
    frameworkBadge: 'GDPR Ch. V (Art. 44–49) · GDPR Art. 22 · Data Residency',
    recommendedBook: 'privacy-aedts',
    colleagueQuote: {
      speaker: 'Cloud Ops Lead (East-North Globe Hub)',
      quote:
        '"Cheaper GPUs just opened up overseas! Can we stream European customer profiles straight to that non-EU server with zero transfer agreements — AND have one reviewer rubber-stamp 500 AI loan rejections per hour so we ‘have a human in the loop’?"',
    },
    beaconPos: [10.4, 0.4, -4.6],
    walkStandPos: { x: 6.6, z: -2.2, lookX: 10.4, lookY: 0.2, lookZ: -4.6 },
    situationBrief:
      'Two classic AIGP Domain II traps right on the Holographic Globe! Moving European personal data outside the EU requires a legal transfer bridge (like an **Adequacy Decision** or **Standard Contractual Clauses + Transfer Impact Assessment**). AND under **GDPR Art. 22**, a tired human blindly clicking "Approve" 500 times an hour does NOT count as real human oversight!',
    whatToLookForIn3D:
      'Look at the spinning **Holographic Earth Globe** in the East-North Hub: those flashing amber cross-border arcs turn compliant emerald once you lock in lawful transfer safeguards & meaningful human review!',
    coachHint:
      'Remember both rules: (1) Sending EU personal data abroad requires **Adequacy** (like the EU–US Data Privacy Framework) OR **SCCs + a Transfer Impact Assessment** (or keeping EU data in an EU region!). (2) Under **GDPR Art. 22**, human review only counts if the human has real time, context, and power to OVERRIDE the AI!',
    roleLens: {
      caio: 'Smart regional hosting + real human escalation prevents billion-euro cross-border transfer orders.',
      'legal-counsel': 'GDPR Chapter V transfer rules + Art. 22 meaningful human intervention are top-tier AIGP exam favorites.',
      'risk-lead': 'Combating "Automation Bias" (rubber-stamping) requires realistic reviewer workloads and override metrics.',
    },
    choices: [
      {
        id: 'd2-c4-compliant-bridge',
        label: 'Use EU Regional Hosting (or Valid Adequacy / SCCs + Transfer Risk Check) AND Empower Real Human Review With Override Authority',
        summary: 'Keep EU data compliant via residency or legal transfer bridges, and give reviewers realistic pacing and power to overturn AI decisions.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Floor 89 Key 4/5 Earned — Compliant Global Data Bridge Active!',
        feedbackBody:
          'Watch the Holographic Globe arcs lock into steady emerald! Your cross-border AI pipelines now follow GDPR Chapter V transfer law, and human reviewers have real time and authority to override AI mistakes.',
        colleagueReaction: 'Cloud Ops Lead: "EU data stays compliant with SCCs + EU regional fallback, and reviewers have real override power!"',
        aigpTakeaway:
          'AIGP Domain II Must-Knows: Cross-border personal data transfers need Adequacy or SCCs + TIA (or regional residency); GDPR Art. 22 requires MEANINGFUL human authority, never rubber-stamping.',
        roleSpecificNote: {
          caio: 'Safe global scaling without cross-border shutdown orders.',
          'legal-counsel': 'Fully aligned with GDPR Chapter V & Article 22.',
          'risk-lead': 'Mitigated automation bias and unlawful data residency leaks.',
        },
      },
      {
        id: 'd2-c4-cheap-gpu',
        label: 'Stream EU Profiles Straight to the Cheapest Overseas GPU — Encryption Alone Replaces Transfer Laws',
        summary: 'Skip Standard Contractual Clauses and Adequacy checks because HTTPS encryption is enabled.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Encryption Helps Security — It Doesn’t Waive GDPR Transfer Laws!',
        feedbackBody:
          'If the overseas GPU server can decrypt and read EU personal data to run AI inference, you STILL need a legal GDPR Chapter V transfer mechanism (Adequacy or SCCs + Transfer Impact Assessment)!',
        colleagueReaction: 'EU Data Protection Authority: "Encryption in transit does not waive Chapter V transfer safeguards when the remote server processes raw personal data!"',
        aigpTakeaway:
          'Always verify a legal transfer mechanism (Adequacy, SCCs + TIA, BCRs) or regional residency before sending personal data across borders.',
        roleSpecificNote: {
          caio: 'Risks immediate cross-border data-suspension orders.',
          'legal-counsel': 'Direct breach of GDPR Art. 44–46.',
          'risk-lead': 'Uncontrolled data sovereignty exposure.',
        },
      },
      {
        id: 'd2-c4-rubber-stamp',
        label: 'Keep the 500-Per-Hour Reviewer Clicking "Accept" — Technically a Human Touched Every Decision!',
        summary: 'Meet GDPR Art. 22 on paper by forcing one analyst to rubber-stamp 500 AI rejections an hour.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Classic AIGP Exam Trap! Rubber-Stamping = "Solely Automated"!',
        feedbackBody:
          'Regulators explicitly warn that a human who lacks time, training, or real authority to overturn an AI is just a **"rubber stamp"** — legally, it STILL counts as a solely automated decision under GDPR Art. 22!',
        colleagueReaction: 'Compliance Auditor: "500 rejections an hour is 7 seconds per person — that’s textbook automation bias, not real human review!"',
        aigpTakeaway:
          'Under GDPR Art. 22 & EU AI Act Art. 14, human oversight MUST be meaningful (real time, clear explanations, and authority to say no).',
        roleSpecificNote: {
          caio: 'Exposes customers to unchallenged automated errors.',
          'legal-counsel': 'Fails GDPR Art. 22 human intervention test.',
          'risk-lead': 'Severe automation-bias control failure.',
        },
      },
    ],
  },
  {
    id: 'd2-ch5-data-quality-gate',
    stepNumber: 5,
    zoneId: 'conformity-gate',
    zoneName: 'EU AI Act Art. 10 Data Quality & Retention Gate',
    title: 'Final Floor 89 Lock: Skewed Training Data & Right to Erasure',
    episodeTag: 'FLOOR 89 · DOMAIN II · CASE 5 OF 5',
    aigpTopic: 'EU AI Act Art. 10 Representative Datasets · Retention Limits · Right to Erasure',
    frameworkBadge: 'EU AI Act Art. 10 · GDPR Art. 5(1)(e) & Art. 17',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Data Pipeline Engineer (North Art. 10 Gate)',
      quote:
        '"Our training dataset is 85% from one demographic group, we’ve been hoarding raw records forever with no deletion timer, AND 120 users just asked us to delete their data! Should we open the training gate anyway so we hit Friday’s deadline?"',
    },
    beaconPos: [-4.2, 0.5, -7.2],
    walkStandPos: { x: -4.2, z: -2.4, lookX: -4.2, lookY: 0.4, lookZ: -7.2 },
    situationBrief:
      'Final checkpoint on Floor 89! **Garbage in = biased AI out.** Under EU AI Act Article 10, High-Risk training datasets must be **relevant, representative, and checked for bias**, while GDPR requires **Storage Limitation** (don’t hoard data forever!) and honoring **Right to Erasure** before training begins!',
    whatToLookForIn3D:
      'Walk up to the towering North **Art. 10 Data Quality Gate** overlooking the fjord: seal it with representative dataset checks, retention timers, and deletion honors to unlock **Floor 90 (Domain III)**!',
    coachHint:
      'Lock all 3 Domain II pillars into the gate: (1) Balance & test dataset representation before training (EU AI Act Art. 10), (2) Honor all pending user deletion requests BEFORE training (GDPR Art. 17), and (3) Enforce automatic retention/expiration timers (Storage Limitation)!',
    roleLens: {
      caio: 'Stopping skewed data BEFORE training saves millions in post-launch bias scandals and retraining.',
      'legal-counsel': 'EU AI Act Art. 10 explicitly mandates representative, bias-examined training/validation/test data — plus GDPR Art. 5(1)(e) & 17.',
      'risk-lead': 'Hard pre-training Data Quality & Retention Gates stop toxic datasets from ever entering the foundry upstairs on Floor 90.',
    },
    choices: [
      {
        id: 'd2-c5-lock-quality',
        label: 'Hold Training & Lock Art. 10 Data Gate: Fix Demographic Balance, Honor All 120 Deletions First & Enforce Retention Timers',
        summary: 'Rebalance skewed data, purge opted-out/deleted users before training, and automate storage expiration schedules.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '5/5 FLOOR 89 KEYS COMPLETE — DOMAIN II MASTERED!',
        feedbackBody:
          'The North Art. 10 Data Quality Gate just sealed with a blue verification scan, and the Floor 89 Elevator just unlocked **Floor 90 (Domain III — Safe AI Development & Testing)**! Your Data Governance & Privacy Lab is spotless.',
        colleagueReaction: 'Data Pipeline Engineer: "Dataset balanced, 120 deletions honored, retention timers active — Floor 90 clearance unlocked!"',
        aigpTakeaway:
          'Domain II Capstone Rule: Enforce representative bias-checked datasets (EU AI Act Art. 10), honor Right to Erasure BEFORE training, and automate Storage Limitation timers.',
        roleSpecificNote: {
          caio: 'Enterprise AI Data Governance (Domain II) certified!',
          'legal-counsel': 'Full alignment with EU AI Act Art. 10 & GDPR Art. 5 & 17.',
          'risk-lead': 'Preventive pre-training data quality gate verified effective.',
        },
      },
      {
        id: 'd2-c5-train-skewed',
        label: 'Train on the 85%-Skewed Data Today and Hope the AI Fixes the Bias Automatically',
        summary: 'Skip dataset balancing to hit Friday’s deadline and assume the algorithm stays neutral on its own.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Garbage In, Bias Out — AI Amplifies Skewed Data!',
        feedbackBody:
          'An AI trained on 85% one group learns historical blind spots and performs dramatically worse on underrepresented people — directly violating EU AI Act Article 10!',
        colleagueReaction: 'Fairness Analyst: "Wait — our test run just showed a 38% error spike on underrepresented groups!"',
        aigpTakeaway:
          'AI models do NOT self-correct skewed training data — Article 10 requires checking representativeness and bias BEFORE training.',
        roleSpecificNote: {
          caio: 'High risk of discriminatory product failure.',
          'legal-counsel': 'Direct violation of EU AI Act Art. 10 data governance duties.',
          'risk-lead': 'Injected systemic bias straight into the model.',
        },
      },
      {
        id: 'd2-c5-hoard-forever',
        label: 'Keep Every Raw Record Forever "Just in Case" and Ignore the 120 Deletion Requests Until Next Year',
        summary: 'Never delete historical training data because bigger datasets might be useful someday.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Data Hoarding Violates Storage Limitation & Right to Erasure!',
        feedbackBody:
          'Keeping personal data forever "just in case" breaks **GDPR Art. 5(1)(e) Storage Limitation** — AND training on 120 people who already demanded deletion makes erasing them later nearly impossible!',
        colleagueReaction: 'DPO: "You have 30 days under GDPR Art. 17 to honor erasure — never train a model on users who asked to be deleted!"',
        aigpTakeaway:
          'Always purge pending deletion requests BEFORE training and enforce clear data retention & deletion schedules.',
        roleSpecificNote: {
          caio: 'Massive breach blast radius from hoarded stale data.',
          'legal-counsel': 'Direct breach of GDPR Art. 5(1)(e) & Art. 17.',
          'risk-lead': 'Missing data lifecycle & retention controls.',
        },
      },
    ],
  },
];

/**
 * Plain-English AIGP Exam Mode for FLOOR 89 (Domain II) — 4 plausible IAPP-style options per case!
 */
export const DOMAIN_TWO_EXAM_CHAPTERS: DomainChapter[] = [
  {
    ...DOMAIN_TWO_STORY_CHAPTERS[0],
    title: 'EXAM D2-01 · Lawful Basis, Purpose Compatibility & Legitimate Interest',
    episodeTag: 'D2 EXAM · CASE 1 OF 5',
    coachHint:
      'AIGP Exam Trap: Under GDPR Art. 6(4), repurposing existing data without fresh consent requires a documented Compatibility Assessment (link to original purpose, context, sensitivity, safeguards) — AND for sensitive data (Art. 9 health/biometrics), Legitimate Interest NEVER works; you need explicit consent or a strict Art. 9 exception!',
    choices: [
      {
        id: 'd2-ex1-a',
        label: 'A. Rely on "Legitimate Interest" automatically for ALL customer data, including sensitive health records',
        summary: 'Use Legitimate Interest as a blanket legal basis across both billing chats and health notes.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Legitimate Interest NEVER Covers Special-Category (Health/Biometric) Data',
        feedbackBody:
          'Under GDPR Art. 9, sensitive data (health, race, biometrics, religion) is prohibited by default — you CANNOT use Art. 6 Legitimate Interest alone; you need explicit consent or a specific Art. 9 exception!',
        colleagueReaction: 'Privacy Counsel: "Never use Legitimate Interest for Art. 9 sensitive health data!"',
        aigpTakeaway:
          'Exam Rule: Legitimate Interest requires a 3-part Balancing Test (LIA) and NEVER applies by itself to GDPR Art. 9 Special-Category data.',
        roleSpecificNote: {
          caio: 'Invalid legal basis across sensitive datasets.',
          'legal-counsel': 'Violated GDPR Art. 9 special-category restrictions.',
          'risk-lead': 'Missing LIA & Art. 9 sensitivity gate.',
        },
      },
      {
        id: 'd2-ex1-b',
        label: 'B. Run a Purpose Compatibility Check (Art. 6(4)) or get clear Consent, update Notice, honor Opt-Outs & strip sensitive fields before training',
        summary: 'Confirm a valid lawful basis for secondary AI training, respect Art. 9 sensitivity boundaries, notify users clearly, and apply data minimization.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Spot On! Textbook GDPR Purpose Limitation & Lawful Basis',
        feedbackBody:
          'Nailed it! Before reusing customer records for a new AI purpose, you must verify Lawful Basis (Purpose Compatibility / LIA for non-sensitive data or explicit consent), update transparency notices, honor opt-outs, and minimize personal data.',
        colleagueReaction: 'Head of Data Science: "Clean compatibility check, clear notice, and zero sensitive Art. 9 leakage!"',
        aigpTakeaway:
          'AIGP Domain II Core: Secondary AI training requires verified Lawful Basis + Compatibility/Consent + Transparency + Opt-Out + Data Minimization.',
        roleSpecificNote: {
          caio: 'Defensible enterprise data reuse framework.',
          'legal-counsel': 'Aligned cleanly with GDPR Art. 5, 6(4) & 9.',
          'risk-lead': 'Locked purpose-compatibility gates into the Data Vault.',
        },
      },
      {
        id: 'd2-ex1-c',
        label: 'C. Skip Legal Basis checks completely because AI training only analyzes "patterns," not individual people',
        summary: 'Treat model training as purely mathematical statistics outside the scope of privacy law.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Training on Personal Data IS Regulated Processing',
        feedbackBody:
          'Whenever raw or pseudonymized personal records are fed into an AI training pipeline, regulators treat that ingestion & training step as full "processing of personal data" requiring a valid lawful basis!',
        colleagueReaction: 'Privacy Officer: "Feeding personal chats into a GPU training job is 100% regulated data processing!"',
        aigpTakeaway:
          'Using personal data to train an AI model is regulated processing from Step 1 — even if the final goal is aggregate patterns.',
        roleSpecificNote: {
          caio: 'Leaves training pipelines legally exposed.',
          'legal-counsel': 'Misread GDPR Art. 4(2) definition of processing.',
          'risk-lead': 'Skipped intake privacy screening.',
        },
      },
      {
        id: 'd2-ex1-d',
        label: 'D. Keep old customer chats indefinitely and update the privacy policy silently after training finishes',
        summary: 'Train first to save time, then update the online policy link next month.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Retroactive Notice Fails Both GDPR & FTC Standards!',
        feedbackBody:
          'Transparency must happen BEFORE (or at the time of) new processing — silently training first and changing the policy afterward is a classic enforcement trigger.',
        colleagueReaction: 'Legal Counsel: "Silent after-the-fact policy changes are a top FTC and EU DPA target!"',
        aigpTakeaway:
          'Lawful basis and notice must be established BEFORE training begins, never retroactively.',
        roleSpecificNote: {
          caio: 'Major regulatory & PR risk.',
          'legal-counsel': 'Breaches GDPR Art. 13/14 prior-notice duties.',
          'risk-lead': 'Eliminates preventive governance.',
        },
      },
    ],
  },
  {
    ...DOMAIN_TWO_STORY_CHAPTERS[1],
    title: 'EXAM D2-02 · Anonymization vs. Pseudonymization & Differential Privacy',
    episodeTag: 'D2 EXAM · CASE 2 OF 5',
    coachHint:
      'Two key AIGP exam distinctions: (1) Pseudonymization (replacing names with IDs) is a great security measure, BUT stays legally regulated personal data! (2) Differential Privacy adds carefully calibrated mathematical "noise" so an attacker can’t tell if any single patient was in the training set — balancing privacy vs. accuracy!',
    choices: [
      {
        id: 'd2-ex2-a',
        label: 'A. Replace patient names with hashed IDs and classify the dataset as legally exempt from GDPR & HIPAA',
        summary: 'Use one-way ID hashing on names while keeping exact birthdates, ZIPs, and DICOM headers intact.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Hashing Names = Pseudonymization (Still Regulated!)',
        feedbackBody:
          'Hashing names while keeping indirect identifiers (birthdates, ZIP codes, hidden image headers) is **pseudonymization**, NOT true anonymization — full GDPR and HIPAA rules still apply!',
        colleagueReaction: 'Privacy Engineer: "Hashed IDs + DOB + ZIP is still easily re-identifiable!"',
        aigpTakeaway:
          'Remember: Pseudonymized data (including hashed IDs) REMAINS personal data under GDPR.',
        roleSpecificNote: {
          caio: 'False compliance assumption.',
          'legal-counsel': 'Misclassified pseudonymized data as anonymous.',
          'risk-lead': 'High re-identification risk remains.',
        },
      },
      {
        id: 'd2-ex2-b',
        label: 'B. Strip all 18 HIPAA Safe Harbor identifiers + hidden DICOM metadata, and consider Privacy-Enhancing Tech (like Differential Privacy) with accuracy testing',
        summary: 'Apply true technical de-identification across text & image metadata, plus calibrated PETs where needed.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Correct! Real De-Identification + Smart PETs',
        feedbackBody:
          'Bullseye! True HIPAA Safe Harbor strips ALL 18 identifiers (including dates, small ZIP codes & hidden DICOM headers), and Privacy-Enhancing Technologies like Differential Privacy add calibrated noise to block membership-inference attacks while checking accuracy trade-offs.',
        colleagueReaction: 'Clinical Lead: "All 18 identifiers + DICOM tags scrubbed, and privacy-vs-accuracy calibrated cleanly!"',
        aigpTakeaway:
          'AIGP PETs & De-ID Core: Strip all 18 HIPAA identifiers + metadata; know Differential Privacy adds calibrated noise (trading tiny accuracy for strong individual privacy).',
        roleSpecificNote: {
          caio: 'Gold-standard healthcare AI privacy posture.',
          'legal-counsel': 'Satisfies HIPAA §164.514 & GDPR Privacy-by-Design (Art. 25).',
          'risk-lead': 'Protects against re-identification & membership inference attacks.',
        },
      },
      {
        id: 'd2-ex2-c',
        label: 'C. Crank Differential Privacy noise up to maximum so the model has zero accuracy trade-off',
        summary: 'Assume adding heavy random noise improves both privacy and diagnostic accuracy simultaneously.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Differential Privacy Always Has a Privacy-vs-Utility Trade-Off',
        feedbackBody:
          'More noise = stronger privacy, BUT too much noise ruins clinical accuracy! On the AIGP exam, always recognize that Differential Privacy requires tuning the privacy budget (`epsilon`) carefully.',
        colleagueReaction: 'ML Scientist: "Max noise protected privacy, alright — now the X-ray AI guesses randomly!"',
        aigpTakeaway:
          'Differential Privacy involves a direct trade-off between privacy strength (lower epsilon / more noise) and model accuracy.',
        roleSpecificNote: {
          caio: 'Unusable diagnostic product.',
          'legal-counsel': 'Safety risks from degraded medical accuracy.',
          'risk-lead': 'Misconfigured PET parameters.',
        },
      },
      {
        id: 'd2-ex2-d',
        label: 'D. Keep raw PHI inside the training cluster and rely solely on NDA contracts with the ML team',
        summary: 'Skip data scrubbing and use HR confidentiality agreements as the only safeguard.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'NDAs Don’t Prevent Model Memorization or Data Breaches!',
        feedbackBody:
          'Administrative NDAs cannot replace technical Privacy-by-Design (GDPR Art. 25) or HIPAA Safe Harbor scrubbing before data enters training.',
        colleagueReaction: 'InfoSec: "If the model memorizes patient records, an NDA won’t un-leak them!"',
        aigpTakeaway:
          'Always combine technical minimization/de-identification with administrative controls — never NDAs alone.',
        roleSpecificNote: {
          caio: 'Unacceptable health-data breach exposure.',
          'legal-counsel': 'Fails GDPR Art. 25 & HIPAA Minimum Necessary.',
          'risk-lead': 'Zero technical privacy controls.',
        },
      },
    ],
  },
  {
    ...DOMAIN_TWO_STORY_CHAPTERS[2],
    title: 'EXAM D2-03 · Web Scraping, EU AI Act Art. 53 & Synthetic Data Limits',
    episodeTag: 'D2 EXAM · CASE 3 OF 5',
    coachHint:
      'Remember 3 AIGP exam facts: (1) Under EU AI Act Art. 53, GPAI providers MUST respect copyright TDM opt-outs (like robots.txt) & publish a training-data summary; (2) FTC/courts can order "Algorithmic Disgorgement" (deleting models trained on unlawful data); (3) Pure synthetic loops cause Model Collapse AND can still leak private outliers!',
    choices: [
      {
        id: 'd2-ex3-a',
        label: 'A. Scrape opted-out websites freely — if challenged later, you only pay a small fine and keep the trained AI model',
        summary: 'Assume unlawfully scraped training data can never force deletion of the finished model.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Watch Out for "Algorithmic Disgorgement"!',
        feedbackBody:
          'The FTC and regulators have repeatedly ordered **Algorithmic Disgorgement (Model Deletion)** — forcing companies to destroy the entire AI model trained on unlawfully collected data!',
        colleagueReaction: 'IP Counsel: "We wouldn’t just pay a fine — regulators can order us to DELETE the entire trained model!"',
        aigpTakeaway:
          'Know the term **Algorithmic Disgorgement**: regulators forcing deletion of models trained on unlawful or non-consensual data.',
        roleSpecificNote: {
          caio: 'Total loss of R&D and GPU investment.',
          'legal-counsel': 'Violates EU AI Act Art. 53 & FTC enforcement precedent.',
          'risk-lead': 'Unrecoverable data-lineage contamination.',
        },
      },
      {
        id: 'd2-ex3-b',
        label: 'B. Honor copyright/TDM opt-outs, document provenance (Datasheets for Datasets / Art. 53 summary), and validate synthetic data carefully against real data',
        summary: 'Use lawfully sourced/licensed data with full lineage tracking and treat validated synthetic data as a supplement rather than an unchecked loop.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Bullseye! Airtight Data Provenance & Smart Synthetic Data',
        feedbackBody:
          '100% exam-ready! Respecting TDM opt-outs, keeping living Dataset Lineage (Datasheets / Art. 53 summaries), and validating synthetic data prevents BOTH algorithmic disgorgement AND Model Collapse.',
        colleagueReaction: 'Data Lead: "Clean licenses, full Datasheets, and validated synthetic edge cases — audit-ready!"',
        aigpTakeaway:
          'AIGP Data Provenance Pillars: Respect copyright/TDM opt-outs, document lineage (Datasheets), and validate synthetic data against Model Collapse & privacy leaks.',
        roleSpecificNote: {
          caio: 'Protects core model IP from deletion orders.',
          'legal-counsel': 'Satisfies EU AI Act Art. 53 copyright & summary rules.',
          'risk-lead': 'Prevents Model Collapse and lineage blind spots.',
        },
      },
      {
        id: 'd2-ex3-c',
        label: 'C. Generate 100% synthetic data from an older model — synthetic data is guaranteed 100% private and bias-free',
        summary: 'Skip privacy and fairness checks on synthetic data because it is artificial.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Double Exam Trap! Synthetic Data Can STILL Leak Privacy & Amplify Bias!',
        feedbackBody:
          'Synthetic generators trained on biased or raw private data can **reproduce exact private outliers** (failing anonymity!) AND amplify bias — plus endless synthetic loops trigger **Model Collapse**!',
        colleagueReaction: 'ML Auditor: "Our synthetic set copied 42 rare patient profiles almost verbatim AND doubled the bias gap!"',
        aigpTakeaway:
          'Never assume synthetic data is automatically anonymous or unbiased — always run privacy re-identification & fairness tests on it!',
        roleSpecificNote: {
          caio: 'Hidden bias and privacy flaws.',
          'legal-counsel': 'Can still fail GDPR anonymization tests.',
          'risk-lead': 'High risk of Model Collapse & bias amplification.',
        },
      },
      {
        id: 'd2-ex3-d',
        label: 'D. Publish zero training-data documentation to protect trade secrets — EU AI Act Art. 53 has no summary rule',
        summary: 'Withhold all training-data provenance information even at a high-level summary.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! EU AI Act Art. 53(1)(d) Requires a Public Training-Data Summary',
        feedbackBody:
          'Under EU AI Act Art. 53(1)(d), GPAI providers must publish a sufficiently detailed **summary of training content** using the EU AI Office template (balancing transparency with trade-secret protection).',
        colleagueReaction: 'EU Counsel: "Art. 53 explicitly mandates publishing the AI Office training-data summary!"',
        aigpTakeaway:
          'EU AI Act Art. 53 requires BOTH a copyright compliance policy (respecting TDM opt-outs) AND a public training-data summary.',
        roleSpecificNote: {
          caio: 'Non-compliant for European GPAI launches.',
          'legal-counsel': 'Direct breach of EU AI Act Art. 53(1)(d).',
          'risk-lead': 'Missing dataset provenance transparency.',
        },
      },
    ],
  },
  {
    ...DOMAIN_TWO_STORY_CHAPTERS[3],
    title: 'EXAM D2-04 · Cross-Border Transfers (SCCs + TIA) & GDPR Art. 22',
    episodeTag: 'D2 EXAM · CASE 4 OF 5',
    coachHint:
      'Two big exam traps: (1) After Schrems II, signing Standard Contractual Clauses (SCCs) alone isn’t enough — you must ALSO complete a **Transfer Impact Assessment (TIA)** checking foreign surveillance laws (unless an Adequacy Decision covers the destination)! (2) Under GDPR Art. 22, rubber-stamping AI outputs counts as "solely automated"!',
    choices: [
      {
        id: 'd2-ex4-a',
        label: 'A. Sign Standard Contractual Clauses (SCCs) blindly with zero Transfer Impact Assessment (TIA) and let one analyst rubber-stamp 500 rejections/hour',
        summary: 'Attach boilerplate SCC paper without checking destination-country laws, and add a fast rubber-stamp human step.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Double Exam Trap! SCCs Require a TIA, and Rubber-Stamping Fails Art. 22!',
        feedbackBody:
          'Post-Schrems II, SCCs require a **Transfer Impact Assessment (TIA)** + supplementary safeguards if needed. And a human clicking "Yes" 500 times/hour lacks meaningful authority — failing GDPR Art. 22!',
        colleagueReaction: 'DPO: "Boilerplate SCCs without a TIA AND a 7-second rubber-stamp reviewer fail BOTH tests!"',
        aigpTakeaway:
          'Memorize: SCCs must be paired with a Transfer Impact Assessment (TIA); human review under Art. 22 must be meaningful, never rubber-stamping.',
        roleSpecificNote: {
          caio: 'Vulnerable to transfer suspension and Art. 22 complaints.',
          'legal-counsel': 'Violates Schrems II / GDPR Ch. V & Art. 22.',
          'risk-lead': 'Severe automation bias unmitigated.',
        },
      },
      {
        id: 'd2-ex4-b',
        label: 'B. Use EU Regional Hosting (or Adequacy / SCCs + Transfer Impact Assessment) AND design meaningful Human Review with real time & override authority',
        summary: 'Enforce GDPR Chapter V transfer legality (residency, Adequacy, or SCCs+TIA) and empower trained humans to meaningfully review and overturn AI decisions.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Exact AIGP Precision! Chapter V Transfers + Meaningful Art. 22 Review',
        feedbackBody:
          'Spot on! Keeping EU data in-region (or using an Adequacy Decision like EU–US DPF, or SCCs + TIA) satisfies GDPR Chapter V, while trained reviewers with real time and override power satisfy GDPR Art. 22 & combat automation bias.',
        colleagueReaction: 'Cloud & Privacy Leads: "Compliant transfer bridge locked + meaningful human override live!"',
        aigpTakeaway:
          'AIGP Global Data Rules: Cross-border = Adequacy OR (SCCs + TIA + supplementary measures) OR regional residency; Art. 22 = meaningful human authority (not rubber-stamping).',
        roleSpecificNote: {
          caio: 'Resilient global cloud AI architecture.',
          'legal-counsel': '100% compliant with GDPR Chapter V & Art. 22.',
          'risk-lead': 'Strong controls against data sovereignty & automation-bias risks.',
        },
      },
      {
        id: 'd2-ex4-c',
        label: 'C. Rely on GDPR Art. 49 "Occasional Derogation" to stream 100% of daily EU production traffic overseas',
        summary: 'Use the narrow emergency/occasional transfer exception for permanent daily cloud AI traffic.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Art. 49 Derogations Are Strictly for Rare, Occasional Transfers',
        feedbackBody:
          'GDPR Art. 49 derogations (like one-off consent or contract necessity) CANNOT be used for repetitive, large-scale daily production AI data pipelines!',
        colleagueReaction: 'EU Counsel: "EDPB guidelines strictly forbid using Art. 49 derogations for continuous daily cloud traffic!"',
        aigpTakeaway:
          'Never use GDPR Art. 49 occasional derogations for systematic, recurring cross-border AI pipelines.',
        roleSpecificNote: {
          caio: 'Invalid legal foundation for core cloud operations.',
          'legal-counsel': 'Misapplied GDPR Art. 49 derogation limits.',
          'risk-lead': 'Unlawful ongoing transfer pipeline.',
        },
      },
      {
        id: 'd2-ex4-d',
        label: 'D. Keep data inside Europe, so GDPR Art. 22 automated-decision rules no longer apply',
        summary: 'Assume local EU hosting automatically waives human-review rights for loan rejections.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Hosting Locally Fixes Transfers — NOT Art. 22 Human Review!',
        feedbackBody:
          'Keeping data in an EU data center solves GDPR Chapter V cross-border transfer risk, but **GDPR Art. 22** STILL applies whenever an AI makes solely automated significant decisions (like rejecting a loan) about people in the EU!',
        colleagueReaction: 'DPO: "Local hosting solved the transfer issue, but people STILL have Art. 22 rights to meaningful human review!"',
        aigpTakeaway:
          'Data residency (Chapter V) and Automated Decision-Making safeguards (Art. 22) are TWO separate obligations — solve both!',
        roleSpecificNote: {
          caio: 'Missed customer rights on high-impact decisions.',
          'legal-counsel': 'Left GDPR Art. 22 unaddressed.',
          'risk-lead': 'Unchecked automated decision risk.',
        },
      },
    ],
  },
  {
    ...DOMAIN_TWO_STORY_CHAPTERS[4],
    title: 'EXAM D2-05 · EU AI Act Art. 10 Bias Carve-Out, Retention & Right to Erasure',
    episodeTag: 'D2 EXAM · CASE 5 OF 5',
    coachHint:
      'Huge AIGP Exam Nugget: Under **EU AI Act Art. 10(5)**, High-Risk AI providers get a special narrow exception to process **sensitive data (race, gender, etc.) STRICTLY to detect and fix unfair bias** (with strict safeguards and immediate deletion afterward)! Pair that with Storage Limitation & purging GDPR deletion requests BEFORE training!',
    choices: [
      {
        id: 'd2-ex5-a',
        label: 'A. Never measure demographic fairness because touching race/gender data is ALWAYS illegal — train on the skewed dataset as-is',
        summary: 'Refuse to check for demographic bias out of fear of GDPR Art. 9 sensitive-data rules.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Missed the EU AI Act Art. 10(5) Bias-Testing Exception!',
        feedbackBody:
          'The EU AI Act specifically solved this catch-22! **Article 10(5)** allows High-Risk AI providers to process special-category demographic data **strictly as necessary to detect and correct bias**, with strict security, no sharing, and prompt deletion once bias testing is done!',
        colleagueReaction: 'EU Counsel: "Art. 10(5) specifically lets us test for demographic bias under strict safeguards — we don’t have to fly blind!"',
        aigpTakeaway:
          'Memorize EU AI Act Art. 10(5): Narrow permission to process special-category data STRICTLY for bias detection & correction in High-Risk AI (with strict safeguards & deletion afterward).',
        roleSpecificNote: {
          caio: 'Left major hidden demographic bias undetected.',
          'legal-counsel': 'Missed the Art. 10(5) bias-mitigation carve-out.',
          'risk-lead': 'Cannot prove fairness without testing.',
        },
      },
      {
        id: 'd2-ex5-b',
        label: 'B. Hold Training: Balance & Bias-Test Data (using Art. 10(5) safeguards if needed), Purge All 120 Erasure Requests First & Enforce Retention Timers',
        summary: 'Fix dataset representativeness, honor GDPR Art. 17 deletions before training, and automate Storage Limitation schedules.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '5/5 DOMAIN II EXAM KEYS EARNED — FLOOR 90 UNLOCKED!',
        feedbackBody:
          'Master-level AIGP Domain II! You held the Art. 10 Data Gate until skewed representation was fixed (knowing Art. 10(5) enables safeguarded bias testing!), purged all 120 pending GDPR Art. 17 erasure requests BEFORE training, and locked in Storage Limitation retention timers.',
        colleagueReaction: 'Data Pipeline Engineer: "Balanced dataset, Art. 10(5) bias check logged, 120 deletions purged — Floor 90 unlocked!"',
        aigpTakeaway:
          'Domain II Exam Mastery: Art. 10 representative data + Art. 10(5) safeguarded bias-testing exception + pre-training GDPR Art. 17 erasure + Art. 5(1)(e) retention limits.',
        roleSpecificNote: {
          caio: 'Domain II Exam Mode conquered — Floor 90 ready!',
          'legal-counsel': 'Flawless EU AI Act Art. 10(5) & GDPR Art. 5/17 mastery.',
          'risk-lead': 'Preventive pre-training Data Governance Gate verified.',
        },
      },
      {
        id: 'd2-ex5-c',
        label: 'C. Train on the 120 deleted users today and just promise to "machine-unlearn" them from the neural network next year',
        summary: 'Ignore pending deletion requests before training and rely on unproven post-hoc unlearning.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! Machine Unlearning Is Still Experimental — Purge BEFORE Training!',
        feedbackBody:
          'Removing a single user’s influence from trained neural network weights ("machine unlearning") is notoriously hard and unreliable. Always honor pending GDPR Art. 17 deletion requests **BEFORE** data enters training!',
        colleagueReaction: 'ML Lead: "Unlearning 120 users after training takes a full expensive retrain — purging BEFORE training takes 2 seconds!"',
        aigpTakeaway:
          'Always filter out pending erasure requests BEFORE model training — don’t rely on experimental post-training unlearning.',
        roleSpecificNote: {
          caio: 'Expensive forced retraining down the road.',
          'legal-counsel': 'Direct breach of GDPR Art. 17 (30-day erasure deadline).',
          'risk-lead': 'Broken data-deletion pipeline.',
        },
      },
      {
        id: 'd2-ex5-d',
        label: 'D. Keep all raw demographic bias-testing data permanently forever so auditors can inspect it 10 years later',
        summary: 'Archive raw sensitive demographic files indefinitely with no deletion schedule.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Violates Both GDPR Storage Limitation & Art. 10(5) Prompt-Deletion Rule!',
        feedbackBody:
          'EU AI Act Art. 10(5) explicitly requires **deleting special-category bias-testing data as soon as the bias has been corrected** (or retention period ends) — keep the anonymized audit summary, NOT raw sensitive files forever!',
        colleagueReaction: 'DPO: "Keep the bias test report for auditors — delete the raw sensitive demographic file once testing is done!"',
        aigpTakeaway:
          'Under Art. 10(5), delete raw special-category bias-testing data once bias is corrected, keeping aggregate audit documentation instead.',
        roleSpecificNote: {
          caio: 'Creates a massive long-term sensitive-data breach target.',
          'legal-counsel': 'Breaches EU AI Act Art. 10(5)(f) & GDPR Art. 5(1)(e).',
          'risk-lead': 'Missing automated retention expiration.',
        },
      },
    ],
  },
];

export function getDomainTwoChapters(mode: 'story' | 'exam', role: UserRoleId): DomainChapter[] {
  const base = mode === 'exam' ? DOMAIN_TWO_EXAM_CHAPTERS : DOMAIN_TWO_STORY_CHAPTERS;
  const rolePrefix =
    role === 'legal-counsel'
      ? mode === 'exam'
        ? 'D2 LEGAL EXAM'
        : 'FL.89 LEGAL'
      : role === 'risk-lead'
      ? mode === 'exam'
        ? 'D2 RISK EXAM'
        : 'FL.89 RISK'
      : mode === 'exam'
      ? 'D2 CAIO EXAM'
      : 'FL.89 CAIO';

  return base.map((ch) => ({
    ...ch,
    episodeTag: `${rolePrefix} · CASE ${ch.stepNumber} OF 5`,
  }));
}
