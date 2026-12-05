# MedNex – AI-Powered Healthcare Assistance & Clinical Triage Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Event](https://img.shields.io/badge/Hackathon-Aethermind%202026%20(BUCC)-dc2626.svg)](#aethermind-2026-alignment)
[![Category](https://img.shields.io/badge/Category-2.2%20Medical%20%26%20Healthcare-0d9488.svg)](#problem-statement--solution-fit)
[![UN SDG](https://img.shields.io/badge/UN%20SDG%203-Targets%203.8%20%26%203.d-16a34a.svg)](#un-sdg-alignment--measurable-impact)

> **Tagline:** Smarter Healthcare. Better Decisions.  
> **Competition:** Aethermind 2026 — The National Innovation Challenge (BRAC University Computer Club)  
> **Competition Theme:** AI and Software for Social Good with a Sustainable Business Model  
> **Category:** 2.2 Medical and Healthcare  
> **Primary Market:** Bangladesh (Initial Pilot Region: Khulna Division → Scaling Nationwide to 64 Districts)

---

## 📌 Submission & Documentation Links

- **Live Frontend Prototype (Round 1):** `[Add Deployed Vercel / Netlify URL]`
- **Lean Canvas & Pitch Deck (PDF):** `[Add Public Google Drive Link]` *(See 7-slide draft in [`HACKATHON_SUBMISSION.md`](./HACKATHON_SUBMISSION.md))*
- **3-Minute Video Pitch (YouTube):** `[Add Public / Unlisted YouTube Link]` *(See timestamped script in [`HACKATHON_SUBMISSION.md`](./HACKATHON_SUBMISSION.md))*
- **Phase Status:** Round 1 Static Frontend Mockup & Documentation *(compliant with Aethermind Rules 3.2 & 5.3)*

---

## 🎯 Problem Statement & Solution Fit

Bangladesh faces two acute, interconnected healthcare delivery challenges outside Dhaka:

1. **Few Specialist Doctors Outside Dhaka:**  
   With ~170 million residents and specialist doctors heavily concentrated in Dhaka, citizens in regional cities and rural upazilas struggle to interpret symptoms, end up at the wrong department or unqualified practitioners, and cannot decipher complex diagnostic laboratory reports.
2. **Disconnected Pharmacies, Labs & Emergency Supply:**  
   Patients have no unified way to verify Bangladeshi medicine safety and drug-drug interactions, check transparent consultation fees, or reach 24/7 ICU ambulances and hospital emergency rooms quickly during life-threatening crises.

### How MedNex Solves This
MedNex bridges clinical triage, verified specialist discovery, diagnostic report literacy, medicine safety, and 999 emergency routing into one mobile-first platform—**piloted with real BMDC-verified data from Khulna Division** and architected to scale nationwide across Bangladesh.

### Core Medical Safety Guarantees
- **Triage, Not Autonomous Diagnosis:** MedNex recommends clinical specialties and explains lab numbers in plain English without issuing unauthorized diagnoses or changing prescriptions.
- **Zero-Hallucination Registry:** Every doctor includes verified BMDC registration numbers, real Khulna hospitals (KMCH, Gazi Medical College, Fortis Escorts, Shaheed Sheikh Abu Naser), and active 24/7 ambulance contacts.
- **<50ms Emergency Interception:** Life-threatening patterns (suspected cardiac arrest, stroke, airway compromise, severe hemorrhage) suppress routine flows and trigger immediate **National 999** emergency dispatch guidance.

---

## 🌍 UN SDG Alignment & Measurable Impact

MedNex directly supports **UN Sustainable Development Goal 3: Good Health and Well-being**, targeting:

| SDG Target | Alignment & How MedNex Contributes | Measurable Impact Indicators |
|---|---|---|
| **SDG Target 3.8** *(Universal Health Coverage)* | Connects patients outside Dhaka to BMDC-verified specialists, transparent consultation fees (BDT ৳), plain-language diagnostic lab decoding, and safe essential medicine verification. | • % of users outside Dhaka routed to the correct clinical specialty on first visit<br>• Reduction in unnecessary/duplicate diagnostic & chamber visits |
| **SDG Target 3.d** *(Early Warning & Health Risk Management)* | Instant red-flag symptom interception, 1-tap `999` emergency dialing, verified 24/7 ICU ambulance directories, and clinical first-aid + CPR metronome guidance for bystanders. | • Time-to-triage (<500ms) and time-to-emergency dispatch (<2 taps to `999`)<br>• Bystander readiness via 100–120 BPM CPR pacing |
| **SDG Target 3.4** *(Non-Communicable Disease Prevention)* | Early flagging of pre-diabetes (`HbA1c`, `FBS`), dyslipidemia (`LDL/HDL`), anemia (`Hemoglobin`), liver anomalies (`SGPT`), and longitudinal BMI/BMR wellness tracking. | • Number of abnormal chronic biomarkers flagged early for physician follow-up<br>• Longitudinal BMI tracking retention |

---

## 💼 Sustainable Business Model & Scalability

MedNex combines **social impact for citizens** with **B2B2C healthcare SaaS and network unit economics**:

| Revenue Stream | Target Customer | Pricing / Economics | Social Impact Safeguard |
|---|---|---|---|
| **1. Freemium Citizen Access (B2C)** | Patients & Families | **৳0** Core Triage, 999 SOS, First Aid, Basic Drug Check; Optional **৳49/month** Family Chronic & Lab Vault | Life-saving triage & emergency tools remain **100% free forever** |
| **2. Chamber Serial & Clinic SaaS (B2B)** | Private Chambers & Regional Clinics | **৳15–25** per confirmed serial booking + **৳1,500/month** clinic queue & pre-triage dashboard | Zero hidden patient surcharges; reduces chamber overcrowding |
| **3. Pharmacy & Diagnostic Network** | Verified Pharmacies & Diagnostic Labs | **5–8%** verified lab package & medicine order referral commission | Combats counterfeit drugs and disconnected emergency supply |
| **4. Institutional / NGO Wellness** | RMG Factories, Universities, NGOs | **৳50,000+/year** bulk employee/student screening & NCD analytics | Scales preventive care across underserved workforces |

---

## 🚀 The 7 Core Product Modules

| # | Module | Key Capabilities |
|---|---|---|
| **1** | **AI Symptom Checker & Body Map** | Free-text symptom input, interactive SVG anatomical body map (front/back), duration & pain sliders, red-flag 999 emergency interception, and specialty recommendation. |
| **2** | **Verified Specialist & Chamber Finder** | Filter Khulna specialists by specialty, area (Sadar, Sonadanga, Boyra, Khalishpur, etc.), BMDC registration, fees (BDT ৳), map view, and instant chamber serial booking. |
| **3** | **First Aid Assistant & CPR Metronome** | Step-by-step protocols (burns, choking, bleeding, sprains, snakebites), DOs/DON'Ts against harmful myths, procedure timers, voice readout, and Web Audio 110 BPM CPR metronome. |
| **4** | **Medical Report Reader (OCR & Biomarkers)** | Upload lab reports (PDF, JPG, PNG, TXT) or run presets (CBC Anemia, Lipid Profile, Pre-Diabetes, LFT); evaluates reference ranges and generates doctor discussion checklists. |
| **5** | **Emergency 999 & 24/7 Ambulance Finder** | Prominent 1-tap `tel:999` dialer, verified ICU/BLS/Oxygen ambulance fleet directory with response times, SMS location copy generator, and 24/7 hospital ERs. |
| **6** | **Healthy Weight, BMI & BMR Tracker** | Metric/Imperial BMI calculator (`BMI = kg / m²`), WHO categorization, BMR/TDEE energy guidance, and Recharts longitudinal weight history visualization. |
| **7** | **Medicine Info & Drug Interaction Checker** | Verified Bangladesh pharmaceutical directory (Square, Beximco, Incepta, etc.), package image scan simulation, side effects, and reciprocal drug-drug contraindication checker. |

---

## 🏗️ Tech Stack & 10-Day Round 3 Build Architecture

> **Compliance Notice (Aethermind Rules 3.2 & 5.3):**  
> During **Round 1 (Nov 25 – Dec 5, 2026)**, the hackathon submission uses the **static frontend-only prototype** (`round-1-static` branch / `frontend/`) with client-side deterministic rules and verified Khulna JSON datasets. All functional backend, database, and ML model services are scheduled for implementation and incremental daily commits during the **10-Day Build Phase (Dec 11 – Dec 20, 2026)**.

### Frontend Prototype (Round 1 Active)
- **Framework:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + Lucide React Icons
- **Visualization & Audio:** Recharts (BMI trend charts), Interactive SVG Body Map, HTML5 Web Audio API (CPR metronome), Web Speech Synthesis API
- **Routing & State:** React Router v7, Context API (`AuthContext`, `HealthContext`) with `localStorage` persistence & 1-click Demo Patient access

### Planned Full-Stack & Domain AI Architecture (Round 3: Dec 11–20)
- **Backend API:** Python + FastAPI + Pydantic v2 + Uvicorn ASGI
- **Database:** PostgreSQL / SQLite via SQLAlchemy 2.0 ORM (`users`, `doctors`, `hospitals`, `ambulances`, `appointments`, `medicines`, `drug_interactions`, `bmi_logs`, `health_activities`)
- **Domain-Specific AI / ML Pipeline (Not a Basic LLM Wrapper):**
  - **Clinical Triage Classifier:** `TfidfVectorizer` + `MultinomialNB` (`scikit-learn`) + deterministic clinical red-flag regex safety layer (`<50ms` emergency interception)
  - **Lab Biomarker OCR & Interval Parser:** Multi-panel regex & biological reference range evaluation across CBC, Diabetes, Lipid, Liver, Kidney, Thyroid, and Electrolytes
  - **Pharmaceutical Fuzzy Matcher:** Sequence similarity matching (`difflib`) for drug packaging + reciprocal contraindication matrix

---

## 👥 Team Information (Aethermind 2026)

| Role | Name | University & Department | Student ID | GitHub Handle | STEM? |
|---|---|---|---|---|---|
| **Team Leader & Full-Stack Lead** | `[Your Full Name]` | `[University Name – CSE/CS]` | `[Student ID]` | `[@github-handle]` | Yes |
| **Member 2 (Frontend / UI-UX)** | `[Member 2 Name]` | `[University Name – Dept]` | `[Student ID]` | `[@github-handle]` | Yes |
| **Member 3 (Backend / Data)** | `[Member 3 Name]` | `[University Name – Dept]` | `[Student ID]` | `[@github-handle]` | Yes |
| **Member 4 (AI / Research & Pitch)** | `[Member 4 Name]` | `[University Name – Dept]` | `[Student ID]` | `[@github-handle]` | Yes |

*(2–4 undergraduate members, with at least 1 STEM student and 1 Team Leader per Aethermind Rule 1.2.)*

---

## 🤖 AI Tools, External APIs & Open-Source Disclosure (Rule 7.2)

In full compliance with **Aethermind 2026 Section 7.2 (Rules for Using AI and Outside Tools)**:

1. **No Basic AI Wrapper Design:** MedNex does **not** send raw user prompts to an external chatbot API. Our triage, biomarker interval evaluator, and drug interaction analyzer run domain-specific clinical rule tables, verified Khulna BMDC registries, and structured medical parsers.
2. **AI Coding & Documentation Assistants Used:**
   - **Google Antigravity / AI Pair Programming Tools:** Used to accelerate React/TypeScript UI component scaffolding, responsive layout fixes, data formatting, and hackathon documentation drafting.
3. **Open-Source Libraries & Browser APIs:**
   - `react`, `react-dom`, `react-router-dom`, `tailwindcss`, `lucide-react`, `recharts`, `vite`, `typescript`, `oxlint`
   - Browser-native **Web Audio API** (CPR metronome tone generation), **Web Speech API** (first-aid step audio readout), and **Canvas/Blob** export
   - **Google Fonts:** `Inter` and `Plus Jakarta Sans`
   - **External URI Schemes:** `tel:999` / chamber phone links and `https://www.google.com/maps/search/?api=1&query=...` for hospital/chamber directions
4. **Visual Assets:** All UI icons (`lucide-react`) and the anatomical body map (`VisualBodyMap.tsx`) are vector SVGs. No unlabelled AI-generated images or videos are used in the application.

---

## 🏃 Running the Round 1 Frontend Locally

```bash
# 1. Navigate to the frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev
```

Open `http://localhost:5173` in your browser. Click **Log In → 1-Click Demo Patient Access** to test all 7 modules immediately.

---

## 📁 Repository Structure

```text
├── frontend/                        # Static Round 1 React + TypeScript Prototype
│   ├── public/                      # Static assets & SPA redirect rules
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/              # Navbar (responsive), Footer, EmergencyBanner, MedicalDisclaimer
│   │   │   ├── dashboard/           # Header (mobile MedNex branding), Sidebar, MobileNav drawer
│   │   │   └── symptom/             # Interactive SVG VisualBodyMap
│   │   ├── context/                 # AuthContext & HealthContext (LocalStorage state)
│   │   ├── data/                    # Verified Khulna doctors/hospitals, first aid, sample reports, BD drugs
│   │   ├── layouts/                 # PublicLayout & DashboardLayout
│   │   ├── pages/                   # LandingPage (with SDG 3 & Business Model), LoginPage, SignupPage, 10 Dashboard pages
│   │   ├── services/                # Round 1 offline-first client API adapter
│   │   ├── types/                   # Strict TypeScript domain interfaces
│   │   └── utils/                   # Client-side lab report parser & translation helpers
│   ├── package.json
│   └── vite.config.ts
├── HACKATHON_SUBMISSION.md          # Aethermind 2026 Lean Canvas, 3-Min Pitch Script & 10-Day Build Plan
├── DOCUMENTATION.md                 # Full System Architecture & Technical Reference
├── LICENSE                          # MIT Open-Source License
├── vercel.json                      # Vercel SPA routing configuration
└── README.md
```

---

## 📄 License

This project is open-source and licensed under the **MIT License** — see [`LICENSE`](./LICENSE) for details.

## 🛡️ Medical Disclaimer

MedNex is an educational healthcare navigation and clinical triage assistance platform. It does not replace a licensed physician's examination, diagnosis, or prescription. In any life-threatening emergency, call **999** immediately or go to the nearest hospital emergency department.
