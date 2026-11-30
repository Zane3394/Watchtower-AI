import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Crosshair, Sparkles, UserCheck, X } from 'lucide-react';
import { ROLES, UserRoleId } from '../../data/domainOne';
import { audioEngine } from '../../engine/audioEngine';
import { PlayableFloor, useWatchtowerStore } from '../../store/useWatchtowerStore';

interface BriefingSlide {
  tag: string;
  title: string;
  body: string;
  tip: string;
}

/**
 * Generates Zane's mandatory first-step briefing for every floor:
 * - Floor 88 (Domain I): Full Introductory Phase + Role-Specific Domain I Governance Briefing
 * - Floors 89, 90, 91 (Domains II, III, IV): Concise, role-tailored crisis & mission briefings
 *   explaining exactly what is happening on that floor through the player's chosen lens!
 */
function buildFloorBriefing(domain: PlayableFloor, roleId: UserRoleId): BriefingSlide[] {
  const role = ROLES[roleId];

  if (domain === 1) {
    const roleMission: Record<UserRoleId, string> = {
      caio: 'As Chief AI Officer, executives are shipping shadow AI tools without shared ownership. You need to charter a cross-functional AI Governance Committee, stop shadow AI leaks, classify EU risk tiers, demand vendor transparency, and lock our pre-release Conformity Gate.',
      'legal-counsel':
        'As AI Legal Counsel, every department is creating unvetted EU AI Act & GDPR exposure. You need to lock down legal sign-off authority, enforce Art. 5/6(3) risk classifications, audit Art. 25 provider flips and Art. 27 FRIAs, and block non-compliant launches at the Conformity Gate.',
      'risk-lead':
        'As AI Risk & Ethics Lead, engineering velocity has outpaced our risk controls. You need to establish NIST AI RMF GOVERN accountability, bring Shadow AI into an ISO 42001 inventory, test vendor failure modes, and wire hard pre-deployment risk gates.',
    };

    return [
      {
        tag: 'FLOOR 88 · INTRODUCTORY BRIEFING (MEET ZANE)',
        title: `Hey there — I'm Zane! Welcome aboard as our ${role.shortTitle}.`,
        body: `Welcome to Watchtower AI — our 4-floor Nordic Fjord Governance Observatory! ${roleMission[roleId]} Talking to me is always Step 0 on every floor so you know exactly what crisis your role is stepping into before unlocking Case 1.`,
        tip: `Your Floor 88 Focus (${role.title}): ${role.responsibilities[0]}.`,
      },
      {
        tag: 'STRICT 4-FLOOR PROGRESSION (FLOORS 88 → 91)',
        title: 'Master each floor in order to unlock the next domain upstairs!',
        body: `Every floor represents an official IAPP AIGP domain: Floor 88 (Domain I Governance), Floor 89 (Domain II Data & Privacy), Floor 90 (Domain III Safe AI Development), and Floor 91 (Domain IV Starlight Observatory). You must solve all 5 cases in sequence on a floor before the connected glass stairs and panoramic elevator unlock the next floor up! Use WASD to walk and click the floor to look smoothly around as you move (press Esc anytime to free your cursor).`,
        tip: 'Press E near any active zone or gold-embossed Law Book on the desk for instant plain-English refreshers.',
      },
      {
        tag: 'OFFICE FRIENDS & READY FOR CASE 1',
        title: 'Say hi to Miles — and watch the Nordic Fjord windows!',
        body: `That sleek black cat with the white chest patch strolling around is Miles — my cat! Walk up and press E to pet him anytime. Look out the panoramic windows to spot the barn owl gliding over the fjord, waterfalls, lighthouse, and waterfront village. Ready to unlock Floor 88 Case 1 in the Boardroom?`,
        tip: 'Complete this briefing to unlock Case 1/5 in the Boardroom — clear all 5/5 to unlock Floor 89!',
      },
    ];
  }

  if (domain === 2) {
    const roleBrief: Record<UserRoleId, { title: string; body: string; tip: string }> = {
      caio: {
        title: 'Data Science is feeding raw chats, medical scans & scraped web data into training!',
        body: `Welcome up to Floor 89 — our Domain II Data & Privacy Studio! As Chief AI Officer, you're facing five urgent data governance breakdowns: repurposing customer chats without lawful basis, un-scrubbed HIPAA DICOM scans, ignoring web TDM opt-outs, streaming EU data overseas without transfer safeguards, and training on an 85%-skewed dataset while 120 erasure requests sit untouched.`,
        tip: 'CAIO Mandate: Align GDPR, HIPAA, and EU AI Act Art. 10 into clean enterprise data pipelines before Floor 90!',
      },
      'legal-counsel': {
        title: 'Urgent GDPR, HIPAA & EU Copyright violations are brewing in the Data Vault!',
        body: `Glad you made it up to Floor 89, Counsel! Data teams are treating old customer chats as free training fuel (violating GDPR Art. 5 Purpose Limitation), missing HIPAA 18-ID Safe Harbor tags in DICOM headers, ignoring EU TDM copyright opt-outs, bypassing SCCs + Transfer Impact Assessments, and risking GDPR Art. 22 rubber-stamping.`,
        tip: 'Legal Mandate: Enforce GDPR Art. 5/6/9/17/22, HIPAA Safe Harbor, and EU AI Act Art. 10(5) across all 5 stations!',
      },
      'risk-lead': {
        title: 'Toxic training data & privacy leaks are threatening our downstream models!',
        body: `Welcome to the Floor 89 Data Lab, Risk Lead! Right now raw PII is flowing straight into training clusters without Privacy-Enhancing Technologies (Differential Privacy), synthetic data loops are risking model collapse, and an 85%-skewed training set is about to poison Floor 90's foundry unless you lock the Art. 10 Data Quality Gate.`,
        tip: 'Risk Mandate: Stop privacy leaks and biased datasets at the source before training ever begins!',
      },
    };
    const rb = roleBrief[roleId];
    return [
      {
        tag: `FLOOR 89 · DOMAIN II BRIEFING (${role.shortTitle.toUpperCase()})`,
        title: rb.title,
        body: rb.body,
        tip: rb.tip,
      },
      {
        tag: 'FLOOR 89 MISSION ORDER',
        title: 'Clear all 5 Data & Privacy stations to unlock Floor 90 (AI Foundry)!',
        body: `Start right in the central Data Vault Rotunda (Case 1), then move sequentially through the PII/HIPAA Scrubber Columns (Case 2), Lineage Prism (Case 3), Cross-Border Globe (Case 4), and Art. 10 Data Quality Gate (Case 5). Once all 5/5 Floor 89 keys are lit, the connected stairs and lift unlock Floor 90!`,
        tip: 'Click "Accept Floor 89 Briefing" below to unlock Case 1 in the Data Vault Rotunda.',
      },
    ];
  }

  if (domain === 3) {
    const roleBrief: Record<UserRoleId, { title: string; body: string; tip: string }> = {
      caio: {
        title: 'Engineering wants to rush a giant 10^25 FLOPs AI & biased loan model into production!',
        body: `Welcome up to Floor 90 — our Domain III AI Safety & Testing Foundry! As Chief AI Officer, you must balance launch speed with trustworthy engineering: demand Annex IV technical blueprints & systemic-risk evaluations, catch hidden ZIP-code proxy bias failing the 80% rule, harden our refund agent against PDF prompt injection, fix 5-second clinician automation bias, and enforce Shadow Mode + Kill Switch rollouts.`,
        tip: 'CAIO Mandate: Prove our AI systems are fair, secure, explainable, and safely staged before release!',
      },
      'legal-counsel': {
        title: 'Missing Annex IV docs, 4/5ths disparate impact & Art. 14/50 gaps on Floor 90!',
        body: `Welcome to Floor 90, Counsel! Engineering claims a 2-paragraph blog post covers EU AI Act Annex IV and that deleting race/gender columns prevents fair-lending liability (ignoring proxy bias!). You'll also need to enforce EU AI Act Art. 14 human oversight, Art. 50 deepfake/chatbot transparency, and Art. 72/73 post-market & serious incident readiness.`,
        tip: 'Legal Mandate: Enforce Annex IV, Art. 51–55 Systemic Risk, Art. 14/50 Transparency, and Fair Lending rules!',
      },
      'risk-lead': {
        title: 'Red-teamers just hijacked our refund LLM & live concept drift threatens launch!',
        body: `Welcome to the Floor 90 Safety Foundry, Risk Lead! Our red team hid invisible text inside a PDF and tricked the support LLM into wiring $9,500, our loan classifier has a 65% subgroup parity ratio, nurses are blindly approving 98% of alerts under a 5-second timer, and MLOps wants a Friday-night 100% cutover with zero rollback.`,
        tip: 'Risk Mandate: Apply NIST AI 600-1 red-teaming, subgroup fairness auditing, SHAP/LIME XAI, and Shadow/Canary rollouts!',
      },
    };
    const rb = roleBrief[roleId];
    return [
      {
        tag: `FLOOR 90 · DOMAIN III BRIEFING (${role.shortTitle.toUpperCase()})`,
        title: rb.title,
        body: rb.body,
        tip: rb.tip,
      },
      {
        tag: 'FLOOR 90 MISSION ORDER',
        title: 'Clear all 5 Foundry stations to unlock the Floor 91 Starlight Dome!',
        body: `Begin at the central Model Foundry Deck (Case 1), then progress through the Fairness Prism Lab (Case 2), Red-Team Security Chamber (Case 3), Explainability & XAI Desk (Case 4), and Pre-Deployment Safety Gate (Case 5). Solving all 5/5 unlocks the summit stairs and lift up to Floor 91!`,
        tip: 'Click "Accept Floor 90 Briefing" below to unlock Case 1 at the Model Foundry Deck.',
      },
    ];
  }

  // Floor 91 — Domain IV Starlight Observatory Penthouse
  const roleBrief: Record<UserRoleId, { title: string; body: string; tip: string }> = {
    caio: {
      title: 'Welcome to the Starlight Summit — time to govern AI across its full live lifecycle!',
      body: `You made it to Floor 91 — our open-glass Starlight Observatory Penthouse (Domain IV)! As Chief AI Officer, you're facing live operational governance tests: ops wants to turn off drift monitoring, a dual grid-outage & data leak just hit, engineers want to self-audit with 7-day logs, HR quietly repurposed a spell-checker into a hiring screener, and IT wants to unplug a legacy AI without proper sunsetting.`,
      tip: 'CAIO Mandate: Master Post-Market Ops, Crisis Leadership, Independent Audits, Change Control & Responsible Decommissioning!',
    },
    'legal-counsel': {
      title: 'Dual statutory incident clocks, Art. 25 purpose shifts & 10-year archive tensions!',
      body: `Welcome to the Starlight Summit, Counsel! On Floor 91 you must navigate the toughest legal intersections in the AIGP exam: Art. 72 vs. Art. 26 Provider/Deployer monitoring splits, simultaneous EU AI Act Art. 73 (2/10/15-day) & GDPR (72-hr) clocks, Art. 19 6-month logs & Art. 43 Notified Bodies, Art. 25 substantial modification liability, and reconciling GDPR deletion with Art. 18's 10-year archive.`,
      tip: 'Legal Mandate: Nail every operational statutory clock and archive boundary to complete all 4 Domains!',
    },
    'risk-lead': {
      title: 'Keep production AI safe from silent drift, crisis blind spots & zombie models!',
      body: `Welcome to Floor 91 under the stars, Risk Lead! Governance doesn't stop at deployment: you must defend live observability KPIs, run our dual-clock incident playbook, enforce 3rd-line audit independence & CAPA closure, gate unplanned model modifications, and execute a clean end-of-life decommissioning plan with zero orphaned "zombie AI."`,
      tip: 'Risk Mandate: Close the full ISO 42001 Plan-Do-Check-Act lifecycle and earn Master 4-Domain Certification!',
    },
  };
  const rb = roleBrief[roleId];
  return [
    {
      tag: `FLOOR 91 · DOMAIN IV SUMMIT BRIEFING (${role.shortTitle.toUpperCase()})`,
      title: rb.title,
      body: rb.body,
      tip: rb.tip,
    },
    {
      tag: 'FINAL SUMMIT UNDER THE STARS',
      title: 'Conquer all 5 Domain IV stations to achieve 4-Domain Watchtower AI Mastery!',
      body: `Tip: Look straight up through the open-glass cathedral ceiling (especially in Night Mode!) to see twinkling constellations, shooting stars, and the Aurora Borealis! Start at the central Post-Market Telemetry Orrery (Case 1) and finish at the Decommissioning Summit Gate (Case 5) to export your complete Master 4-Domain Audit Dossier.`,
      tip: 'Click "Accept Floor 91 Briefing" below to unlock Case 1 at the Post-Market Telemetry Orrery!',
    },
  ];
}

export function ZaneIntroDialogue() {
  const [page, setPage] = useState(0);
  const hasStarted = useWatchtowerStore((s) => s.hasStarted);
  const zaneIntroOpen = useWatchtowerStore((s) => s.zaneIntroOpen);
  const zaneBriefed = useWatchtowerStore((s) => s.zaneBriefed);
  const activeDomain = useWatchtowerStore((s) => s.activeDomain);
  const setZaneIntroOpen = useWatchtowerStore((s) => s.setZaneIntroOpen);
  const completeZaneBriefing = useWatchtowerStore((s) => s.completeZaneBriefing);
  const userRole = useWatchtowerStore((s) => s.userRole);
  const atmosphere = useWatchtowerStore((s) => s.atmosphere);

  useEffect(() => {
    if (zaneIntroOpen) setPage(0);
  }, [zaneIntroOpen, activeDomain]);

  if (!hasStarted || !zaneIntroOpen) return null;

  const isStudio = atmosphere === 'studio';
  const glass = isStudio ? 'glass-studio text-slate-800' : 'glass-ops text-slate-100';

  const slides = buildFloorBriefing(activeDomain, userRole);
  const current = slides[Math.min(page, slides.length - 1)];
  const isLast = page >= slides.length - 1;
  const floorNum = 87 + activeDomain;

  const accentGrad =
    activeDomain === 4
      ? 'from-indigo-600 to-violet-600'
      : activeDomain === 3
      ? 'from-amber-600 to-orange-600'
      : activeDomain === 2
      ? 'from-teal-600 to-emerald-600'
      : 'from-blue-600 to-cyan-500';

  const finishBriefing = () => {
    completeZaneBriefing();
    window.dispatchEvent(new Event('watchtower-lock-fps'));
  };

  return (
    <div
      data-hud="true"
      className="pointer-events-none fixed bottom-6 left-1/2 z-40 w-full max-w-2xl -translate-x-1/2 px-4"
    >
      <div className={`pointer-events-auto rounded-3xl border border-blue-500/35 p-5 shadow-2xl ${glass}`}>
        {/* Speaker Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${accentGrad} text-white shadow-md`}
            >
              <UserCheck className="h-5.5 w-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-sky-400">
                  {current.tag}
                </span>
                <span className="font-mono text-[10px] opacity-55">
                  {page + 1} / {slides.length}
                </span>
              </div>
              <h2 className="mt-0.5 text-base font-extrabold tracking-tight">{current.title}</h2>
            </div>
          </div>

          <button
            onClick={() => setZaneIntroOpen(false)}
            className="rounded-xl p-1 opacity-55 hover:opacity-100 transition"
            title={zaneBriefed ? 'Close dialogue' : 'Close temporarily (talk to Zane to unlock Case 1)'}
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Spoken Dialogue */}
        <p className="mt-3 text-xs sm:text-[13px] leading-relaxed">{current.body}</p>

        {/* Subtle highlight note */}
        <div className="mt-3 flex items-center gap-2 rounded-xl border border-blue-500/20 bg-blue-500/8 px-3 py-2 text-[11px] font-semibold">
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-500" />
          <span>{current.tip}</span>
        </div>

        {/* Dialogue Navigation */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  audioEngine.playSelect();
                  setPage(idx);
                }}
                className={`h-2 rounded-full transition-all ${
                  idx === page ? 'w-6 bg-blue-600' : 'w-2 bg-current opacity-25 hover:opacity-50'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            {page > 0 && (
              <button
                onClick={() => {
                  audioEngine.playSelect();
                  setPage((p) => Math.max(0, p - 1));
                }}
                className="flex items-center gap-1 rounded-xl bg-current/10 px-3 py-2 text-xs font-bold hover:bg-current/15 transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
            )}

            {!isLast ? (
              <button
                onClick={() => {
                  audioEngine.playSelect();
                  setPage((p) => Math.min(slides.length - 1, p + 1));
                }}
                className="flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-700 transition"
              >
                <span>Next</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                onClick={finishBriefing}
                className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${accentGrad} px-4 py-2 text-xs font-extrabold text-white shadow-md hover:brightness-110 transition`}
              >
                <Crosshair className="h-3.5 w-3.5" />
                <span>
                  {zaneBriefed
                    ? `Resume Floor ${floorNum}`
                    : `Accept Floor ${floorNum} Briefing & Unlock Case 1`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
