import { DomainChapter } from './domainOne';

/**
 * Floor 88 AIGP Exam Mode — Real IAPP AIGP Exam Concepts Explained in Plain, Everyday English.
 * Zero dense legalese: keeps 100% of the actual exam rules, tricky distractors, and exact
 * numbers/articles, translated into memorable real-world analogies for hands-on learners!
 */
export const DOMAIN_ONE_EXAM_CHAPTERS: DomainChapter[] = [
  {
    id: 'ch1-charter',
    stepNumber: 1,
    zoneId: 'boardroom',
    zoneName: 'Executive Governance Boardroom',
    title: 'EXAM 01 · Who Checks the Checkers? (3 Lines of Defense)',
    episodeTag: 'AIGP EXAM · CASE 1 OF 5',
    aigpTopic: 'Who Owns AI Rules vs. Who Audits Them',
    frameworkBadge: '3 Lines of Defense · NIST GOVERN · ISO 42001',
    recommendedBook: 'nist-rmf',
    colleagueQuote: {
      speaker: 'Board Member (Boardroom)',
      quote:
        '"Hey, to save money, our Internal Audit team offered to help write our AI rules AND vote to approve every new AI product launch. Smart shortcut, right?"',
    },
    beaconPos: [0, 0.4, -3.8],
    walkStandPos: { x: 0, z: 1.8, lookX: 0, lookY: 0.4, lookZ: -3.8 },
    situationBrief:
      'Think of a sports game: players play the game, coaches set the game plan, and referees call fair fouls. Your company needs to decide who builds AI (1st Line), who writes the rules & approves launches (2nd Line), and who independently grades whether everyone followed the rules (3rd Line = Internal Audit).',
    whatToLookForIn3D:
      'Walk into the Glass Boardroom: stop the spinning red rings by putting the right people in the right jobs.',
    coachHint:
      'Easy way to remember this for the AIGP exam: Internal Audit = the Referees (3rd Line). Referees can NEVER coach the team or approve plays — otherwise they’d be grading their own homework!',
    roleLens: {
      caio: 'You lead the 2nd Line (the rule-setters) — keep the referees (Internal Audit) completely separate.',
      'legal-counsel': 'If the auditors helped approve a broken AI, regulators won’t trust their audits.',
      'risk-lead': 'Clear separation of the 3 Lines is a favorite AIGP exam question.',
    },
    choices: [
      {
        id: 'ex1-audit-approve',
        label: 'A. Let Internal Audit write the AI rules AND approve every AI launch',
        summary: 'Put rule-making, launch approvals, and auditing all under one roof to move faster.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Classic Exam Trap! Referees Can’t Play on the Team',
        feedbackBody:
          'Internal Audit (the 3rd Line) is the independent referee. If they help write policies and approve launches, they lose their independence because they’d end up auditing their own decisions!',
        colleagueReaction: 'Auditor: "Wait — if I approve the launch today, I can’t honestly grade it next month!"',
        aigpTakeaway:
          'Remember the 3 Lines: 1st Line = Builders (Engineering/Business) · 2nd Line = Rule-setters (Legal, Risk, Privacy, AI Committee) · 3rd Line = Independent Referees (Internal Audit).',
        roleSpecificNote: {
          caio: 'Internal Audit must stay independent to report honestly to the Board.',
          'legal-counsel': 'Regulators expect unbiased 3rd-line audits.',
          'risk-lead': 'Never mix 2nd-line approval power with 3rd-line audit duties.',
        },
      },
      {
        id: 'ex1-three-lines',
        label: 'B. Create a cross-team AI Committee (2nd Line) to set rules & approve launches, and keep Internal Audit strictly independent (3rd Line)',
        summary: 'Builders build (1st Line), Legal/Risk/Privacy/Tech team sets rules & signs off (2nd Line), and Audit checks their work later (3rd Line).',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Nailed It! Clean 3 Lines of Defense',
        feedbackBody:
          'Every single team has a clear lane: builders build (1st Line), a mixed-skills AI Governance Committee sets rules and approves risky launches (2nd Line), and Internal Audit stays completely independent to check if everyone followed the rules (3rd Line).',
        colleagueReaction: 'Board Member: "Makes total sense — keep the referees independent!"',
        aigpTakeaway:
          'AIGP Exam Golden Rule: AI governance needs a cross-functional 2nd-Line committee with clear RACI ownership, while 3rd-Line Internal Audit stays strictly independent.',
        roleSpecificNote: {
          caio: 'Clean board-level accountability without breaking audit trust.',
          'legal-counsel': 'Gives you an independent audit trail regulators actually trust.',
          'risk-lead': 'Checks the box for both NIST GOVERN and ISO 42001.',
        },
      },
      {
        id: 'ex1-privacy-only',
        label: 'C. Put the Privacy Officer (DPO) in charge of ALL AI rules and launch approvals alone',
        summary: 'Since AI uses personal data, let the privacy team handle everything by themselves.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Close, But Too Narrow — AI Isn’t Just Privacy!',
        feedbackBody:
          'Privacy is a huge piece of AI, sure — but what about hackers, fake AI facts (hallucinations), copyright law, or physical safety? One team can’t spot every risk alone, AND privacy laws (GDPR) say a DPO shouldn’t be forced to make business launch decisions.',
        colleagueReaction: 'Privacy Officer: "I know privacy inside out, but I need Engineering, Legal, and Security at the table too!"',
        aigpTakeaway:
          'On the AIGP exam, any answer that puts ONE single department (only Privacy, or only IT) in sole charge of AI is almost always a trap. Always go cross-functional!',
        roleSpecificNote: {
          caio: 'Leaves security, copyright, and accuracy risks uncovered.',
          'legal-counsel': 'Under GDPR, the DPO advises — they shouldn’t own business launch sign-offs.',
          'risk-lead': 'Governance fails when it lives inside one silo.',
        },
      },
      {
        id: 'ex1-oecd-pledge',
        label: 'D. Sign the OECD AI Principles pledge and let each department interpret it their own way',
        summary: 'Post a company-wide fairness & transparency promise and trust managers to figure out the details.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Nice Values — Zero Teeth!',
        feedbackBody:
          'The OECD AI Principles are great big-picture values ("be fair, be transparent"), but values alone aren’t a real system. Without clear rules, named owners, and sign-off checks, every team will just do whatever is fastest.',
        colleagueReaction: 'Risk Lead: "Everyone agreed to ‘be fair,’ then shipped five totally different rules..."',
        aigpTakeaway:
          'Remember the ladder: Big Values (OECD Principles) → Playbooks (NIST RMF, ISO 42001) → Real Rules, Owners & Checkpoints.',
        roleSpecificNote: {
          caio: 'Good values still need real decision owners and guardrails.',
          'legal-counsel': 'A nice poster on the wall won’t protect you from fines.',
          'risk-lead': 'Policies need concrete checks, not vague promises.',
        },
      },
    ],
  },
  {
    id: 'ch2-shadow-ai',
    stepNumber: 2,
    zoneId: 'shadow-lounge',
    zoneName: 'West Wing AI Inventory & Lounge',
    title: 'EXAM 02 · Hidden SaaS AI & "Open-Book" RAG vs. Fine-Tuning',
    episodeTag: 'AIGP EXAM · CASE 2 OF 5',
    aigpTopic: 'What Goes in Your AI Inventory · Safe Ways to Use Company Files with AI',
    frameworkBadge: 'ISO 42001 Inventory · RAG vs. Fine-Tuning',
    recommendedBook: 'iso-42001',
    colleagueQuote: {
      speaker: 'HR Manager (West Wing Lounge)',
      quote:
        '"Wait — our HR software just added a built-in AI button we turned on, AND people are pasting resumes into a free chatbot. We only track custom AI our own engineers build. Plus, should we train our own AI directly on all employee files?"',
    },
    beaconPos: [-10.5, 0.2, 1.5],
    walkStandPos: { x: -6.2, z: 2.2, lookX: -10.5, lookY: -0.2, lookZ: 1.5 },
    situationBrief:
      'Two super common real-world AI headaches just popped up at once: (1) hidden AI features popping up inside everyday software you already pay for, and (2) figuring out the safest way to let an AI answer questions about private company files without permanently baking private data into the AI’s brain.',
    whatToLookForIn3D:
      'Look at the West Wing coffee table: shut down that purple data-leak beam and bring ALL AI tools under one clean inventory.',
    coachHint:
      'Two easy rules to remember: (1) Your AI Inventory must list EVERY AI tool — custom, bought, AND built-in software buttons! (2) RAG = letting the AI look up files like an "open-book test" (easy to delete files & lock folders). Fine-tuning = baking data permanently into the AI’s brain (super hard to erase later!).',
    roleLens: {
      caio: 'Track every AI tool (built, bought, or built-in), and use open-book lookup (RAG) so private data stays under lock and key.',
      'legal-counsel': 'If a customer asks you to delete their data (GDPR), you can delete a file from RAG in 1 second — you can’t easily "un-bake" it from a fine-tuned model!',
      'risk-lead': 'Pair automatic network detection with a safe, private company AI tool so staff don’t sneak onto public sites.',
    },
    choices: [
      {
        id: 'ex2-custom-only',
        label: 'A. Only track custom in-house models, and fine-tune one company AI directly on all raw HR resumes',
        summary: 'Ignore built-in software features and bake all HR files directly into one internal AI’s memory.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Double Trap! Hidden Software AI Counts, and Fine-Tuning Traps Private Data',
        feedbackBody:
          'First, you’re still legally responsible for built-in AI buttons inside vendor software — they MUST be in your AI list! Second, "fine-tuning" bakes private resumes directly into the AI’s brain, so the AI might accidentally repeat someone’s private info to the wrong coworker — and you can’t easily delete it later.',
        colleagueReaction: 'Engineer: "Uh oh — if someone asks us to delete their resume, we’d have to retrain the whole AI from scratch!"',
        aigpTakeaway:
          'Easy analogy: Fine-tuning = baking ingredients into a cake (can’t pull the eggs back out!). RAG = looking up notes in a locked binder (easy to control who reads what & delete pages).',
        roleSpecificNote: {
          caio: 'Misses hidden vendor AI and creates permanent privacy headaches.',
          'legal-counsel': 'Makes GDPR "Right to Delete" nearly impossible.',
          'risk-lead': 'Leaves major gaps in your ISO 42001 AI inventory.',
        },
      },
      {
        id: 'ex2-full-inventory-rag',
        label: 'B. Track ALL AI (including built-in software buttons & Shadow AI), block risky leaks, and give staff a private "open-book" RAG AI with folder permissions',
        summary: 'Log custom, bought, and built-in AI; use auto-detection to stop data leaks; and let staff query files safely using RAG that respects who can see what.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Spot On! Full Visibility + Safe "Open-Book" RAG',
        feedbackBody:
          'You nailed both halves! Your AI Inventory now tracks built-in software buttons and vendor tools (not just custom code), AND using a private zero-retention RAG setup lets the AI look up approved files on demand — respecting folder permissions and instant deletion.',
        colleagueReaction: 'HR & Security: "Now we see every AI button in the company, and private HR files stay locked to HR!"',
        aigpTakeaway:
          'AIGP Exam Takeaways: (1) AI Inventory = Custom + Bought + Built-in SaaS + Open-Source. (2) Use RAG (not fine-tuning) for private, changing company documents so permissions & deletion keep working.',
        roleSpecificNote: {
          caio: 'Safe productivity with zero hidden blind spots.',
          'legal-counsel': 'Keeps GDPR deletion rights and folder privacy intact.',
          'risk-lead': 'Meets ISO 42001 inventory & NIST GenAI safety best practices.',
        },
      },
      {
        id: 'ex2-survey-only',
        label: 'C. Email managers a spreadsheet survey once a quarter and block every AI website on the Wi-Fi',
        summary: 'Ask managers every 3 months what AI they use and ban all AI domains on office internet.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Too Slow — And Staff Will Just Use Their Phones!',
        feedbackBody:
          'Software companies add new AI buttons every week, so a 3-month spreadsheet is instantly outdated. Plus, blocking everything without giving employees a safe company tool just pushes them onto personal phones.',
        colleagueReaction: 'IT Lead: "Three software tools added AI buttons last Tuesday — nobody remembered to put them on the spreadsheet."',
        aigpTakeaway:
          'On the AIGP exam, pair ongoing automatic discovery (intake checks + network monitoring) with a safe company-approved AI tool.',
        roleSpecificNote: {
          caio: 'Creates a 3-month blind spot every quarter.',
          'legal-counsel': 'Hard to prove you knew what AI was running.',
          'risk-lead': 'Manual spreadsheets miss fast-moving Shadow AI.',
        },
      },
      {
        id: 'ex2-opt-out',
        label: 'D. Let HR keep using the free public chatbot as long as they check "Don’t train on my data" in settings',
        summary: 'Use the free account’s privacy toggle instead of paying for a private business plan.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Exam Trap! A Free Checkbox Isn’t a Real Business Contract',
        feedbackBody:
          'Free consumer settings don’t give you a legal privacy contract (DPA), audit logs, or zero storage — most free chatbots still save your prompts for 30 days for human safety reviewers to read!',
        colleagueReaction: 'Privacy Lawyer: "Their free terms still let human reviewers read pasted resumes for 30 days!"',
        aigpTakeaway:
          'Never treat a consumer opt-out switch as a substitute for a real zero-retention enterprise contract and AI inventory entry.',
        roleSpecificNote: {
          caio: 'Company data still leaves your control without legal protection.',
          'legal-counsel': 'Missing required vendor privacy agreements (GDPR Art. 28).',
          'risk-lead': 'Zero visibility or logging of what employees paste.',
        },
      },
    ],
  },
  {
    id: 'ch3-eu-classification',
    stepNumber: 3,
    zoneId: 'law-library',
    zoneName: 'Legal & Regulatory Reference Library',
    title: 'EXAM 03 · Two Sneaky EU AI Act Exceptions You Must Know',
    episodeTag: 'AIGP EXAM · CASE 3 OF 5',
    aigpTopic: 'Safety Exception to Banned AI · The "Profiling" Trap',
    frameworkBadge: 'EU AI Act Art. 5(1)(f) · Art. 6(3) · Annex III',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Company Lawyer (Legal Desk)',
      quote:
        '"Two tricky tools just landed here: (1) A truck cab camera that reads a driver’s face ONLY to spot sleepiness and hit emergency brakes, and (2) an HR helper that formats resumes AND secretly scores each person’s ‘personality fit.’ Are either of these banned or High-Risk?"',
    },
    beaconPos: [10.2, 0.2, 3.8],
    walkStandPos: { x: 6.4, z: 4.8, lookX: 10.2, lookY: -0.3, lookZ: 3.8 },
    situationBrief:
      'The AIGP exam loves testing EXCEPTIONS to the main rules! Usually, reading emotions at work is BANNED under the EU AI Act — AND tiny helper tools can sometimes skip High-Risk rules. Let’s see if either of these two tools triggers an exception!',
    whatToLookForIn3D:
      'Click the glowing blue EU AI Act book on the walnut desk — its purple "Exam Traps" box gives you the exact cheat sheet!',
    coachHint:
      'Two super easy exceptions to lock into memory: (1) Reading emotions at work is BANNED — EXCEPT for genuine medical or safety reasons (like keeping a sleepy truck driver from crashing!). (2) A tiny helper tool can NEVER skip High-Risk rules if it "profiles" people (scores/ranks individuals)!',
    roleLens: {
      caio: 'Knowing exceptions keeps you from killing legal safety tech — and from shipping illegal HR scoring.',
      'legal-counsel': 'Art. 5(1)(f) safety exception + Art. 6(3) profiling rule show up constantly on AIGP practice exams.',
      'risk-lead': 'Whenever an HR or credit tool profiles people, it ALWAYS stays High-Risk.',
    },
    choices: [
      {
        id: 'ex3-both-prohibited',
        label: 'A. Ban BOTH tools — reading faces at work is NEVER allowed, and scoring resumes is also banned',
        summary: 'Shut down both the sleepy-driver safety camera and the HR resume tool completely.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Missed the Safety Exception!',
        feedbackBody:
          'Normally, scanning employee emotions at work IS banned (EU AI Act Art. 5). HOWEVER, the law has a built-in exception for **medical or safety reasons** — spotting a drowsy truck driver to prevent a crash is ALLOWED! And hiring AI is High-Risk, not banned.',
        colleagueReaction: 'Safety Lead: "Good news — the law actually allows safety cameras that stop sleepy drivers from crashing!"',
        aigpTakeaway:
          'Remember: Workplace emotion scanning is BANNED under Art. 5(1)(f) **UNLESS** it’s strictly for medical or safety reasons.',
        roleSpecificNote: {
          caio: 'Accidentally killed a lawful life-saving safety feature.',
          'legal-counsel': 'Missed the medical/safety exception built into Art. 5(1)(f).',
          'risk-lead': 'Mixed up High-Risk HR AI with Banned AI.',
        },
      },
      {
        id: 'ex3-hr-exempt',
        label: 'B. Allow the driver safety camera, AND let the HR tool skip High-Risk rules because it’s just a helper',
        summary: 'Approve the drowsiness camera for safety, and treat the HR resume scorer as low-risk since humans still make the final hire.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Caught by the "Profiling" Override Trap!',
        feedbackBody:
          'You got the driver safety camera right! BUT here’s the huge EU AI Act trap (Art. 6(3)): small "helper" tools can sometimes skip High-Risk rules — **UNLESS they profile people**. Giving each job applicant an automated personality score IS profiling, so it MUST stay High-Risk!',
        colleagueReaction: 'Company Lawyer: "Watch out! Scoring applicants counts as profiling — that automatically locks it into High-Risk!"',
        aigpTakeaway:
          'Simple Exam Rule (Art. 6(3)): If an Annex III tool **profiles people**, it can NEVER claim a "minor helper" exemption. It is ALWAYS High-Risk.',
        roleSpecificNote: {
          caio: 'Would accidentally launch a High-Risk HR tool without required checks.',
          'legal-counsel': 'Missed the Art. 6(3) profiling rule.',
          'risk-lead': 'Skipped required hiring fairness & safety controls.',
        },
      },
      {
        id: 'ex3-exact-rule',
        label: 'C. Driver safety camera is ALLOWED (safety exception); HR resume scorer MUST stay High-Risk because it profiles people',
        summary: 'Let the crash-prevention camera proceed under safety rules, and put the personality-scoring HR tool through full High-Risk checks.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: 'Bullseye! You Beat Both EU AI Act Exceptions',
        feedbackBody:
          'Awesome job! You spotted BOTH exam twists: (1) workplace face/emotion scanning has a **medical & safety exception** (so keeping sleepy drivers awake is allowed), and (2) **profiling people ALWAYS stays High-Risk** (Art. 6(3)), even if the vendor calls it a "helper."',
        colleagueReaction: 'Company Lawyer: "10 out of 10! Safety camera gets a green light, and the HR scorer goes into High-Risk review."',
        aigpTakeaway:
          'Two rules that win points on test day: (1) Workplace emotion scan = Banned EXCEPT medical/safety. (2) Profiling people = ALWAYS High-Risk (never exempt).',
        roleSpecificNote: {
          caio: 'Kept a great safety tool alive while catching a sneaky High-Risk HR trap.',
          'legal-counsel': 'Nailed EU AI Act Art. 5(1)(f) and Art. 6(3).',
          'risk-lead': 'Properly flagged the profiling HR tool for full High-Risk controls.',
        },
      },
      {
        id: 'ex3-limited-risk',
        label: 'D. Treat BOTH as "Limited Risk" — just show a pop-up telling drivers and job applicants AI is being used',
        summary: 'Add a clear transparency notice to both tools and skip High-Risk paperwork.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'A Warning Pop-Up Never Downgrades High-Risk AI!',
        feedbackBody:
          'Telling someone "Hey, an AI is scoring your resume!" is helpful transparency (Art. 50), but a pop-up notice NEVER lets a High-Risk hiring tool skip bias testing, documentation, and human oversight.',
        colleagueReaction: 'Company Lawyer: "A pop-up banner doesn’t magically turn a High-Risk hiring system into a simple chatbot!"',
        aigpTakeaway:
          'Transparency notices (Limited Risk) are an ADD-ON — they never cancel out High-Risk or Prohibited rules.',
        roleSpecificNote: {
          caio: 'Leaves huge compliance gaps on launch day.',
          'legal-counsel': 'Confused Limited Risk notices with High-Risk obligations.',
          'risk-lead': 'Skipped bias testing and conformity checks.',
        },
      },
    ],
  },
  {
    id: 'ch4-vendor-blackbox',
    stepNumber: 4,
    zoneId: 'vendor-bay',
    zoneName: 'Third-Party Vendor Procurement Bay',
    title: 'EXAM 04 · You Rebranded an Open-Source AI — Now WHO Is on the Hook?',
    episodeTag: 'AIGP EXAM · CASE 4 OF 5',
    aigpTopic: 'When a Buyer Becomes the "Provider" · Open-Source & Giant Model Limits',
    frameworkBadge: 'EU AI Act Art. 25 · Giant GPAI (>10^25 FLOPs)',
    recommendedBook: 'aigp-bok',
    colleagueQuote: {
      speaker: 'Engineering VP (Vendor Bay)',
      quote:
        '"Sweet shortcut! We downloaded a giant free open-source AI model (trained at 2 × 10^25 FLOPs), slapped OUR company logo on it, and turned it into a High-Risk bank loan scorer! Since it started free and open-source, we’re just a regular user with almost no legal duties, right?"',
    },
    beaconPos: [10.4, 0.4, -4.6],
    walkStandPos: { x: 6.6, z: -2.2, lookX: 10.4, lookY: 0.2, lookZ: -4.6 },
    situationBrief:
      'Think of buying a stock car engine and rebuilding it into your own branded race car: if it crashes, you can’t just point at the original parts maker! Under the EU AI Act, there are clear rules for when a company using someone else’s AI suddenly becomes the **Provider** (the main builder on the legal hook) — AND when "free open-source" stops giving you a pass.',
    whatToLookForIn3D:
      'Look at the smoky Black Box in the Vendor Bay: figure out who legally owns the risk before you launch.',
    coachHint:
      'Three super easy facts for the AIGP exam: (1) Put your own logo on an AI OR repurpose it into High-Risk (like bank loans) → YOU legally become the **Provider** (Art. 25)! (2) "Open-source" NEVER gives a free pass for High-Risk AI OR giant **Systemic-Risk models (above 10^25 FLOPs)**!',
    roleLens: {
      caio: 'Putting your brand on a repurposed High-Risk AI shifts full builder responsibility straight onto your company.',
      'legal-counsel': 'Know the magic exam number: **10^25 FLOPs** = Systemic-Risk GPAI (extra safety & red-team rules, even if open-source!).',
      'risk-lead': 'You still need technical docs and copyright summaries from the original model maker so you can pass audits.',
    },
    choices: [
      {
        id: 'ex4-open-source-free',
        label: 'A. Because it started as free open-source code, BOTH your company and the original lab are exempt from the EU AI Act',
        summary: 'Use the open-source carve-out so nobody has to do High-Risk or giant-model safety paperwork.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Big Exam Trap! Open-Source Is NOT a Blank Check',
        feedbackBody:
          'Free open-source models get lighter rules ONLY for ordinary, everyday uses. The moment a model is **High-Risk** (like bank loans) OR a **giant Systemic-Risk model (above 10^25 FLOPs)**, the open-source pass disappears!',
        colleagueReaction: 'Lawyer: "Open-source never gives a free pass for High-Risk loans OR giant models over 10^25 FLOPs!"',
        aigpTakeaway:
          'Memorize this: Open-source exemptions NEVER apply to (1) Banned AI, (2) High-Risk AI, or (3) Giant Systemic-Risk models (> 10^25 FLOPs).',
        roleSpecificNote: {
          caio: 'Major surprise fine risk if you launch without checks.',
          'legal-counsel': 'Misread the EU AI Act open-source limits.',
          'risk-lead': 'Skipped required red-teaming and High-Risk safety controls.',
        },
      },
      {
        id: 'ex4-deployer-only',
        label: 'B. You are only a "Deployer" (user) — the original open-source lab keeps 100% of the heavy "Provider" duties',
        summary: 'Do light user checks and tell regulators to blame the lab that built the base model.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Nope! Putting Your Logo On It Flipped You Into the Provider',
        feedbackBody:
          'Under **EU AI Act Art. 25**, a buyer/user instantly flips into the **Provider** (taking on the heavy builder rules!) if they do ANY of these 3 things: (1) put their own name/logo on a High-Risk AI, (2) make a big change to it, or (3) turn a general AI into a High-Risk AI (like loan scoring). Your team did ALL THREE!',
        colleagueReaction: 'Engineering VP: "Whoa — putting our logo on it and turning it into a loan scorer makes US the legal Provider?!"',
        aigpTakeaway:
          'Art. 25 "Flip Triggers" (User → Provider): Your Brand/Logo · Big Modification · Turning General AI into High-Risk AI.',
        roleSpecificNote: {
          caio: 'You must budget for full Provider testing & documentation.',
          'legal-counsel': 'You now own full Art. 16 Provider accountability.',
          'risk-lead': 'Full technical docs and risk management are now on your team.',
        },
      },
      {
        id: 'ex4-provider-shift-gpai',
        label: 'C. Your company is now the High-Risk Provider (Art. 25), the giant >10^25 FLOPs base model is Systemic-Risk (no open-source pass), AND you need upstream docs from the lab',
        summary: 'Take on full Provider duties for your branded loan AI, treat the giant base model as Systemic-Risk, and get required model documentation from the upstream maker.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '100% Exam Mastery! You Caught All Three Rules',
        feedbackBody:
          'Crushed it! Rebranding and turning a general model into a High-Risk loan scorer flips **your company into the Provider** (Art. 25). Meanwhile, **above 10^25 FLOPs** automatically flags the base model as **Systemic Risk** (no open-source exemption!), and you still need upstream docs & copyright summaries from the original maker.',
        colleagueReaction: 'Engineering VP: "So glad we checked before launching — we’ll build the full Provider file and pull the model docs!"',
        aigpTakeaway:
          'Lock these 3 in: (1) Rebrand/repurpose into High-Risk = YOU are the Provider (Art. 25). (2) >10^25 FLOPs = Systemic-Risk GPAI. (3) Open-source never waives High-Risk or Systemic Risk.',
        roleSpecificNote: {
          caio: 'Stopped a massive legal surprise before launch.',
          'legal-counsel': 'Handled Art. 25, Art. 51/55, and Art. 53 cleanly.',
          'risk-lead': 'Locked down upstream model documentation and red-team proof.',
        },
      },
      {
        id: 'ex4-distributor-rule',
        label: 'D. Sign a contract saying the original lab pays any fines, so your company can skip Provider duties',
        summary: 'Use a legal indemnity clause to push statutory Provider responsibilities back onto the lab.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Contracts Can Shift Money — Never Legal Responsibility!',
        feedbackBody:
          'A contract can help you recover money from a vendor later, sure — but regulators enforce the law directly against whoever is legally the **Provider**. Private contracts can never cancel out statutory EU AI Act duties!',
        colleagueReaction: 'General Counsel: "A vendor contract might reimburse us later, but regulators will still shut OUR loan app down!"',
        aigpTakeaway:
          'AIGP Golden Rule: You can outsource code and negotiate financial refunds, but you can NEVER contract away legal accountability.',
        roleSpecificNote: {
          caio: 'Leaves your product exposed to an immediate shutdown order.',
          'legal-counsel': 'Private indemnities don’t override statutory Provider rules.',
          'risk-lead': 'Core High-Risk safety controls would still be missing.',
        },
      },
    ],
  },
  {
    id: 'ch5-conformity-gate',
    stepNumber: 5,
    zoneId: 'conformity-gate',
    zoneName: 'EU AI Act Conformity Gate Bay',
    title: 'EXAM 05 · Pre-Launch Checklist: Do We Need a FRIA, CE Mark & Outside Audit?',
    episodeTag: 'AIGP EXAM · CASE 5 OF 5',
    aigpTopic: 'Pre-Launch Conformity Check · FRIA vs. DPIA · CE Mark & EU Registry',
    frameworkBadge: 'EU AI Act Art. 27 (FRIA) · Art. 43, 48 & 49',
    recommendedBook: 'eu-ai-act',
    colleagueQuote: {
      speaker: 'Launch Manager (North Gate)',
      quote:
        '"Our bank’s new High-Risk credit-scoring AI is ready to go live in Europe! We already finished a GDPR privacy check (DPIA) last month. Before we open the launch gate, what else do we ACTUALLY have to finish — an outside audit, a rights check (FRIA), a CE mark, or EU registration?"',
    },
    beaconPos: [-4.2, 0.5, -7.2],
    walkStandPos: { x: -4.2, z: -2.4, lookX: -4.2, lookY: 0.4, lookZ: -7.2 },
    situationBrief:
      'Last checkpoint on Floor 88! Imagine getting a new airplane cleared for takeoff: you don’t inspect the wings *after* passengers are already in the air. Your private bank built its own High-Risk credit-scoring AI — pick the exact pre-launch checklist required under the EU AI Act.',
    whatToLookForIn3D:
      'Walk up to the glowing North Conformity Gate overlooking the fjord and lock the exact pre-launch checklist to unlock Floor 89!',
    coachHint:
      'Three crystal-clear facts: (1) Private **banks & insurers** using credit or health/life AI MUST run a **FRIA (Fundamental Rights check, Art. 27)** BEFORE launch — a GDPR privacy check (DPIA) helps, but isn’t enough by itself! (2) Credit & hiring AI usually do a **self-check (Annex VI)** — NOT a mandatory outside auditor! (3) **CE Mark + EU Database registration** happen BEFORE launch!',
    roleLens: {
      caio: 'Make the full pre-launch checklist a hard stop-gate before any customer is scored.',
      'legal-counsel': 'Art. 27 FRIA specifically calls out BOTH government agencies AND private banks/insurers!',
      'risk-lead': 'Know when self-check (Annex VI) applies vs. outside auditor (Annex VII, mainly for biometrics/regulated hardware).',
    },
    choices: [
      {
        id: 'ex5-dpia-enough',
        label: 'A. Our GDPR privacy check (DPIA) already covers the FRIA — launch today and add the CE mark in a few months',
        summary: 'Skip the extra rights check, go live now, and finish CE marking during post-launch monitoring.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Two Big Traps! Privacy Check ≠ Rights Check, and CE Mark Comes BEFORE Launch',
        feedbackBody:
          'First, a GDPR DPIA focuses mainly on *data privacy* — an EU AI Act **FRIA (Art. 27)** goes wider to check discrimination, affected groups, and human oversight (and you notify the authority!). Second, the CE mark is strictly a **before-launch** stamp, never an afterthought.',
        colleagueReaction: 'Launch Manager: "Good catch — a privacy check helps, but it doesn’t replace the full FRIA or pre-launch CE mark!"',
        aigpTakeaway:
          'AIGP Exam Distinction: A FRIA builds on top of a GDPR DPIA (never skipped because of one), and CE marking ALWAYS happens BEFORE launch.',
        roleSpecificNote: {
          caio: 'Launching without a CE mark breaks the main pre-market gate.',
          'legal-counsel': 'Violates EU AI Act Art. 27, 43, and 48.',
          'risk-lead': 'Skipped fundamental-rights & discrimination review.',
        },
      },
      {
        id: 'ex5-notified-body-always',
        label: 'B. Hire a mandatory outside auditor (Notified Body) for credit AI, and skip the FRIA because we are a private bank (not the government)',
        summary: 'Every High-Risk AI needs an outside auditor, while FRIAs are only for public government agencies.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Backwards on Both Halves — Classic Exam Trick!',
        feedbackBody:
          'The exam loves flipping these two: (1) Most standalone High-Risk AI (like credit scoring & hiring) uses **internal self-assessment (Annex VI)** — an outside auditor (Notified Body) is mainly for biometrics or regulated medical/safety hardware. (2) **FRIAs (Art. 27) DO apply to private banks & insurers** scoring credit or life/health insurance!',
        colleagueReaction: 'Lawyer: "Surprise — private banks ARE specifically named in Article 27 for mandatory FRIAs!"',
        aigpTakeaway:
          'Who MUST do an Art. 27 FRIA? (1) Government / public services AND (2) Private banks (credit scoring) & insurers (life/health risk pricing)!',
        roleSpecificNote: {
          caio: 'Paid for an audit you didn’t legally need while skipping a mandatory FRIA!',
          'legal-counsel': 'Mixed up Art. 27 private-bank triggers and Annex VI self-checks.',
          'risk-lead': 'Missed sending FRIA results to the regulator.',
        },
      },
      {
        id: 'ex5-exact-gate',
        label: 'C. Complete the internal self-check (Annex VI), sign the Declaration, add the CE Mark & register in the EU Database, AND finish the Art. 27 FRIA (building on our DPIA) BEFORE launch',
        summary: 'Run the full pre-launch Provider checklist AND the mandatory private-bank rights check (FRIA) before opening the release gate.',
        isOptimal: true,
        scoreDelta: 20,
        feedbackTitle: '5/5 EXAM KEYS EARNED — FLOOR 88 DOMAIN I MASTERED!',
        feedbackBody:
          'You nailed every single step! Because your private bank built AND uses this High-Risk credit AI: before launch you run the **internal self-check (Annex VI)**, sign the **Declaration**, put on the **CE Mark**, register in the **EU public database**, AND finish the **Art. 27 FRIA** (building on your GDPR DPIA) before scoring a single customer!',
        colleagueReaction: 'Launch Manager: "Every pre-launch box checked! Gate locked — and the Floor 89 Elevator just slid open!"',
        aigpTakeaway:
          'Your Pre-Launch Memory Aid for Credit/Hiring AI: Self-Check (Annex VI) → Sign Declaration → CE Mark → EU Registry → FRIA (for banks/insurers/gov) → Launch & Monitor!',
        roleSpecificNote: {
          caio: 'You conquered Floor 88 Exam Mode — Floor 89 is unlocked!',
          'legal-counsel': 'Spot-on alignment with EU AI Act pre-launch rules.',
          'risk-lead': 'End-to-end pre-launch & post-launch safety handoff sealed.',
        },
      },
      {
        id: 'ex5-voluntary-iso',
        label: 'D. Get ISO 42001 certified instead — an ISO certificate legally replaces the EU AI Act CE Mark and EU Database',
        summary: 'Use a voluntary ISO 42001 certificate as a legal substitute for EU AI Act launch requirements.',
        isOptimal: false,
        scoreDelta: 0,
        feedbackTitle: 'Great Helper — Not a Legal Replacement!',
        feedbackBody:
          'ISO 42001 is a fantastic voluntary gold-star certificate that helps you organize your AI governance, but it does NOT legally replace the EU AI Act’s required CE mark, EU database registration, or FRIA.',
        colleagueReaction: 'Auditor: "ISO 42001 looks great to customers, but EU regulators still demand your CE mark and EU registry entry!"',
        aigpTakeaway:
          'Know the line: Voluntary standards (ISO 42001, NIST RMF) help you get ready, while legal duties (EU AI Act CE mark, FRIA, EU database) are mandatory by law.',
        roleSpecificNote: {
          caio: 'Voluntary certificates can’t waive legal market rules.',
          'legal-counsel': 'Still missing mandatory Art. 48 CE mark & Art. 49 registry.',
          'risk-lead': 'Distinguish voluntary best practices from binding laws.',
        },
      },
    ],
  },
];
