# Regulatory Compliance, Ethics & Legal Framework Reference — Watchtower AI

This document summarizes every regulatory statute, international standard, AI ethics principle, and privacy-by-design safeguard modeled inside **Watchtower AI**, alongside the platform's own ethical and legal boundaries.

---

## 1. Comprehensive Legal & Regulatory Crosswalk

| Framework / Law | Scope & Jurisdiction | Specific Clauses & Rules Modeled in Watchtower AI | Observatory Floor(s) |
| :--- | :--- | :--- | :--- |
| **EU AI Act** *(Reg. (EU) 2024/1689)* | Binding horizontal AI law (EU & extraterritorial market access) | **Art. 5** Prohibited practices & workplace emotion safety/medical exception; **Art. 6(3)** profiling override; **Art. 9** risk management; **Art. 10 & 10(5)** data governance & bias carve-out; **Art. 11 & Annex IV** technical docs; **Art. 12/19/26(6)** 6-month minimum log retention; **Art. 13** deployer transparency; **Art. 14** human oversight & anti-automation bias; **Art. 15** robustness & cybersecurity; **Art. 18** 10-year technical doc archiving; **Art. 25** value-chain Provider flip; **Art. 26** Deployer operational monitoring & suspension; **Art. 27** FRIA; **Art. 43 & 43(4)** Annex VI/VII Conformity & pre-determined bounded change plans; **Art. 50** chatbot/deepfake disclosure & machine-readable watermarking; **Art. 51–55** GPAI & `10^25` FLOPs Systemic Risk (incl. open-source carve-out limits); **Art. 72** Post-Market Monitoring; **Art. 73** Serious Incident reporting clocks (`2` / `10` / `15` days + initial incomplete report); **Art. 99–101** penalty tiers (`€35M/7%`, `€15M/3%`, `€7.5M/1%`). | Floors 88, 89, 90, 91 |
| **EU GDPR** *(Reg. (EU) 2016/679)* | Binding personal data protection law (EEA & extraterritorial) | **Art. 5** Purpose Limitation, Data Minimization, Storage Limitation; **Art. 6(1) & 6(4)** lawful basis & compatibility testing; **Art. 9** special-category data (Legitimate Interest excluded); **Art. 17** Right to Erasure prior to model training vs. post-training difficulty; **Art. 22** solely automated decision-making & anti-rubber-stamping; **Art. 33** 72-hour personal data breach notification; **Chapter V** EU–US Data Privacy Framework (DPF), Standard Contractual Clauses (SCCs) + Transfer Impact Assessments (TIAs). | Floors 88, 89, 91 |
| **HIPAA** *(45 CFR §164.514)* | U.S. clinical & protected health information (PHI) | Safe Harbor de-identification (**18 identifiers**, including hidden **DICOM** imaging metadata headers) vs. Expert Determination statistical certification. | Floor 89 |
| **NYC Local Law 144** *(Admin. Code §20-871)* | New York City Automated Employment Decision Tools (AEDTs) | Annual **independent** third-party bias audits (impact ratios by sex & race/ethnicity), public posting of audit summary, and 10-business-day advance candidate notice. | Floors 88, 90 |
| **Colorado AI Act & FTC Act §5** | U.S. state high-risk AI & federal consumer protection | Duty of reasonable care & impact assessments against algorithmic discrimination (Colorado); deceptive AI marketing claims & **algorithmic disgorgement** (FTC enforcement on unlawfully sourced training data). | Floors 88, 89, 90 |
| **NIST AI RMF 1.0 & AI 600-1** | Voluntary U.S./global AI risk engineering framework | Continuous **GOVERN** culture & roles, **MAP** context & lineage, **MEASURE** fairness/drift/red-teaming, **MANAGE** incident triage & kill switches; **AI 600-1** Generative AI risk profile (hallucinations, indirect prompt injection, data leakage, CBRN/security red-teaming). | Floors 88, 90, 91 |
| **ISO/IEC 42001 & ISO/IEC 23894** | International AI Management System (AIMS) & risk guidance | Certifiable **ISO/IEC 42001** Plan-Do-Check-Act (PDCA) AIMS, living AI System Inventory (Clause 6 & Annex A.4), Clause 7.5 documentation, Clause 9 monitoring & independent internal audits, Clause 10 CAPA continual improvement — explicitly distinguished from non-certifiable **ISO/IEC 23894** risk guidelines. | Floors 88, 90, 91 |
| **OECD AI Principles** | International ethical AI policy foundation | Inclusive growth, human-centered values & fairness, transparency & explainability, robustness/security/safety, and clear human accountability (non-binding principles informing binding legislation). | Floors 88, 90, 91 |
| **OWASP Top 10 for LLMs & Adversarial ML** | Generative & predictive AI security taxonomy | **Indirect Prompt Injection** defense via least-privilege tool isolation & human confirmation; distinction among **Data Poisoning** (training), **Prompt Injection** (instruction hijack), **Adversarial Evasion** (inference), and **Model Inversion / Membership Inference** (privacy extraction mitigated via Differential Privacy & confidence suppression). | Floor 90 |

---

## 2. Core AI Ethics & Trustworthy Governance Pillars

Every playable scenario in Watchtower AI reinforces six foundational ethical AI principles:

1. **Human Agency & Meaningful Oversight:** Humans must retain comprehension, time, authority, and an actionable stop/override mechanism — rejecting rushed "click approve" automation bias.
2. **Fairness & Non-Discrimination:** Deleting protected attributes ("fairness through unawareness") fails due to proxy variables (e.g., ZIP code). Responsible teams run disaggregated subgroup audits, test the 4/5ths (80%) benchmark, acknowledge mathematical fairness trade-offs (Impossibility Theorem), and document harm-aligned choices.
3. **Privacy-by-Design & Data Stewardship:** Personal data belongs to people, not training scrapers. Enforce lawful basis, purpose limitation, PETs (Differential Privacy), RAG over irreversible fine-tuning for sensitive access-controlled documents, and pre-training erasure hygiene.
4. **Transparency & Honest Disclosure:** Users deserve clear notice when interacting with AI or viewing synthetic media (EU AI Act Art. 50 & C2PA provenance), and operators deserve intelligible local explanations (**SHAP/LIME/Counterfactuals**) rather than opaque raw weights.
5. **Accountability & Audit Independence:** Maintain clear Three Lines of Defense separation — builders (1st Line) never grade their own homework; Risk/Legal/Governance (2nd Line) sets guardrails; Internal/External Audit (3rd Line) provides independent assurance and verified CAPA closure.
6. **Full-Lifecycle Responsibility (Idea to Sunset):** Governance continues after deployment through Shadow/Canary staging, continuous Data & Concept Drift monitoring, rapid honest incident reporting, strict Change Control, and clean responsible decommissioning (purging unneeded PII/zombie weights while archiving PII-free statutory dossiers).

---

## 3. Privacy-by-Design Architecture of Watchtower AI Itself

Watchtower AI practices the exact privacy principles it teaches:
- **Zero Data Collection:** No user accounts, no cookies, no `localStorage`, no analytics beacons, no third-party telemetry SDKs, and no backend database.
- **Zero External Network Calls (GDPR Font-CDN Safe):** All styling uses native system typography with **zero external CDN requests** (no Google Fonts IP transfer), and all textures, shaders, and audio are generated procedurally in-browser.
- **100% Local Execution:** All 3D rendering, audio synthesis, simulation state, and Markdown Audit Dossier generation execute strictly inside the user's local browser session.
- **Pre-Release Self-Audit:** See **[WATCHTOWER_AI_SELF_AUDIT_REPORT.md](./WATCHTOWER_AI_SELF_AUDIT_REPORT.md)** for the complete compliance, privacy, security, and 197-package OSS license audit.

---

## 4. Educational, Trademark & Legal Disclaimer

Watchtower AI is an independent educational simulation and portfolio project created to demonstrate applied AI governance engineering and assist learners studying the **IAPP AIGP Body of Knowledge**. *IAPP®* and *AIGP®* are registered trademarks of the International Association of Privacy Professionals; Watchtower AI is not affiliated with, sponsored by, or endorsed by IAPP. While all statutory citations, penalty tiers, and technical standards are rigorously verified for educational accuracy, **this software does not constitute legal advice, formal regulatory compliance certification, or an official IAPP publication**. Always consult qualified legal counsel and accredited conformity assessment bodies when making binding compliance decisions for production AI systems.
