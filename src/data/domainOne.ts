import { LawBookId } from './lawBooks';

export type UserRoleId = 'caio' | 'legal-counsel' | 'risk-lead';

export type DomainZoneId =
  | 'boardroom'
  | 'shadow-lounge'
  | 'law-library'
  | 'vendor-bay'
  | 'conformity-gate';

export interface RoleDefinition {
  id: UserRoleId;
  title: string;
  shortTitle: string;
  department: string;
  badgeColor: string;
  tagline: string;
  responsibilities: string[];
  domainOneFocus: string;
  greetingLine: string;
}

export interface MissionChoice {
  id: string;
  label: string;
  summary: string;
  isOptimal: boolean;
  scoreDelta: number;
  feedbackTitle: string;
  feedbackBody: string;
  colleagueReaction: string;
  aigpTakeaway: string;
  roleSpecificNote: Record<UserRoleId, string>;
}

export interface DomainChapter {
  id: string;
  stepNumber: number;
  zoneId: DomainZoneId;
  zoneName: string;
  title: string;
  episodeTag: string;
  aigpTopic: string;
  frameworkBadge: string;
  recommendedBook: LawBookId;
  colleagueQuote: { speaker: string; quote: string };
  beaconPos: [number, number, number];
  walkStandPos: { x: number; z: number; lookX: number; lookY: number; lookZ: number };
  situationBrief: string;
  whatToLookForIn3D: string;
  coachHint: string;
  roleLens: Record<UserRoleId, string>;
  choices: MissionChoice[];
}

export const ROLES: Record<UserRoleId, RoleDefinition> = {
  caio: {
    id: 'caio',
    title: 'Chief AI Governance Officer (CAIO)',
    shortTitle: 'Chief AI Officer',
    department: 'Executive Office · Floor 88',
    badgeColor: '#2563eb',
    tagline: 'Lead enterprise AI accountability, risk appetite, and board-level sign-off.',
    responsibilities: [
      'Establish cross-functional AI Governance Committee & RACI ownership',
      'Balance fast innovation with clear executive AI risk tolerance',
      'Unlock Floor 89 clearance by bringing all 5 Domain I pillars online',
    ],
    domainOneFocus: 'Strategic Accountability, Governance Operating Model & Executive Oversight',
    greetingLine:
      'Welcome to Floor 88! Three teams are sprinting to launch AI tools with zero shared rules. Clear all 5 Domain I governance checkpoints to unlock the Executive Elevator to Floor 89 (Domain II).',
  },
  'legal-counsel': {
    id: 'legal-counsel',
    title: 'AI Legal & Regulatory Counsel',
    shortTitle: 'AI Legal Counsel',
    department: 'Office of General Counsel · Floor 88',
    badgeColor: '#7c3aed',
    tagline: 'Classify EU AI Act risk tiers, block prohibited AI, and enforce vendor liability.',
    responsibilities: [
      'Screen proposed AI projects against EU AI Act Prohibited & High-Risk annexes',
      'Lock down third-party AI vendor contracts, Model Cards & audit clauses',
      'Shield the company from €15M–€35M fines and unlock Floor 89 clearance',
    ],
    domainOneFocus: 'EU AI Act Risk Tiers, Prohibited Practices & Contractual Accountability',
    greetingLine:
      'EU AI Act regulators are watching, and someone in Product just pitched an office mood-tracking camera! Clear all 5 Domain I legal & governance checkpoints to unlock the elevator to Floor 89.',
  },
  'risk-lead': {
    id: 'risk-lead',
    title: 'AI Risk & Compliance Lead',
    shortTitle: 'AI Risk Lead',
    department: 'Enterprise Risk & Assurance · Floor 88',
    badgeColor: '#0d9488',
    tagline: 'Operationalize NIST AI RMF GOVERN, ISO 42001 inventory, and release gates.',
    responsibilities: [
      'Hunt down Shadow AI blind spots and build a live AI Asset Inventory',
      'Turn NIST AI RMF GOVERN & ISO 42001 into enforceable release checkpoints',
      'Lock the North Conformity Gate to earn your clearance key to Floor 89',
    ],
    domainOneFocus: 'NIST AI RMF GOVERN, ISO/IEC 42001 AIMS & Release Gate Controls',
    greetingLine:
      'Our AI Inventory is leaking Shadow AI and the Conformity Gate is stuck wide open! Solve each Floor 88 checkpoint in sequence to light up all 5 elevator keys and unlock Floor 89.',
  },
};

export const ROLE_LIST: RoleDefinition[] = Object.values(ROLES);

export const DOMAIN_ONE_CHAPTERS: DomainChapter[] = [
  {
    id: 'ch1-charter',
    stepNumber: 1,
    zoneId: 'boardroom',
    zoneName: 'Executive Governance Boardroom',
    title: 'The "Not My Problem" Boardroom Showdown',
    episodeTag: 'CASE 01 · WHO OWNS THE AI?',
    aigpTopic: 'Domain I.A — Organizational AI Governance & RACI Accountability',
    frameworkBadge: 'NIST AI RMF GOVERN 1 & 2 · ISO 42001 Cl. 5',
    recommendedBook: 'nist-rmf',
    colleagueQuote: {
      speaker: 'VP of Product (Boardroom)',
      quote:
        '"Engineering says Legal approves the AI. Legal says HR owns it. HR says the vendor owns it. Who is actually signing off on Friday’s launch?!"',
    },
    beaconPos: [0, 0.4, -3.8],
    walkStandPos: { x: 0, z: 1.8, lookX: 0, lookY: 0.4, lookZ: -3.8 },
    situationBrief:
      'Chaos in the Glass Boardroom! Three departments are racing to launch AI tools with zero shared governance policy, no RACI matrix, and total finger-pointing over who is accountable if an AI harms a customer or job applicant.',
    whatToLookForIn3D:
      'Walk straight ahead into the Glass Boardroom: the spinning red Accountability Rings over the walnut table show fractured departmental ownership waiting for your Governance Charter.',
    coachHint:
      'AIGP Domain I Golden Rule: AI governance fails inside a single silo. You need a cross-functional AI Governance Committee (Legal, Privacy, Risk, Engineering, Business) with formally documented RACI accountability backed by leadership.',
    roleLens: {
      caio: 'As CAIO, you set the operating model — charter a real cross-functional committee with clear RACI ownership.',
      'legal-counsel': 'Without named accountable owners on paper, regulatory liability lands straight on the C-Suite with zero due-diligence defense.',
      'risk-lead': 'NIST GOVERN 2.1 & ISO 42001 Clause 5 require formally defined, auditable governance roles before any high-risk system ships.',
    },
    choices: [
      {
        id: 'ch1-committee',
        label: 'Charter Cross-Functional AI Governance Committee & RACI Matrix',
        summary: 'Unite Legal, Privacy, Risk, Engineering & Business under documented RACI sign-off authority and executive sponsorship.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Clearance Key 1/5 Earned — Governance Charter Live!',
        feedbackBody:
          'Boom! The chaotic red rings in the Boardroom just locked into a steady cobalt Governance Crest. Every department now knows exactly who is Responsible, Accountable, Consulted, and Informed — unlocking Step 2!',
        colleagueReaction: 'VP of Product: "Finally! Clear RACI owners and a real sign-off path."',
        aigpTakeaway:
          'AIGP Domain I Core Principle: Effective AI governance starts with top-down executive accountability, cross-functional representation, and a formal RACI matrix (NIST GOVERN 1 & 2).',
        roleSpecificNote: {
          caio: 'Board governance sign-off achieved — your committee now sets enterprise risk appetite.',
          'legal-counsel': 'Clear accountability chains now establish defensible due diligence under EU AI Act Art. 16.',
          'risk-lead': 'ISO/IEC 42001 Clause 5 leadership & role assignment requirement satisfied.',
        },
      },
      {
        id: 'ch1-ai-policy',
        label: 'Ask an AI Chatbot to Draft a 1-Page Policy & Email It Out',
        summary: 'Paste a generic AI-generated ethics pledge into Slack and hope teams follow it.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Nice Try — Slack Pledges Don’t Govern AI!',
        feedbackBody:
          'Everyone reacted with a 👍 emoji in Slack and immediately went back to launching ungoverned tools. A generic ethics pledge with no named RACI owners or decision authority won’t unlock Step 2 — try again!',
        colleagueReaction: 'General Counsel: "A thumbs-up emoji is not going to hold up with EU regulators..."',
        aigpTakeaway:
          'High-level ethics statements without enforceable accountability, governance bodies, and named RACI owners are classic "ethics washing."',
        roleSpecificNote: {
          caio: 'The Board rejected the informal memo and asked for a formal governance charter.',
          'legal-counsel': 'Zero legal defensibility without documented authority & escalation paths.',
          'risk-lead': 'Fails NIST GOVERN 1.2 & ISO 42001 Clause 5.3 outright.',
        },
      },
      {
        id: 'ch1-eng-only',
        label: 'Let Each Engineering Squad Self-Approve Their Own Models',
        summary: 'Keep sprints moving fast by letting builders grade their own compliance homework.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Conflict of Interest Alert — Step Still Locked!',
        feedbackBody:
          'Engineers have launch deadlines to hit — asking builders to self-certify legal & fundamental-rights risk creates a classic conflict of interest. Fix the governance model to earn Key 1/5!',
        colleagueReaction: 'Internal Auditor: "Builders grading their own compliance homework? That’s a red flag."',
        aigpTakeaway:
          'Independent cross-functional oversight is mandatory in Domain I; engineering teams cannot be sole judges of legal, privacy, and societal risk.',
        roleSpecificNote: {
          caio: 'Leaves massive executive blind spots across business units.',
          'legal-counsel': 'No independent legal screening for regulated use cases.',
          'risk-lead': 'Violates segregation of duties and NIST GOVERN 2.3.',
        },
      },
    ],
  },
  {
    id: 'ch2-shadow-ai',
    stepNumber: 2,
    zoneId: 'shadow-lounge',
    zoneName: 'West Wing AI Inventory & Lounge',
    title: 'Caught Red-Handed: The Shadow AI Coffee Lounge',
    episodeTag: 'CASE 02 · ROGUE AI IN THE WILD',
    aigpTopic: 'Domain I.B — AI Asset Inventory & Shadow AI Containment',
    frameworkBadge: 'ISO/IEC 42001 Annex A.4 · NIST GOVERN 1.6',
    recommendedBook: 'iso-42001',
    colleagueQuote: {
      speaker: 'Recruiter (West Wing Lounge)',
      quote:
        '"Look, I had 400 resumes to read before lunch, so I signed up for FreeResumeGPT.ai with my company email. It’s super fast — is that bad?!"',
    },
    beaconPos: [-10.5, 0.2, 1.5],
    walkStandPos: { x: -6.2, z: 2.2, lookX: -10.5, lookY: -0.2, lookZ: 1.5 },
    situationBrief:
      'Walk over to the West Wing Lounge! A recruiter is pasting real candidate resumes (names, addresses, work history) into an unapproved free consumer LLM that trains on user prompts — completely invisible in your AI Asset Inventory.',
    whatToLookForIn3D:
      'Look at the West Wing coffee table: a glowing purple Rogue Shadow AI Laptop is shooting magenta data beams straight out the skyscraper window!',
    coachHint:
      'Think practically like an AIGP pro: you can’t govern what isn’t in your AI Asset Inventory — AND pure "ban everything" memos just drive employees onto personal phones. Combine discovery guardrails + inventory registration + an approved safe enterprise AI tool!',
    roleLens: {
      caio: 'Turn Shadow AI into governed innovation: register the use case and give staff a safe, zero-retention enterprise tool.',
      'legal-counsel': 'Consumer LLMs with default training-data retention trigger immediate GDPR / privacy & IP leakage exposure.',
      'risk-lead': 'ISO 42001 Annex A.4 requires a living AI System Inventory backed by technical discovery & DLP guardrails.',
    },
    choices: [
      {
        id: 'ch2-inventory-proxy',
        label: 'Deploy AI Inventory Discovery + Zero-Retention Enterprise AI Proxy',
        summary: 'Sandbox the rogue endpoint, log it into the AI Asset Registry, and route staff to an approved, PII-redacting enterprise copilot.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Clearance Key 2/5 Earned — Shadow AI Sandboxed!',
        feedbackBody:
          'An emerald firewall cage just locked around the rogue laptop, cutting off the unauthorized siphon beam! The recruiter happily switched to the approved zero-retention enterprise proxy — unlocking Step 3!',
        colleagueReaction: 'Recruiter: "Oh awesome, the approved enterprise tool is even faster AND keeps candidate data private!"',
        aigpTakeaway:
          'AIGP Domain I Best Practice: Defeat Shadow AI with three pillars together — (1) living AI Asset Inventory, (2) technical discovery/DLP gateway, and (3) a safe sanctioned alternative.',
        roleSpecificNote: {
          caio: 'Boosted team productivity while bringing 100% of AI endpoints under executive visibility.',
          'legal-counsel': 'Halted unauthorized third-party data retention and unregistered deployer liability.',
          'risk-lead': 'Closed the ISO 42001 Annex A.4 inventory blind spot with automated egress controls.',
        },
      },
      {
        id: 'ch2-angry-ban',
        label: 'Send an All-Caps Policy Banning All AI Tools Forever',
        summary: 'Threaten disciplinary action via email without offering an approved tool or technical controls.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Oops — They Just Switched to Their Personal Phones!',
        feedbackBody:
          'Five minutes after your stern memo, employees started snapping photos of screens with personal phones to keep using the free chatbot. Pure bans without safe alternatives & technical discovery fail in the real world — try again!',
        colleagueReaction: 'InfoSec Analyst: "Network traffic dipped, then mobile hotspot usage tripled..."',
        aigpTakeaway:
          'Prohibition without sanctioned tools and technical discovery pushes Shadow AI underground where governance has zero visibility.',
        roleSpecificNote: {
          caio: 'Morale dropped and real risk actually increased.',
          'legal-counsel': 'Unenforced memos do not prove effective technical safeguards.',
          'risk-lead': 'Shadow endpoints remain missing from your AI Asset Inventory.',
        },
      },
      {
        id: 'ch2-ignore-fast',
        label: 'Look the Other Way Since Hiring Is Behind Schedule',
        summary: 'Let Recruiting finish this hiring sprint on the free tool and promise to review it next quarter.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: '400 Candidate Resumes Just Entered a Public Training Set!',
        feedbackBody:
          'FreeResumeGPT.ai’s Terms of Service explicitly grant them rights to train on uploaded resumes. That’s an instant privacy & governance breach — contain it properly to unlock Step 3!',
        colleagueReaction: 'DPO: "We now have 400 unredacted resumes inside an unvetted third-party model!"',
        aigpTakeaway:
          'Never defer Shadow AI containment when personal data or confidential IP is actively leaving the enterprise perimeter.',
        roleSpecificNote: {
          caio: 'Major reputational and board-level risk exposure.',
          'legal-counsel': 'Potential GDPR / state privacy breach notification event.',
          'risk-lead': 'Critical control failure on unapproved external AI egress.',
        },
      },
    ],
  },
  {
    id: 'ch3-eu-classification',
    stepNumber: 3,
    zoneId: 'law-library',
    zoneName: 'Legal & Regulatory Reference Library',
    title: 'The "MoodCam 3000" EU AI Act Pop Quiz',
    episodeTag: 'CASE 03 · PROHIBITED VS. HIGH-RISK',
    aigpTopic: 'Domain I.C — EU AI Act Risk Pyramid & Prohibited Practices',
    frameworkBadge: 'EU AI Act Art. 5 (Prohibited) & Annex III (High-Risk)',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Chief People Officer (Legal Desk)',
      quote:
        '"Two fun launches for Monday: (1) MoodCam 3000 to scan employee facial emotions on Zoom calls, and (2) TalentScreen Pro to rank job resumes! Both just need a tiny disclaimer banner, right?"',
    },
    beaconPos: [10.2, 0.2, 3.8],
    walkStandPos: { x: 6.4, z: 4.8, lookX: 10.2, lookY: -0.3, lookZ: 3.8 },
    situationBrief:
      'Two hot proposals just hit the Walnut Legal Library Desk! Before you decide, feel free to click the glowing blue EU AI Act Hardcover Book right on the desk and inspect the 4-tier Risk Pyramid floating next to it.',
    whatToLookForIn3D:
      'Walk to the South-East Legal Library: look at the 4-tier EU AI Act Risk Pyramid (Red = Prohibited, Amber = High-Risk, Blue = Limited, Green = Minimal) beside the 5 clickable Law Books!',
    coachHint:
      'Check EU AI Act Article 5(1)(f): inferring emotions in the workplace is a PROHIBITED (Unacceptable Risk) practice! Meanwhile, automated recruiting/resume ranking falls squarely under Annex III §4 HIGH-RISK (requiring conformity assessment, bias testing & HITL).',
    roleLens: {
      caio: 'Kill prohibited projects on Day 1 before sunk R&D cost — and budget real High-Risk governance for Hiring AI.',
      'legal-counsel': 'Article 5 prohibited AI carries the EU AI Act’s nuclear penalty: up to €35M or 7% of global annual turnover!',
      'risk-lead': 'Risk classification is the master switch of Domain I — it dictates every control required in Domains II, III, and IV.',
    },
    choices: [
      {
        id: 'ch3-correct-tier',
        label: 'KILL MoodCam 3000 (Prohibited Art. 5) · Gate TalentScreen Pro as High-Risk (Annex III)',
        summary: 'Block workplace emotion recognition outright and route the hiring screener into full High-Risk conformity controls.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Clearance Key 3/5 Earned — EU Risk Pyramid Mastered!',
        feedbackBody:
          'You just saved the company from a €35M Article 5 catastrophe by shutting down MoodCam 3000 immediately, while properly routing TalentScreen Pro into Annex III High-Risk governance — unlocking Step 4!',
        colleagueReaction: 'Chief People Officer: "Whoa — €35M fine?! Good thing we checked the EU AI Act desk first!"',
        aigpTakeaway:
          'AIGP Exam Essential: Always screen for EU AI Act Art. 5 Prohibited practices FIRST (workplace emotion inference, social scoring, manipulative subliminal AI), then map Annex I / III High-Risk obligations.',
        roleSpecificNote: {
          caio: 'Protected company reputation and focused engineering budget on compliant High-Risk AI.',
          'legal-counsel': 'Avoided €35M / 7% turnover exposure under Article 5(1)(f).',
          'risk-lead': 'Correctly activated the Annex III High-Risk control baseline.',
        },
      },
      {
        id: 'ch3-sticker-both',
        label: 'Approve Both as Limited Risk — Just Slap an "AI-Powered!" Banner on Zoom',
        summary: 'Treat both tools like harmless chatbots and rely on a transparency notice.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'BZZT! Transparency Banners Cannot Legalize Prohibited AI!',
        feedbackBody:
          'Adding a "Smile! You’re on AI!" banner does NOT make an EU AI Act Article 5 Prohibited practice legal — and Hiring AI is Annex III High-Risk, not Limited Risk. Check the blue EU AI Act book on the desk and try again!',
        colleagueReaction: 'EU Regulator Alert: "Workplace emotion inference is prohibited under Art. 5(1)(f)!"',
        aigpTakeaway:
          'Art. 50 transparency notices only cover Limited Risk systems (like chatbots or deepfakes) — they never excuse Prohibited or High-Risk duties.',
        roleSpecificNote: {
          caio: 'Immediate regulatory shutdown risk on launch day.',
          'legal-counsel': 'Direct violation of EU AI Act Art. 5 and Annex III.',
          'risk-lead': 'Failed to classify High-Risk obligations accurately.',
        },
      },
      {
        id: 'ch3-block-both',
        label: 'Ban Both Systems Permanently — Zero AI Allowed in HR',
        summary: 'Refuse both MoodCam 3000 and TalentScreen Pro so the company never touches High-Risk AI.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Safe on MoodCam, Too Conservative on Hiring AI!',
        feedbackBody:
          'Blocking MoodCam 3000 was right, but TalentScreen Pro is NOT prohibited — it is legally permitted as a High-Risk system once governed with Annex III controls! Governance enables safe AI, not blanket "No." Try again!',
        colleagueReaction: 'CEO: "We get banning MoodCam, but High-Risk doesn’t mean illegal — show us how to govern Hiring AI!"',
        aigpTakeaway:
          'High-Risk under the EU AI Act means "permitted WITH strict lifecycle safeguards (Art. 9–15)", NOT prohibited.',
        roleSpecificNote: {
          caio: 'Over-blocking lawful High-Risk innovation hurts competitiveness.',
          'legal-counsel': 'Distinguish clearly between Art. 5 Prohibited vs. Annex III High-Risk.',
          'risk-lead': 'Apply risk-proportionate controls rather than banning lawful use cases.',
        },
      },
    ],
  },
  {
    id: 'ch4-vendor-blackbox',
    stepNumber: 4,
    zoneId: 'vendor-bay',
    zoneName: 'Third-Party Vendor Procurement Bay',
    title: 'Trust Me, Bro: The Mysterious Vendor Black Box',
    episodeTag: 'CASE 04 · SUPPLY-CHAIN ACCOUNTABILITY',
    aigpTopic: 'Domain I.D — Third-Party AI Procurement & Vendor Transparency',
    frameworkBadge: 'EU AI Act Art. 25 & 53 · NIST MAP 4 · AIGP Procurement',
    recommendedBook: 'aigp-bok',
    colleagueQuote: {
      speaker: 'Procurement Lead (Vendor Bay)',
      quote:
        '"The AI vendor says their model is ‘proprietary secret sauce’ — no Model Card, no bias metrics, and they can push silent weight updates at 3 AM. Should we just sign?"',
    },
    beaconPos: [10.4, 0.4, -4.6],
    walkStandPos: { x: 6.6, z: -2.2, lookX: 10.4, lookY: 0.2, lookZ: -4.6 },
    situationBrief:
      'Walk over to the East-North Vendor Procurement Bay! TalentScreen Pro depends on a third-party resume-parsing API, and the vendor is refusing to share technical documentation, training data summaries, or change notices.',
    whatToLookForIn3D:
      'Look at the marble pedestal in the East-North Vendor Bay: a smoky opaque 3D Black Box is hiding the vendor’s neural core until you enforce contractual transparency!',
    coachHint:
      'AIGP Domain I Procurement Law: You can outsource code, NEVER accountability. Demand an AI Governance Addendum requiring a Model Card, training-data summary, bias audit evidence, audit rights, and advance notice of substantial model modifications (EU AI Act Art. 25).',
    roleLens: {
      caio: 'Make AI governance a non-negotiable procurement checkpoint so opaque vendors cannot inject hidden liability.',
      'legal-counsel': 'Under EU AI Act Art. 25, modifying or white-labeling an opaque High-Risk vendor AI can shift full Provider liability onto YOUR company!',
      'risk-lead': 'Silent 3 AM model updates break your baseline validation and render your Model Card obsolete overnight.',
    },
    choices: [
      {
        id: 'ch4-contract-controls',
        label: 'Mandate AI Vendor Governance Addendum (Model Card, Change Notice & Audit Rights)',
        summary: 'Require living Model Cards, bias test sharing, data-use restrictions, and 30-day advance notice before substantial weight changes.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Clearance Key 4/5 Earned — Black Box Opened!',
        feedbackBody:
          'Watch the smoky Black Box in front of you dissolve into crystal-clear glass! The vendor signed your AI Governance Addendum, exposing lineage, audit rights, and change-control alerts — unlocking Step 5!',
        colleagueReaction: 'Procurement Lead: "They folded as soon as we cited EU AI Act Art. 25 & 53 — full Model Card incoming!"',
        aigpTakeaway:
          'AIGP Domain I Supply-Chain Rule: Build AI transparency, documentation, change-control, and audit rights directly into procurement contracts BEFORE onboarding.',
        roleSpecificNote: {
          caio: 'Procurement now operates as a true first line of AI governance defense.',
          'legal-counsel': 'Protected Provider vs. Deployer liability boundaries under EU AI Act Art. 25.',
          'risk-lead': 'Eliminated silent upstream drift from unannounced 3 AM vendor pushes.',
        },
      },
      {
        id: 'ch4-brochure',
        label: 'Sign Standard SaaS Terms — Their Glossy Brochure Says "100% Ethical AI!"',
        summary: 'Accept marketing claims at face value so the contract closes before quarter-end.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Marketing Brochures Don’t Pass Audits!',
        feedbackBody:
          'Two weeks later, the vendor silently pushed an untested weight update at 3 AM and broke your hiring fairness ratio — with zero contractual notice or audit recourse. Crack open that Black Box properly to unlock Step 5!',
        colleagueReaction: 'External Auditor: "Show me the vendor’s Model Card and change log — oh, you only have a sales PDF?"',
        aigpTakeaway:
          'Never accept unverified vendor marketing claims; enterprise Deployers retain legal accountability for third-party AI failures.',
        roleSpecificNote: {
          caio: 'Left the enterprise blind to third-party operational failures.',
          'legal-counsel': 'Zero contractual indemnity or Art. 25 protection.',
          'risk-lead': 'Supply-chain risk remains completely unmitigated.',
        },
      },
      {
        id: 'ch4-nda-only',
        label: 'Just Sign a Mutual NDA and Skip All AI Documentation Clauses',
        summary: 'Keep things confidential without requesting Model Cards, sub-processors, or update notices.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'An NDA Protects Secrets — Not AI Governance!',
        feedbackBody:
          'NDAs keep data confidential, which is good, but they still leave the vendor’s model as an unverified Black Box with no Model Card or bias disclosures. Add real AI procurement controls to earn Key 4/5!',
        colleagueReaction: 'Procurement Lead: "The NDA is signed, but we still have zero idea what data trained their model..."',
        aigpTakeaway:
          'Standard commercial NDAs do not cover AI-specific risks like training provenance, bias testing, or substantial model modifications.',
        roleSpecificNote: {
          caio: 'Missing visibility into core product risk.',
          'legal-counsel': 'Does not satisfy EU AI Act Art. 11/53 documentation flow-down.',
          'risk-lead': 'Audit trail gap remains open.',
        },
      },
    ],
  },
  {
    id: 'ch5-conformity-gate',
    stepNumber: 5,
    zoneId: 'conformity-gate',
    zoneName: 'EU AI Act Conformity Gate Bay',
    title: 'Final Lock: Seal the Release Gate & Unlock Floor 89!',
    episodeTag: 'CASE 05 · FINAL FLOOR 88 CHECKPOINT',
    aigpTopic: 'Domain I.E — Operationalizing Pre-Deployment Conformity Gates',
    frameworkBadge: 'EU AI Act Art. 9, 16 & 43 · NIST GOVERN 6',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Release Engineer (North Gate)',
      quote:
        '"The North Conformity Gate arm is still propped wide open with amber warning lights! Should we lock mandatory pre-deployment checks or leave a ‘Ship Fast Override’ button?"',
    },
    beaconPos: [-4.2, 0.5, -7.2],
    walkStandPos: { x: -4.2, z: -2.4, lookX: -4.2, lookY: 0.4, lookZ: -7.2 },
    situationBrief:
      'Final Domain I checkpoint on Floor 88! You’ve chartered the RACI Committee, contained Shadow AI, classified EU AI Act risk tiers, and cracked open the Vendor Black Box. Now turn those policies into a real, enforceable pre-deployment Conformity Gate to earn Key 5/5 and unlock the Executive Elevator to Floor 89 (Domain II)!',
    whatToLookForIn3D:
      'Walk up to the towering North Conformity Gate overlooking the skyline: watch the raised amber barrier arm slam shut and ignite a blue holographic laser scanner when you lock it!',
    coachHint:
      'Domain I succeeds when paper policies become hard engineering gates. High-Risk AI requires mandatory pre-deployment conformity verification with true stop-release authority (EU AI Act Art. 16 & 43).',
    roleLens: {
      caio: 'This gate is how your governance charter actually holds teeth in production — no sign-off, no launch.',
      'legal-counsel': 'EU AI Act Art. 43 mandates completing conformity readiness BEFORE placing a High-Risk AI on the market.',
      'risk-lead': 'Mandatory release gates turn NIST GOVERN policies into verifiable, tamper-proof operational controls.',
    },
    choices: [
      {
        id: 'ch5-lock-gate',
        label: 'Lock Mandatory Pre-Deployment Conformity Gate & Authorize Floor 89 Elevator',
        summary: 'Enforce hard release holds until RACI sign-off, EU risk tiering, vendor Model Cards, and compliance gates pass.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '5/5 KEYS COMPLETE — FLOOR 89 ELEVATOR UNLOCKED!',
        feedbackBody:
          'The holographic Conformity Gate just sealed with a blue laser scanner, and the Executive Elevator doors behind you in the South Atrium just slid open in glowing emerald! You have mastered AIGP Domain I!',
        colleagueReaction: 'Release Engineer: "Conformity Gate locked! Floor 89 Elevator just went green — see you upstairs for Domain II!"',
        aigpTakeaway:
          'Operational AI Governance = connecting accountability, inventory, legal classification, and vendor transparency into enforceable pre-deployment gates.',
        roleSpecificNote: {
          caio: 'Enterprise AI Governance Foundation (Domain I) is live and board-certified!',
          'legal-counsel': 'EU AI Act pre-deployment conformity workflow is now legally defensible.',
          'risk-lead': 'NIST GOVERN & ISO 42001 management system release checkpoint verified.',
        },
      },
      {
        id: 'ch5-override-btn',
        label: 'Add a "Quarterly Deadline Override" Bypass Button for Product VPs',
        summary: 'Run the checks, but let executives click "Skip Compliance" whenever sales wants an early launch.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Bypass Button Pressed 11 Seconds Later!',
        feedbackBody:
          'A Product VP immediately smashed the "Skip Compliance" button and shipped an unvetted High-Risk model! A gate anyone can bypass under deadline pressure isn’t a gate — lock it properly to unlock Floor 89!',
        colleagueReaction: 'Release Engineer: "Uh... someone just bypassed the gate 11 seconds after we added that button."',
        aigpTakeaway:
          'High-Risk conformity gates must have genuine stop-release enforcement; informal bypasses defeat the entire governance program.',
        roleSpecificNote: {
          caio: 'Undermines board accountability and governance credibility.',
          'legal-counsel': 'Breaches EU AI Act Art. 16 & 43 pre-market conformity duties.',
          'risk-lead': 'Control rated ineffective due to bypassable design.',
        },
      },
      {
        id: 'ch5-post-launch',
        label: 'Ship First, Run the Conformity Check 6 Months After Launch',
        summary: 'Deploy straight to customers today and schedule the compliance check for Q3.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Too Late — Conformity Is PRE-Deployment!',
        feedbackBody:
          'Waiting 6 months after live candidates or patients are impacted violates the core rule of EU AI Act Art. 43: conformity assessment must happen BEFORE placing High-Risk AI on the market. Lock the gate now!',
        colleagueReaction: 'Legal Counsel: "Regulators call ‘ship first, comply later’ a textbook willful violation!"',
        aigpTakeaway:
          'EU AI Act conformity assessment is strictly a PRE-deployment obligation, paired later with post-market monitoring (Domain IV).',
        roleSpecificNote: {
          caio: 'Unacceptable enterprise exposure on live customers.',
          'legal-counsel': 'Direct violation of EU AI Act Art. 16 & 43.',
          'risk-lead': 'Eliminates preventive controls from the lifecycle.',
        },
      },
    ],
  },
];
