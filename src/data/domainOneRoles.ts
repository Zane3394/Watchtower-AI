import { DomainChapter } from './domainOne';

/**
 * Dedicated Floor 88 Storyline for AI LEGAL & REGULATORY COUNSEL
 * Plain-English legal, contractual, IP, and EU AI Act regulator scenarios — distinct from CAIO & Risk Lead!
 */
export const LEGAL_COUNSEL_CHAPTERS: DomainChapter[] = [
  {
    id: 'ch1-charter',
    stepNumber: 1,
    zoneId: 'boardroom',
    zoneName: 'Executive Governance Boardroom',
    title: 'The "Nobody’s Name on Paper" Board Liability Memo',
    episodeTag: 'LEGAL TRACK · CASE 1 OF 5',
    aigpTopic: 'Legal Accountability · Executive Ownership · Defensible Governance',
    frameworkBadge: 'EU AI Act Art. 16 · NIST GOVERN 2 · Board Liability',
    recommendedBook: 'nist-rmf',
    colleagueQuote: {
      speaker: 'CEO (Glass Boardroom)',
      quote:
        '"Hey Counsel — if we launch our new AI tool WITHOUT putting any executive’s name on an official governance chart, nobody can be blamed personally if something goes wrong... right?"',
    },
    beaconPos: [0, 0.4, -3.8],
    walkStandPos: { x: 0, z: 1.8, lookX: 0, lookY: 0.4, lookZ: -3.8 },
    situationBrief:
      'Red alert in the Boardroom! The CEO thinks keeping AI sign-off informal and unnamed shields the company from lawsuits and fines. As AI Legal Counsel, you need to set up a real legal accountability structure before Friday’s launch.',
    whatToLookForIn3D:
      'Walk straight into the Glass Boardroom: stop the spinning red rings by replacing informal guesswork with a real written Governance Charter & named owners.',
    coachHint:
      'Legal Golden Rule: Hiding ownership doesn’t block regulators — it actually makes penalties WORSE because you can’t prove "due diligence"! You need a written cross-functional AI Governance Committee with clear named RACI owners.',
    roleLens: {
      caio: 'Clear named accountability protects both the Board and customers.',
      'legal-counsel': 'In front of a regulator or judge, documented RACI sign-off is your #1 proof of reasonable care.',
      'risk-lead': 'Named owners make compliance controls auditable from day one.',
    },
    choices: [
      {
        id: 'leg1-charter',
        label: 'Draft a Formal AI Governance Charter with Named RACI Sign-Off Owners & Committee',
        summary: 'Put Legal, Privacy, Risk, Engineering, and Business leaders on a formal charter with clear written approval duties.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 1/5 Earned — Legally Defensible Charter Live!',
        feedbackBody:
          'Smart counsel! You showed the CEO that regulators punish "nobody was watching" way harder than a documented, cross-functional committee with clear named RACI owners.',
        colleagueReaction: 'CEO: "Got it — documented accountability actually PROTECTS the Board. Let’s sign the charter!"',
        aigpTakeaway:
          'AIGP Legal Core: Never leave AI ownership informal. Written cross-functional committees and named RACI owners create defensible due diligence.',
        roleSpecificNote: {
          caio: 'Board governance model locked in.',
          'legal-counsel': 'Established a clean paper trail proving executive due diligence under EU AI Act Art. 16.',
          'risk-lead': 'Governance ownership aligned with ISO 42001 Clause 5.',
        },
      },
      {
        id: 'leg1-verbal',
        label: 'Keep Approvals Verbal Over Coffee So Nothing Shows Up in Discovery',
        summary: 'Skip written policies and just give verbal thumbs-ups in hallways so there is no paper trail.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Regulator Nightmare — Step Still Locked!',
        feedbackBody:
          'When regulators investigate an AI failure, having ZERO written governance records looks like reckless negligence — not clever defense! Try again with a formal written charter.',
        colleagueReaction: 'Outside Counsel: "No written governance charter means we have zero compliance defense in court!"',
        aigpTakeaway:
          'Under modern AI laws (EU AI Act, Colorado AI Act, FTC enforcement), undocumented governance is treated as missing governance.',
        roleSpecificNote: {
          caio: 'Leaves the Board completely exposed.',
          'legal-counsel': 'Destroys your ability to prove reasonable care to regulators.',
          'risk-lead': 'Fails basic auditability.',
        },
      },
      {
        id: 'leg1-disclaimer',
        label: 'Slap a "Not Legally Responsible for AI Errors" Fine-Print Clause on the Website',
        summary: 'Skip internal committees and hope website Terms of Service block all regulatory fines.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Fine Print Can’t Waive Public Safety or AI Laws!',
        feedbackBody:
          'Website Terms of Service can limit some private contract disputes, but fine print NEVER excuses a company from statutory laws like the EU AI Act, GDPR, or civil-rights rules!',
        colleagueReaction: 'Regulator Notice: "A website disclaimer does not waive mandatory AI governance duties."',
        aigpTakeaway:
          'Private disclaimers never override statutory AI safety, privacy, or anti-discrimination laws.',
        roleSpecificNote: {
          caio: 'False sense of security across the executive team.',
          'legal-counsel': 'Statutory regulatory duties cannot be disclaimed in Terms of Service.',
          'risk-lead': 'Leaves internal risks completely unmitigated.',
        },
      },
    ],
  },
  {
    id: 'ch2-shadow-ai',
    stepNumber: 2,
    zoneId: 'shadow-lounge',
    zoneName: 'West Wing AI Inventory & Lounge',
    title: 'The Trade-Secret & Copyright Leakage Crisis',
    episodeTag: 'LEGAL TRACK · CASE 2 OF 5',
    aigpTopic: 'AI IP Leakage · Consumer ToS Traps · Enterprise Zero-Retention',
    frameworkBadge: 'GDPR Art. 28 · Trade Secrets · ISO 42001 Annex A.4',
    recommendedBook: 'privacy-aedts',
    colleagueQuote: {
      speaker: 'Junior Engineer (West Wing Lounge)',
      quote:
        '"I pasted our secret algorithm AND two client contracts into SuperFreeCodeAI.com to fix a bug! Their website was free, so there’s no legal issue, right?"',
    },
    beaconPos: [-10.5, 0.2, 1.5],
    walkStandPos: { x: -6.2, z: 2.2, lookX: -10.5, lookY: -0.2, lookZ: 1.5 },
    situationBrief:
      'Huge legal bleed in the West Wing Lounge! Free consumer AI websites usually bury a Terms-of-Service clause letting them train future models on anything users paste — putting your company’s trade secrets AND client confidential NDAs in immediate breach!',
    whatToLookForIn3D:
      'Look at the West Wing coffee table: cut off the glowing purple leak beam shooting out the window and move staff onto a contracted, zero-retention enterprise tool.',
    coachHint:
      'Think like an AI lawyer: free consumer apps have NO Data Processing Agreement (DPA) and NO confidentiality shield. Block unapproved leaks, log every tool in your AI Registry, and give staff a contracted zero-retention enterprise AI!',
    roleLens: {
      caio: 'Give teams a safe approved tool so they never risk company secrets on free sites.',
      'legal-counsel': 'Pasting client NDA data into a free consumer LLM breaches client contracts, trade-secret law, AND GDPR Art. 28!',
      'risk-lead': 'Combine technical egress blocks with an up-to-date AI Inventory.',
    },
    choices: [
      {
        id: 'leg2-enterprise-dpa',
        label: 'Block Unapproved Free AI, Log Tools in the AI Registry & Roll Out a Contracted Zero-Retention Enterprise AI (with DPA)',
        summary: 'Shut down unvetted public leaks, catalog all AI tools, and give staff a private business-grade AI bound by strict zero-training contracts.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 2/5 Earned — Trade Secrets & Client NDAs Protected!',
        feedbackBody:
          'Emerald shield locked! You stopped confidential code and client contracts from leaking into public training sets while giving engineers a fast, legally contracted zero-retention AI.',
        colleagueReaction: 'Junior Engineer: "Whoa — I had no idea free sites trained on my code! The company private tool works great!"',
        aigpTakeaway:
          'Legal AI Governance Rule: Always require an enterprise contract (DPA + zero data retention + no training on customer prompts) paired with technical leak guards.',
        roleSpecificNote: {
          caio: 'Protected company IP without slowing engineering down.',
          'legal-counsel': 'Prevented NDA breaches, trade-secret loss, and GDPR Art. 28 violations.',
          'risk-lead': 'Eliminated unapproved external AI data egress.',
        },
      },
      {
        id: 'leg2-email-warning',
        label: 'Send a Scary Legal Threat Memo Without Providing Any Approved AI Tool',
        summary: 'Warn staff they will be fired if they touch AI, without offering a safe legal alternative.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Employees Just Moved to Personal Laptops!',
        feedbackBody:
          'When Legal says "NO AI EVER" without giving teams a safe sanctioned alternative, people keep using free chatbots on personal phones where Legal has zero visibility.',
        colleagueReaction: 'IT Security: "Company laptop traffic dropped, then personal-phone hotspot uploads spiked..."',
        aigpTakeaway:
          'Effective AI counsel pairs clear legal guardrails with a safe, contracted enterprise tool so staff actually comply.',
        roleSpecificNote: {
          caio: 'Pushed Shadow AI deeper underground.',
          'legal-counsel': 'Failed to stop real-world IP and client data leakage.',
          'risk-lead': 'Zero technical enforcement.',
        },
      },
      {
        id: 'leg2-checkbox',
        label: 'Tell Staff to Click "Opt Out of Training" in the Free Consumer Account Settings',
        summary: 'Keep using the free site and trust a consumer settings toggle to protect client NDAs.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Consumer Checkboxes Aren’t Legal Contracts!',
        feedbackBody:
          'A free consumer settings toggle gives you zero Data Processing Agreement (DPA), zero confidentiality warranty, and most consumer apps still retain logs for 30+ days for human safety reviewers!',
        colleagueReaction: 'Client General Counsel: "A consumer opt-out checkbox does NOT satisfy our enterprise NDA!"',
        aigpTakeaway:
          'Never rely on consumer UI opt-out switches for confidential company or customer data — always require a signed enterprise DPA & zero-retention terms.',
        roleSpecificNote: {
          caio: 'Leaves major contract breach exposure open.',
          'legal-counsel': 'Fails GDPR Art. 28 processor contract obligations.',
          'risk-lead': 'No central audit trail or access controls.',
        },
      },
    ],
  },
  {
    id: 'ch3-eu-classification',
    stepNumber: 3,
    zoneId: 'law-library',
    zoneName: 'Legal & Regulatory Reference Library',
    title: 'The €35M Workplace Tracker & European Loan Pitch',
    episodeTag: 'LEGAL TRACK · CASE 3 OF 5',
    aigpTopic: 'EU AI Act Prohibited Bans (Art. 5) vs. High-Risk Credit/HR (Annex III)',
    frameworkBadge: 'EU AI Act Art. 5 & Annex III · Penalty Tiers',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'VP of Sales (Legal Desk)',
      quote:
        '"Two huge European deals ready to close: (1) an office camera that reads worker emotions to rate morale, and (2) an AI that scores consumer bank loans! Can we just toss a quick ‘AI Inside’ disclaimer on both?"',
    },
    beaconPos: [10.2, 0.2, 3.8],
    walkStandPos: { x: 6.4, z: 4.8, lookX: 10.2, lookY: -0.3, lookZ: 3.8 },
    situationBrief:
      'Sales wants both European contracts signed by 5 PM! Check the blue EU AI Act book on the desk: one of these products is flat-out ILLEGAL (up to €35M or 7% global sales fine!), while the other is legal ONLY with strict High-Risk safeguards.',
    whatToLookForIn3D:
      'Stand by the spinning 4-Tier EU AI Act Risk Pyramid right beside the gold-embossed EU AI Act book on the desk!',
    coachHint:
      'EU AI Act Art. 5(1)(f) BANS reading employee emotions in the workplace (unless strictly medical/safety!). Meanwhile, scoring consumer loans is Annex III High-Risk — legal to sell, as long as you run full High-Risk conformity & a FRIA rights check!',
    roleLens: {
      caio: 'Stop illegal deals before signing, and budget proper High-Risk compliance for lawful financial AI.',
      'legal-counsel': 'Distinguishing Art. 5 Prohibited (€35M/7% fine) from Annex III High-Risk (€15M/3% fine) is your core legal superpower.',
      'risk-lead': 'Exact risk tiering drives the right compliance controls without over-blocking legal products.',
    },
    choices: [
      {
        id: 'leg3-split-tiers',
        label: 'BLOCK the Workplace Emotion Tracker (Prohibited Art. 5) · Clear the Loan Scorer ONLY Under Full High-Risk Rules (Annex III)',
        summary: 'Kill the illegal workplace emotion deal immediately, and route the consumer loan AI through High-Risk testing, docs & FRIA.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 3/5 Earned — Saved the Company From a €35M Fine!',
        feedbackBody:
          'Flawless legal call! You stopped an illegal EU AI Act Art. 5 workplace emotion tracker cold, while keeping the lawful loan-scoring deal alive inside proper Annex III High-Risk governance.',
        colleagueReaction: 'VP of Sales: "€35M fine?! Thank goodness Legal caught the emotion tracker — let’s build the loan AI the right way!"',
        aigpTakeaway:
          'Always separate Banned AI (Art. 5 — hard stop!) from High-Risk AI (Annex III — legal WITH mandatory lifecycle safeguards).',
        roleSpecificNote: {
          caio: 'Protected enterprise revenue AND regulatory standing.',
          'legal-counsel': 'Zero Article 5 exposure; lawful Annex III pathway defined.',
          'risk-lead': 'Triggered High-Risk risk management & FRIA baseline.',
        },
      },
      {
        id: 'leg3-disclaimer',
        label: 'Approve Both Deals Using an "AI Transparency Notice" Banner (Limited Risk)',
        summary: 'Treat both products like simple chatbots and add a short disclosure pop-up.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'A Pop-Up Notice Never Legalizes Banned AI!',
        feedbackBody:
          'Transparency notices (Art. 50) only cover Limited Risk tools like chatbots or deepfakes. Telling workers "Smile, our AI is tracking your mood!" still violates EU AI Act Article 5!',
        colleagueReaction: 'EU Supervisory Authority: "Workplace emotion inference for morale tracking is strictly prohibited."',
        aigpTakeaway:
          'Art. 50 transparency banners NEVER downgrade Prohibited or High-Risk AI.',
        roleSpecificNote: {
          caio: 'Catastrophic European fine risk on day one.',
          'legal-counsel': 'Direct breach of EU AI Act Art. 5 & Annex III.',
          'risk-lead': 'Missed mandatory High-Risk controls.',
        },
      },
      {
        id: 'leg3-kill-both',
        label: 'Kill BOTH Deals — Ban the Company From Selling Any AI in Europe',
        summary: 'Refuse both the emotion camera and the consumer loan AI so Legal never deals with EU rules.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Right on the Emotion Camera — Too Cautious on Loan AI!',
        feedbackBody:
          'Blocking the emotion camera was 100% right, but consumer loan AI is NOT banned — it is legal as a High-Risk system once you meet Annex III requirements. Great AI lawyers enable safe, legal business!',
        colleagueReaction: 'CEO: "We understand banning the emotion tracker, but show us how to sell the loan AI legally!"',
        aigpTakeaway:
          'High-Risk under the EU AI Act means "allowed WITH strong safeguards," NOT illegal.',
        roleSpecificNote: {
          caio: 'Unnecessarily threw away a legal product line.',
          'legal-counsel': 'Always distinguish Prohibited vs. Regulated High-Risk.',
          'risk-lead': 'Apply proportional controls instead of blanket bans.',
        },
      },
    ],
  },
  {
    id: 'ch4-vendor-blackbox',
    stepNumber: 4,
    zoneId: 'vendor-bay',
    zoneName: 'Third-Party Vendor Procurement Bay',
    title: 'The White-Label Trap: Who Is the Legal "Provider"?',
    episodeTag: 'LEGAL TRACK · CASE 4 OF 5',
    aigpTopic: 'EU AI Act Art. 25 Provider Flip · Vendor Contracts & Audit Rights',
    frameworkBadge: 'EU AI Act Art. 25 & 53 · AI Vendor Addendum',
    recommendedBook: 'aigp-bok',
    colleagueQuote: {
      speaker: 'Marketing & Procurement (Vendor Bay)',
      quote:
        '"We want to slap OUR logo onto this third-party AI hiring API and tweak its scoring weights! They won’t share a Model Card, but we signed a standard NDA — surely the vendor still carries all the legal Provider liability?"',
    },
    beaconPos: [10.4, 0.4, -4.6],
    walkStandPos: { x: 6.6, z: -2.2, lookX: 10.4, lookY: 0.2, lookZ: -4.6 },
    situationBrief:
      'Classic legal ambush in the Vendor Bay! Under EU AI Act Article 25, putting YOUR company brand on a High-Risk vendor AI or modifying how it works flips full **Provider** liability straight onto YOUR company — and a standard NDA won’t give you the technical docs you legally need!',
    whatToLookForIn3D:
      'Walk up to the opaque dark Black Box in the Vendor Bay: crack it open with a real AI Governance Addendum before signing!',
    coachHint:
      'Remember Art. 25: rebrand or heavily modify a High-Risk vendor AI → YOU become the legal Provider! Require an AI Governance Addendum forcing the vendor to hand over Model Cards, bias test proof, audit rights, and 30-day advance notice of model changes.',
    roleLens: {
      caio: 'Never let Marketing white-label a mystery Black Box without full legal transparency.',
      'legal-counsel': 'Art. 25 Provider-flip liability + mandatory upstream documentation flow-down (Art. 53) protect you before signature.',
      'risk-lead': 'Advance change-control notice stops silent 3 AM vendor updates from breaking compliance.',
    },
    choices: [
      {
        id: 'leg4-addendum',
        label: 'Warn Team of Art. 25 Provider-Flip & Require an AI Governance Addendum (Model Card, Audit Rights & 30-Day Change Notice)',
        summary: 'Clarify Provider legal duties before white-labeling and mandate full vendor documentation, bias evidence, and advance notice of weight changes.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 4/5 Earned — Black Box Opened & Art. 25 Trap Defused!',
        feedbackBody:
          'Watch that dark Black Box turn crystal clear! You caught the EU AI Act Art. 25 white-label trap before signing and locked in a rock-solid AI Governance Addendum.',
        colleagueReaction: 'Procurement Lead: "Good thing Legal flagged Art. 25 — the vendor just agreed to full Model Cards and change notices!"',
        aigpTakeaway:
          'Legal Supply-Chain Rule: Rebranding/modifying High-Risk vendor AI flips Provider duties onto YOU (Art. 25) — lock down Model Cards, audit rights, and change notices BEFORE signing.',
        roleSpecificNote: {
          caio: 'Eliminated hidden supply-chain liability.',
          'legal-counsel': 'Protected statutory Provider/Deployer boundaries under Art. 25 & 53.',
          'risk-lead': 'Stopped unannounced silent vendor model drift.',
        },
      },
      {
        id: 'leg4-nda',
        label: 'Rely on the Mutual NDA & Add a Clause Saying "Vendor Pays All Fines"',
        summary: 'Skip technical documentation demands and trust an NDA plus an indemnity refund clause.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'NDAs & Refunds Don’t Stop Regulators From Shutting You Down!',
        feedbackBody:
          'An NDA keeps secrets quiet — it doesn’t give you a Model Card or bias tests! And while an indemnity clause might pay money back later, regulators still enforce Art. 25 directly against YOUR branded product!',
        colleagueReaction: 'General Counsel: "Indemnity can’t stop an EU regulator from pulling our product off the market!"',
        aigpTakeaway:
          'You can negotiate financial refunds in contracts, but you can NEVER contract away statutory Provider accountability.',
        roleSpecificNote: {
          caio: 'Product stays exposed to market recall.',
          'legal-counsel': 'Confused commercial indemnity with statutory EU AI Act compliance.',
          'risk-lead': 'Vendor model remains an unverified Black Box.',
        },
      },
      {
        id: 'leg4-brochure',
        label: 'Accept the Vendor’s "100% Ethical AI" Marketing PDF and Sign Today',
        summary: 'Close the deal before quarter-end using the vendor’s sales brochure as compliance proof.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Sales Brochures Get Laughed Out of Audits!',
        feedbackBody:
          'Glossy marketing claims carry zero legal weight with regulators or courts — when the vendor pushes an untested update at 3 AM, your company is left empty-handed.',
        colleagueReaction: 'Auditor: "Where is the Model Card and technical file? A marketing brochure doesn’t count!"',
        aigpTakeaway:
          'Always verify vendor claims with enforceable contractual documentation and audit rights.',
        roleSpecificNote: {
          caio: 'Major blind spot in third-party governance.',
          'legal-counsel': 'Zero enforceable rights or Annex IV documentation.',
          'risk-lead': 'Supply-chain risk totally unmanaged.',
        },
      },
    ],
  },
  {
    id: 'ch5-conformity-gate',
    stepNumber: 5,
    zoneId: 'conformity-gate',
    zoneName: 'EU AI Act Conformity Gate Bay',
    title: 'The Regulator’s Knock: Pre-Market Sign-Off & FRIA Gate',
    episodeTag: 'LEGAL TRACK · CASE 5 OF 5',
    aigpTopic: 'Pre-Market Conformity · CE Mark · Art. 27 FRIA Rights Check',
    frameworkBadge: 'EU AI Act Art. 27, 43, 48 & 49 · Pre-Launch Gate',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Product Director (North Gate)',
      quote:
        '"Our European loan-scoring AI is coded and ready! Can we launch today and finish the Declaration of Conformity, CE mark, EU Registry, and Art. 27 FRIA rights check next quarter?"',
    },
    beaconPos: [-4.2, 0.5, -7.2],
    walkStandPos: { x: -4.2, z: -2.4, lookX: -4.2, lookY: 0.4, lookZ: -7.2 },
    situationBrief:
      'Final legal checkpoint on Floor 88! Product wants to launch a High-Risk consumer loan AI in Europe BEFORE completing mandatory pre-market legal paperwork. Lock the Conformity Gate with the exact legal timing to unlock Floor 89!',
    whatToLookForIn3D:
      'Walk up to the towering North Conformity Gate overlooking the fjord: seal the gate so zero High-Risk AI can ship before pre-market sign-off!',
    coachHint:
      'EU AI Act Art. 43, 48, 49 & 27 are crystal clear: Conformity Assessment, CE Marking, EU Database registration, AND the private-bank FRIA rights check MUST all be completed BEFORE launch — never 3 months later!',
    roleLens: {
      caio: 'Enforceable release gates turn legal strategy into real enterprise protection.',
      'legal-counsel': 'Pre-market conformity & FRIA completion before launch is a bright-line statutory requirement.',
      'risk-lead': 'Hard release gates prevent deadline pressure from bypassing compliance.',
    },
    choices: [
      {
        id: 'leg5-lock-gate',
        label: 'Hold Launch & Lock Mandatory Pre-Market Gate (Conformity Check, CE Mark, EU Registry & Art. 27 FRIA BEFORE Go-Live)',
        summary: 'Require full pre-market conformity paperwork and the private-credit FRIA rights check before opening the release gate.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '5/5 LEGAL KEYS EARNED — FLOOR 89 ELEVATOR UNLOCKED!',
        feedbackBody:
          'The holographic Conformity Gate just sealed shut with a blue scanner, and the Floor 89 Elevator behind you slid open in emerald! Your legal pre-market gate is airtight.',
        colleagueReaction: 'Product Director: "Understood — pre-market really means BEFORE market! Paperwork complete, Floor 89 is open!"',
        aigpTakeaway:
          'EU AI Act Bright-Line Rule: Conformity assessment, CE marking, EU registration, and Art. 27 FRIAs are strictly PRE-launch duties.',
        roleSpecificNote: {
          caio: 'Domain I Legal Governance baseline certified!',
          'legal-counsel': '100% aligned with EU AI Act Art. 27, 43, 47, 48 & 49.',
          'risk-lead': 'Preventive release controls verified and locked.',
        },
      },
      {
        id: 'leg5-ship-later',
        label: 'Ship Today and Schedule Conformity & FRIA Paperwork for Q3',
        summary: 'Hit this week’s launch target and backfill the legal compliance file in 90 days.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Willful Violation Alert — Conformity Is BEFORE Launch!',
        feedbackBody:
          'Launching a High-Risk loan AI onto European consumers without pre-market conformity, CE marking, and an Art. 27 FRIA is a textbook willful violation (€15M / 3% penalty tier)!',
        colleagueReaction: 'EU Regulator: "Pre-market conformity cannot be backfilled 90 days after scoring live consumers!"',
        aigpTakeaway:
          'Never defer pre-market High-Risk conformity or FRIA duties until after deployment.',
        roleSpecificNote: {
          caio: 'Exposes the enterprise to immediate regulatory enforcement.',
          'legal-counsel': 'Breaches EU AI Act Art. 27, 43 & 48.',
          'risk-lead': 'Zero preventive gate control.',
        },
      },
      {
        id: 'leg5-dpia-skip',
        label: 'Skip the FRIA & CE Mark Since We Finished a GDPR Privacy Check (DPIA) Last Month',
        summary: 'Use our existing GDPR privacy DPIA as a legal substitute for EU AI Act pre-launch requirements.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'A Privacy DPIA Doesn’t Replace a FRIA or CE Mark!',
        feedbackBody:
          'A GDPR DPIA is a great starting point that an Art. 27 FRIA can build on — but a privacy check alone does NOT cover broader fundamental rights, non-discrimination, or EU AI Act CE marking!',
        colleagueReaction: 'Privacy & AI Counsel: "FRIA complements a DPIA — it never lets us skip the FRIA or CE mark!"',
        aigpTakeaway:
          'GDPR DPIA ≠ EU AI Act FRIA + CE Mark. Complete BOTH when deploying High-Risk credit/banking AI.',
        roleSpecificNote: {
          caio: 'Incomplete compliance package.',
          'legal-counsel': 'Confused GDPR Art. 35 DPIA with EU AI Act Art. 27 & 48.',
          'risk-lead': 'Missing discrimination & pre-market gate checks.',
        },
      },
    ],
  },
];

/**
 * Dedicated Floor 88 Storyline for AI RISK & COMPLIANCE LEAD
 * Plain-English operational controls, NIST RMF, ISO 42001 inventories, drift & release gates!
 */
export const RISK_LEAD_CHAPTERS: DomainChapter[] = [
  {
    id: 'ch1-charter',
    stepNumber: 1,
    zoneId: 'boardroom',
    zoneName: 'Executive Governance Boardroom',
    title: 'The Broken Risk Register & Audit Referee Conflict',
    episodeTag: 'RISK TRACK · CASE 1 OF 5',
    aigpTopic: 'NIST AI RMF GOVERN · Three Lines of Defense · Unified Risk Scale',
    frameworkBadge: 'NIST GOVERN 1–2 · ISO 42001 Cl. 5 · 3 Lines of Defense',
    recommendedBook: 'nist-rmf',
    colleagueQuote: {
      speaker: 'Chief Risk Officer (Boardroom)',
      quote:
        '"Three departments invented three totally different AI risk spreadsheets — AND someone asked Internal Audit to sit on the launch committee and approve new AI releases! How do we fix this mess?"',
    },
    beaconPos: [0, 0.4, -3.8],
    walkStandPos: { x: 0, z: 1.8, lookX: 0, lookY: 0.4, lookZ: -3.8 },
    situationBrief:
      'Total risk-management chaos in the Boardroom! Without one shared risk scale or clear Three Lines of Defense, teams are rating the exact same risky AI as "Low" in Sales and "Critical" in Risk — while risking Internal Audit’s independence!',
    whatToLookForIn3D:
      'Walk into the Glass Boardroom: align those chaotic spinning red rings by locking in one shared Risk Framework & clean Three Lines of Defense.',
    coachHint:
      'Easy Risk Lead rule: 1st Line (Builders) build; 2nd Line (Cross-functional AI Governance Committee & Risk) sets ONE shared risk scale & approval gate; 3rd Line (Internal Audit) stays strictly independent as the referee!',
    roleLens: {
      caio: 'One enterprise risk appetite keeps every business unit playing by the same rules.',
      'legal-counsel': 'Consistent risk scoring proves fair, repeatable governance.',
      'risk-lead': 'Unifying NIST GOVERN + ISO 42001 Clause 5 + independent 3rd-line audit is the bedrock of AI risk management.',
    },
    choices: [
      {
        id: 'rsk1-unified',
        label: 'Unify One Enterprise AI Risk Scale Under a 2nd-Line Cross-Functional Committee & Keep Internal Audit Independent (3rd Line)',
        summary: 'Standardize risk ratings company-wide, give the 2nd-Line committee clear RACI approval duties, and keep Internal Audit strictly as independent checkers.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 1/5 Earned — Unified Risk Governance Live!',
        feedbackBody:
          'Boom! The red rings snapped into a steady cobalt Governance Crest. Every team now uses one unified risk scale, 2nd-Line owns policy/sign-off, and Internal Audit stays 100% independent!',
        colleagueReaction: 'CRO: "Finally — one risk scale across the whole company AND clean audit independence!"',
        aigpTakeaway:
          'AIGP Risk Core: Establish one enterprise AI risk tolerance via a 2nd-Line cross-functional committee while keeping 3rd-Line Internal Audit strictly independent.',
        roleSpecificNote: {
          caio: 'Unified visibility across every business unit.',
          'legal-counsel': 'Repeatable, defensible risk triage.',
          'risk-lead': 'Satisfies NIST GOVERN 1–2 and ISO 42001 Clause 5 & 9.2.',
        },
      },
      {
        id: 'rsk1-audit-approves',
        label: 'Put Internal Audit in Charge of Approving Every AI Release So Teams Take It Seriously',
        summary: 'Have 3rd-Line auditors review and sign off on every new AI launch before go-live.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Referee Conflict! Internal Audit Cannot Approve Launches',
        feedbackBody:
          'Internal Audit is the 3rd Line (the independent referee). If auditors start approving product launches, they can no longer audit those launches objectively later!',
        colleagueReaction: 'Head of Internal Audit: "We can’t grade our own homework — keep approvals in the 2nd Line!"',
        aigpTakeaway:
          'Under the Three Lines of Defense, Internal Audit (3rd Line) provides independent assurance — NEVER operational launch approval.',
        roleSpecificNote: {
          caio: 'Breaks Board assurance structure.',
          'legal-counsel': 'Compromises audit impartiality.',
          'risk-lead': 'Violates ISO 42001 Clause 9.2 audit independence.',
        },
      },
      {
        id: 'rsk1-separate-scales',
        label: 'Let Each Department Keep Its Own Risk Spreadsheet to Move Faster',
        summary: 'Allow Engineering, HR, and Sales to define "High Risk" however they like.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Apples vs. Oranges — Zero Enterprise Visibility!',
        feedbackBody:
          'When Sales calls a High-Risk hiring tool "Low Risk" on their custom spreadsheet, dangerous models slip straight past executive oversight. Unify under one shared governance charter!',
        colleagueReaction: 'CRO: "We can’t report enterprise AI risk to the Board when three teams use three different definitions of ‘High Risk’!"',
        aigpTakeaway:
          'NIST AI RMF GOVERN requires consistent, organization-wide risk tolerances and categorization.',
        roleSpecificNote: {
          caio: 'Board gets fragmented, unreliable risk reports.',
          'legal-counsel': 'Inconsistent EU AI Act risk tiering.',
          'risk-lead': 'Fails NIST GOVERN 1.3 enterprise risk standardization.',
        },
      },
    ],
  },
  {
    id: 'ch2-shadow-ai',
    stepNumber: 2,
    zoneId: 'shadow-lounge',
    zoneName: 'West Wing AI Inventory & Lounge',
    title: 'Invisible SaaS AI Sprawl & The Living Inventory',
    episodeTag: 'RISK TRACK · CASE 2 OF 5',
    aigpTopic: 'ISO 42001 AI Asset Inventory · Embedded SaaS AI · Automated Discovery',
    frameworkBadge: 'ISO/IEC 42001 Annex A.4 · NIST GOVERN 1.6 · CASB/DLP',
    recommendedBook: 'iso-42001',
    colleagueQuote: {
      speaker: 'InfoSec Engineer (West Wing Lounge)',
      quote:
        '"Our network scan just caught 14 unauthorized Shadow AI chatbots PLUS 6 hidden AI buttons quietly turned on inside our existing HR & CRM software! Our spreadsheet only tracks custom in-house models — what’s our move?"',
    },
    beaconPos: [-10.5, 0.2, 1.5],
    walkStandPos: { x: -6.2, z: 2.2, lookX: -10.5, lookY: -0.2, lookZ: 1.5 },
    situationBrief:
      'You can’t manage risks you can’t see! Half of modern Shadow AI isn’t even a separate website — it’s built-in AI features quietly switched on inside software you already use, alongside unapproved free chatbots leaking company data.',
    whatToLookForIn3D:
      'Look at the West Wing coffee table: lock an emerald DLP firewall around that rogue laptop and bring ALL custom, bought, and built-in AI into one live registry!',
    coachHint:
      'ISO 42001 Annex A.4 Rule: Your AI Asset Inventory must track EVERYTHING (custom models + vendor APIs + built-in SaaS AI buttons), powered by continuous network discovery/DLP AND a safe zero-retention enterprise AI alternative!',
    roleLens: {
      caio: 'Bring hidden SaaS and Shadow AI into one clear dashboard.',
      'legal-counsel': 'You are still legally a Deployer for hidden AI toggles inside vendor apps.',
      'risk-lead': 'Automated discovery + complete ISO 42001 inventory + safe enterprise proxy closes the blind spot permanently.',
    },
    choices: [
      {
        id: 'rsk2-live-inventory',
        label: 'Build a Complete Live AI Inventory (Custom + Vendor + Built-In SaaS AI) with Automated DLP Discovery & Safe Zero-Retention Proxy',
        summary: 'Catalog every AI touchpoint, auto-detect unapproved traffic, and give teams a safe private RAG enterprise tool.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 2/5 Earned — 100% AI Inventory Visibility Achieved!',
        feedbackBody:
          'Emerald sandbox locked! All 14 rogue chatbots and 6 hidden SaaS AI toggles are now tracked in your live ISO 42001 AI Registry, and teams are routed safely through your zero-retention proxy.',
        colleagueReaction: 'InfoSec Engineer: "Data leak stopped cold, and every built-in SaaS AI feature is now inventoried!"',
        aigpTakeaway:
          'AIGP Inventory Rule: Track Built + Bought + Embedded SaaS + Open-Source AI continuously using technical discovery + procurement intake + a safe approved tool.',
        roleSpecificNote: {
          caio: 'Full executive visibility across the entire tech stack.',
          'legal-counsel': 'No surprise unregistered High-Risk SaaS deployers.',
          'risk-lead': 'ISO 42001 Annex A.4 & NIST GOVERN 1.6 satisfied.',
        },
      },
      {
        id: 'rsk2-custom-only',
        label: 'Only Track Models Our Own Engineers Train From Scratch — Let Vendors Worry About SaaS AI',
        summary: 'Keep the inventory tiny by excluding built-in AI buttons inside third-party software.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Massive Blind Spot — Embedded SaaS AI Is Still YOUR Risk!',
        feedbackBody:
          'When an HR SaaS app turns on an AI resume-ranking button, YOUR company is the legal Deployer! Leaving vendor/embedded AI out of your inventory fails ISO 42001 and hides High-Risk tools.',
        colleagueReaction: 'ISO Auditor: "You missed 6 High-Risk embedded AI tools — that’s a major non-conformity!"',
        aigpTakeaway:
          'Your AI System Inventory MUST cover third-party and embedded SaaS AI features, never just in-house custom models.',
        roleSpecificNote: {
          caio: 'Leaves most real enterprise AI usage invisible.',
          'legal-counsel': 'Hidden Deployer duties under EU AI Act & NYC LL144.',
          'risk-lead': 'Fails ISO 42001 Annex A.4 completeness.',
        },
      },
      {
        id: 'rsk2-annual-email',
        label: 'Send an Annual Email Asking Managers to Self-Report Any AI Tools in Excel',
        summary: 'Collect a once-a-year manual spreadsheet without deploying network discovery controls.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Outdated Before You Even Hit Save!',
        feedbackBody:
          'AI tools and SaaS updates roll out weekly — a once-a-year manual Excel sheet leaves 11 months of unmonitored Shadow AI data leaks.',
        colleagueReaction: 'InfoSec Engineer: "Half the managers didn’t even know their CRM enabled an AI assistant last month!"',
        aigpTakeaway:
          'Replace static annual spreadsheets with living inventories backed by automated discovery & procurement gates.',
        roleSpecificNote: {
          caio: 'Perpetual blind spots between yearly surveys.',
          'legal-counsel': 'Cannot demonstrate active ongoing monitoring.',
          'risk-lead': 'Reactive manual tracking fails continuous risk management.',
        },
      },
    ],
  },
  {
    id: 'ch3-eu-classification',
    stepNumber: 3,
    zoneId: 'law-library',
    zoneName: 'Legal & Regulatory Reference Library',
    title: 'The Risk-Tier Triage Audit: Where Controls Begin',
    episodeTag: 'RISK TRACK · CASE 3 OF 5',
    aigpTopic: 'Risk-Based Tiering · Proportional Controls · NIST MAP & EU Pyramid',
    frameworkBadge: 'EU AI Act Risk Pyramid · NIST MAP 1–3',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Compliance Analyst (Legal Desk)',
      quote:
        '"Two systems just entered our Risk Intake queue: (1) an office emotion-scoring camera for manager reviews, and (2) an automated job-candidate resume ranker. Should we assign BOTH the exact same ‘Medium Risk’ checklist?"',
    },
    beaconPos: [10.2, 0.2, 3.8],
    walkStandPos: { x: 6.4, z: 4.8, lookX: 10.2, lookY: -0.3, lookZ: 3.8 },
    situationBrief:
      'Risk classification is the master switch of AI governance! Treating a BANNED practice like "Medium Risk" invites €35M fines, while treating a High-Risk hiring tool like a simple chatbot skips bias testing and human oversight.',
    whatToLookForIn3D:
      'Inspect the 4-Tier EU AI Act Risk Pyramid (Red = Banned, Amber = High-Risk, Blue = Limited, Green = Minimal) beside the Law Books on the desk.',
    coachHint:
      'Match controls to actual risk tier: (1) Office emotion scoring for reviews = Unacceptable/PROHIBITED (stop immediately!). (2) Automated resume ranking = HIGH-RISK (activate bias testing, Model Cards, human-in-the-loop & conformity gate!).',
    roleLens: {
      caio: 'Focus heavy compliance budgets on true High-Risk AI and kill Prohibited projects on Day 1.',
      'legal-counsel': 'Exact tiering maps directly to statutory EU AI Act articles.',
      'risk-lead': 'Proportional risk tiering is the bridge between NIST MAP and actionable technical controls.',
    },
    choices: [
      {
        id: 'rsk3-proportional',
        label: 'REJECT the Emotion Camera (Unacceptable/Prohibited) · Assign Full High-Risk Control Baseline (Bias Audit + HITL + Docs) to the Resume Ranker',
        summary: 'Block prohibited AI at intake and activate the exact High-Risk lifecycle controls for automated hiring.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 3/5 Earned — Risk-Proportionate Control Baseline Live!',
        feedbackBody:
          'Textbook risk triage! You killed the prohibited workplace emotion tracker at the intake door and activated full High-Risk controls (bias testing, human oversight, documentation) for the hiring AI.',
        colleagueReaction: 'Compliance Analyst: "Crystal clear — emotion tracker rejected, and the hiring AI is routed into full High-Risk testing!"',
        aigpTakeaway:
          'Risk-Based Governance: Screen for Prohibited red-lines first, then scale technical controls strictly to risk tier (never one-size-fits-all).',
        roleSpecificNote: {
          caio: 'Resources focused where real harm and regulatory risk live.',
          'legal-counsel': 'Clean EU AI Act Art. 5 & Annex III classification.',
          'risk-lead': 'Activated proportional bias, HITL, and monitoring controls.',
        },
      },
      {
        id: 'rsk3-same-medium',
        label: 'Apply One Standard "Medium Risk" Checklist to Both Tools to Keep Intake Simple',
        summary: 'Save time by giving every AI project the exact same 10-question checklist.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'One-Size-Fits-All Misses Banned & High-Risk Rules!',
        feedbackBody:
          'A generic checklist would accidentally approve a BANNED workplace emotion camera while failing to trigger mandatory bias audits and human oversight on the High-Risk hiring tool!',
        colleagueReaction: 'Compliance Analyst: "Uh oh — our generic checklist just green-lit a prohibited EU AI Act practice!"',
        aigpTakeaway:
          'AIGP & NIST AI RMF emphasize risk-proportionate governance — never flat one-size-fits-all checklists.',
        roleSpecificNote: {
          caio: 'Huge compliance failure on both ends.',
          'legal-counsel': 'Violates Art. 5 & Annex III statutory tiers.',
          'risk-lead': 'Failed NIST MAP context & impact risk sizing.',
        },
      },
      {
        id: 'rsk3-zero-hr',
        label: 'Rate Both as Unacceptable Risk and Permanently Ban All HR Automation',
        summary: 'Block every hiring tool forever so Risk never has to monitor bias metrics.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Right on Emotion Tracking — Over-Blocking Lawful Hiring AI!',
        feedbackBody:
          'Automated hiring AI is High-Risk — NOT prohibited! Great Risk Leads build safe guardrails (bias audits + human-in-the-loop) so lawful High-Risk tools can run safely.',
        colleagueReaction: 'VP of HR: "We get banning emotion tracking, but High-Risk doesn’t mean banned — help us run hiring AI safely!"',
        aigpTakeaway:
          'Good AI risk management enables safe, governed High-Risk AI rather than banning everything.',
        roleSpecificNote: {
          caio: 'Hurt business competitiveness unnecessarily.',
          'legal-counsel': 'Conflated Prohibited vs. High-Risk tiers.',
          'risk-lead': 'Missed the purpose of proportional risk mitigation.',
        },
      },
    ],
  },
  {
    id: 'ch4-vendor-blackbox',
    stepNumber: 4,
    zoneId: 'vendor-bay',
    zoneName: 'Third-Party Vendor Procurement Bay',
    title: 'The 3 AM Silent Model Drift & Supply-Chain Blind Spot',
    episodeTag: 'RISK TRACK · CASE 4 OF 5',
    aigpTopic: 'Third-Party AI Supply-Chain Risk · Silent Weight Drift · Model Cards',
    frameworkBadge: 'NIST MAP 4 & MANAGE 4 · ISO 42001 Annex A.10',
    recommendedBook: 'aigp-bok',
    colleagueQuote: {
      speaker: 'ML Ops Engineer (Vendor Bay)',
      quote:
        '"Our external resume-API vendor refuses to give us a Model Card or bias metrics, AND they silently swap model weights at 3 AM without warning! Yesterday our fairness scores suddenly crashed — how do we stop this?"',
    },
    beaconPos: [10.4, 0.4, -4.6],
    walkStandPos: { x: 6.6, z: -2.2, lookX: 10.4, lookY: 0.2, lookZ: -4.6 },
    situationBrief:
      'Classic third-party operational AI risk! When an external AI vendor silently updates their model overnight, EVERY fairness and accuracy test you ran last month becomes instantly invalid!',
    whatToLookForIn3D:
      'Look at the smoky opaque Black Box on the pedestal: enforce living Model Cards, bias test disclosures, and advance change-control alerts to turn it crystal clear!',
    coachHint:
      'NIST MAP 4 & ISO 42001 Supply-Chain Rule: Lock down third-party AI BEFORE onboarding with mandatory living Model Cards, shared bias/eval metrics, audit rights, and 30-day advance notice before any substantial weight update!',
    roleLens: {
      caio: 'Turn procurement into an active supply-chain risk gate.',
      'legal-counsel': 'Contractual change-control clauses protect ongoing regulatory conformity.',
      'risk-lead': 'Advance update notices + living Model Cards prevent silent overnight drift from blindsiding your monitoring.',
    },
    choices: [
      {
        id: 'rsk4-controls',
        label: 'Enforce Supply-Chain Risk Controls: Living Model Card, Bias Metrics, Audit Rights & 30-Day Advance Change-Control Notice',
        summary: 'Require version pinning or advance notice before weight updates plus full model lineage and bias audit evidence.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Key 4/5 Earned — Supply-Chain Drift Locked Down!',
        feedbackBody:
          'Watch the smoky Black Box turn transparent! With versioned change-control alerts, living Model Cards, and bias evidence locked in, no 3 AM vendor push can silently break your fairness baseline again.',
        colleagueReaction: 'ML Ops Engineer: "Version pinning + 30-day change alerts + full Model Card — now we can actually monitor drift!"',
        aigpTakeaway:
          'AIGP Supply-Chain Best Practice: Require living Model Cards, bias testing transparency, audit rights, and advance notice of substantial vendor model updates.',
        roleSpecificNote: {
          caio: 'Eliminated hidden third-party operational shocks.',
          'legal-counsel': 'Aligned vendor flow-down with EU AI Act Art. 25 & 53.',
          'risk-lead': 'Closed NIST MAP 4 & ISO 42001 Annex A.10 supply-chain gaps.',
        },
      },
      {
        id: 'rsk4-spot-check',
        label: 'Skip Vendor Requirements and Just Manually Spot-Check 5 Outputs Once a Year',
        summary: 'Sign the vendor’s default contract and check a handful of outputs manually every December.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: '5 Samples a Year Won’t Catch Silent Bias Drift!',
        feedbackBody:
          'Checking 5 random resumes once a year has zero statistical power — a silent 3 AM vendor update could discriminate against thousands of applicants for 11 months before anyone notices!',
        colleagueReaction: 'ML Ops Engineer: "5 manual checks a year wouldn’t even notice a 25% accuracy crash!"',
        aigpTakeaway:
          'Third-party High-Risk AI requires structured vendor transparency, change notices, and continuous automated monitoring.',
        roleSpecificNote: {
          caio: 'Leaves live customers exposed for months.',
          'legal-counsel': 'Fails post-market monitoring obligations.',
          'risk-lead': 'Ineffective detective control design.',
        },
      },
      {
        id: 'rsk4-trust-soc2',
        label: 'Accept the Vendor’s Standard SOC 2 Security Report as Proof Their AI Isn’t Biased',
        summary: 'Treat a standard IT security report (SOC 2) as sufficient AI governance due diligence.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam & Real-World Trap! SOC 2 Checks Security — NOT AI Bias or Drift!',
        feedbackBody:
          'SOC 2 verifies server security and uptime, which is helpful — but SOC 2 does NOT audit training data bias, hallucination rates, Model Cards, or silent model weight updates!',
        colleagueReaction: 'External Auditor: "SOC 2 checks server firewalls — where are the AI bias metrics and Model Card?!"',
        aigpTakeaway:
          'Traditional IT security certs (SOC 2 / ISO 27001) do NOT cover AI-specific risks like bias, data provenance, or model drift — you need AI-specific controls (ISO 42001 / Model Cards).',
        roleSpecificNote: {
          caio: 'Left core AI risks completely unvetted.',
          'legal-counsel': 'Does not satisfy EU AI Act technical documentation duties.',
          'risk-lead': 'Confused InfoSec controls with AI risk controls.',
        },
      },
    ],
  },
  {
    id: 'ch5-conformity-gate',
    stepNumber: 5,
    zoneId: 'conformity-gate',
    zoneName: 'EU AI Act Conformity Gate Bay',
    title: 'Hard Stop-Release Gate vs. The "VP Emergency Override"',
    episodeTag: 'RISK TRACK · CASE 5 OF 5',
    aigpTopic: 'Enforceable Pre-Deployment Controls · Segregation of Duties · Release Gates',
    frameworkBadge: 'NIST GOVERN 6 · ISO 42001 Cl. 8 · EU AI Act Art. 43',
    recommendedBook: 'iso-42001',
    colleagueQuote: {
      speaker: 'Release Manager (North Gate)',
      quote:
        '"All our automated pre-launch tests are wired into the North Conformity Gate — BUT a VP just asked us to add a hidden ‘Quarterly Deadline Override’ button so Product can skip failing compliance checks when sales gets impatient!"',
    },
    beaconPos: [-4.2, 0.5, -7.2],
    walkStandPos: { x: -4.2, z: -2.4, lookX: -4.2, lookY: 0.4, lookZ: -7.2 },
    situationBrief:
      'Final Risk & Compliance checkpoint on Floor 88! Paper policies only work when release gates actually hold under deadline pressure. Decide whether to lock an enforceable pre-deployment Conformity Gate to earn Key 5/5 and unlock Floor 89!',
    whatToLookForIn3D:
      'Walk up to the North Conformity Gate overlooking the fjord: watch the raised amber gate arm drop and ignite the blue verification scanner once you lock it!',
    coachHint:
      'Control Effectiveness Golden Rule: A gate that Product can unilaterally bypass under sales pressure is rated "Control Ineffective" in every ISO 42001 & regulatory audit! Enforce a hard pre-launch stop-release gate with formal multi-stakeholder exception review.',
    roleLens: {
      caio: 'True governance holds firm on launch week, not just on PowerPoint slides.',
      'legal-counsel': 'Un-bypassable pre-market gates prevent accidental EU AI Act Art. 43 breaches.',
      'risk-lead': 'Enforceable preventive controls + formal exception governance turn NIST GOVERN & ISO 42001 into reality.',
    },
    choices: [
      {
        id: 'rsk5-hard-gate',
        label: 'Lock Hard Pre-Deployment Conformity Gate (Zero Unilateral Bypass — Full Sign-Off Required Before Launch)',
        summary: 'Block production release until RACI sign-off, inventory registration, risk-tier controls, and vendor Model Cards pass verification.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '5/5 RISK KEYS EARNED — FLOOR 89 ELEVATOR UNLOCKED!',
        feedbackBody:
          'The holographic Conformity Gate just sealed with a blue verification scanner, and the Executive Elevator behind you slid open in emerald! Every Domain I preventive control is operational.',
        colleagueReaction: 'Release Manager: "Override button deleted — Conformity Gate locked and Floor 89 is officially open!"',
        aigpTakeaway:
          'Preventive AI Risk Controls: Paper governance becomes real only when backed by enforceable pre-deployment release gates that cannot be casually bypassed.',
        roleSpecificNote: {
          caio: 'Enterprise AI Governance Foundation (Domain I) certified!',
          'legal-counsel': 'Pre-market EU AI Act Art. 43 compliance gate enforced.',
          'risk-lead': 'ISO 42001 Clause 8 operational control verified effective.',
        },
      },
      {
        id: 'rsk5-override-btn',
        label: 'Add the "Quarterly Deadline Override" Button So VPs Can Skip Checks Whenever Needed',
        summary: 'Keep the gate active for normal weeks, but allow unilateral executive bypasses before quarter-end.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Control Rated INEFFECTIVE — Bypassed in 11 Seconds!',
        feedbackBody:
          'The moment deadline pressure hit, a VP clicked "Skip Compliance" and shipped an untested High-Risk model straight to live customers! A bypassable gate fails every ISO 42001 and regulatory audit.',
        colleagueReaction: 'Internal Auditor: "Unilateral override button found — entire release gate rated Ineffective!"',
        aigpTakeaway:
          'Any High-Risk release exception requires formal documented risk-acceptance by the Governance Committee — NEVER a unilateral sales/product override button.',
        roleSpecificNote: {
          caio: 'Destroys governance credibility across the company.',
          'legal-counsel': 'Causes direct pre-market regulatory violations.',
          'risk-lead': 'Major ISO 42001 Clause 8 control failure.',
        },
      },
      {
        id: 'rsk5-warning-only',
        label: 'Turn the Conformity Gate Into a Passive "Advisory Email" That Never Blocks Releases',
        summary: 'Let every model ship immediately and email the Risk team a weekly summary afterward.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Detective Emails Don’t Replace Preventive Pre-Launch Gates!',
        feedbackBody:
          'Finding out next Tuesday that an unvetted High-Risk model already rejected 1,200 applicants over the weekend is far too late. High-Risk AI requires PREVENTIVE pre-launch gates!',
        colleagueReaction: 'Release Manager: "An advisory email won’t stop a broken model from going live on Friday night!"',
        aigpTakeaway:
          'Pair preventive pre-launch gates (Domain I) with detective post-market monitoring (Domain IV) — never rely on post-launch emails alone.',
        roleSpecificNote: {
          caio: 'Exposes live users to preventable harm.',
          'legal-counsel': 'Fails mandatory pre-market conformity rules.',
          'risk-lead': 'Eliminates preventive lifecycle controls.',
        },
      },
    ],
  },
];
