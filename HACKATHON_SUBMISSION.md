# Aethermind 2026 — Round 1 Submission Package & 10-Day Build Plan

**Project:** MedNex – AI-Powered Healthcare Assistance & Clinical Triage Platform  
**Category:** 2.2 Medical and Healthcare  
**UN SDG Alignment:** **SDG 3** — **Target 3.8** (Universal Health Coverage) & **Target 3.d** (Early Warning & Health Risk Management)  
**Target Region:** Bangladesh (Khulna Division Pilot → Nationwide 64-District Scale)

---

## 1. Lean Canvas / Pitch Deck Outline (Max 7 Slides for Google Drive PDF)

Use these 7 slides to match the **Round 1 Judging Rubric (100%)**:

### Slide 1: Cover & Team Introduction
- **Title:** MedNex — *Smarter Healthcare. Better Decisions.*
- **Event:** Aethermind 2026 | Category 2.2: Medical & Healthcare
- **SDG:** UN SDG 3 (Target 3.8 & Target 3.d)
- **Team:** Team Name, Member Names, Universities, STEM member highlight

### Slide 2: Problem Statement (30% Weighting)
- **Specialist Shortage Outside Dhaka:** Over 70% of Bangladesh's population lives outside Dhaka, where top specialists are scarce and patients often consult the wrong specialty or unqualified practitioners.
- **Laboratory Literacy Gap:** Diagnostic lab slips (CBC, HbA1c, Lipid, Liver) contain raw metrics patients cannot interpret, causing delayed chronic care.
- **Fragmented Emergency & Pharmacy Supply:** Delayed emergency ambulance access, dangerous first-aid myths (e.g., toothpaste on burns), and unverified polypharmacy drug interactions.

### Slide 3: Our Solution & How Users Use MedNex
1. **Describe Symptoms / Tap Body Map:** Instant <50ms red-flag 999 emergency override or clinical specialty match.
2. **Decode Lab Reports:** Upload diagnostic PDF/image to see color-coded abnormal values + plain-English explanation + doctor checklist.
3. **Book Verified Specialists & Access 999 Supply:** Filter BMDC-registered doctors in Khulna by area/fee, reserve chamber serials, verify drug interactions, or dial 999 / 24/7 ICU ambulances.

### Slide 4: Market Research & Target Audience (25% Weighting)
- **Total Addressable Market (TAM):** 170M+ Bangladesh population; ~110M+ mobile internet users needing primary triage and family health literacy.
- **Serviceable Addressable Market (SAM):** ~50M+ smartphone-accessible urban/semi-urban households across divisional hubs outside Dhaka (starting with **Khulna Division: ~17M residents**).
- **Serviceable Obtainable Market (SOM - Year 1):** 150,000+ patients and 250+ verified specialist chambers & pharmacies across Khulna, Jessore, and Rajshahi.
- **Why Existing Solutions Fall Short:** Generic foreign symptom apps lack BMDC verification, BDT pricing, local drug brands (Square, Beximco, Incepta), and Bangladesh `999` emergency routing; existing telemedicine apps focus on Dhaka video calls without lab literacy or drug-interaction checks.

### Slide 5: Sustainable Business Model & Unit Economics (20% Weighting)
- **Patient Access (B2C):** **Free** triage, 999 SOS, first-aid & drug lookup (drives viral social adoption); **৳49/month** optional Family Health & Report Vault.
- **Chamber Serials & Clinic SaaS (B2B2C):** **৳15–25** per confirmed serial booking + **৳1,500/month** digital pre-triage & queue software for regional clinics.
- **Pharmacy & Diagnostic Network:** **5–8%** commission on verified diagnostic bookings & pharmacy order routing.
- **Institutional / NGO Tier:** **৳50,000+/year** preventive health & NCD tracking for RMG factories, universities, and NGOs.
- **Unit Economics (Pilot Target):** Blended CAC ~৳45/user (via clinic/chamber QR codes) vs. 12-month LTV ~৳340/active household (7.5x LTV:CAC).

### Slide 6: Technical Architecture, Real AI & 10-Day Build Plan (15% Weighting)
- **Round 1 (Now – Dec 5):** Deployed static React 19 + TypeScript + Tailwind v4 prototype demonstrating complete end-to-end UX.
- **Round 3 (Dec 11 – Dec 20, 10 Days):**
  - *Days 1–2:* FastAPI backend skeleton, PostgreSQL/SQLite SQLAlchemy ORM models, JWT auth & hashing.
  - *Days 3–4:* `scikit-learn` TF-IDF + Multinomial Naive Bayes clinical triage + red-flag regex engine.
  - *Days 5–6:* Real OCR / PDF biomarker pipeline + verified Khulna BMDC doctor & chamber serial booking APIs.
  - *Days 7–8:* Bangladeshi pharmaceutical database API, fuzzy package matcher & drug-drug interaction matrix.
  - *Days 9–10:* End-to-end testing, security hardening, Vercel + Render/Railway deployment, Demo Day rehearsal.

### Slide 7: UN SDG 3 Proof & Future Roadmap (10% Weighting)
- **SDG Target 3.8:** Measurable reduction in incorrect specialist visits and increased access to verified medical care outside Dhaka.
- **SDG Target 3.d:** Sub-second red-flag emergency warning and 1-tap `999` / ambulance dispatch.
- **Roadmap:** Month 1–3 Khulna Pilot → Month 4–9 Divisional Expansion (Rajshahi, Chattogram, Sylhet, Barishal) → Year 2 Bangla Voice Triage + Live Pharmacy Inventory Sync.

---

## 2. 3-Minute YouTube Video Pitch Script (Exact Rule 3.3 Time Plan)

| Timestamp | Segment | Script / Visual Plan |
|---|---|---|
| **0:00 – 0:30** | **Introduction** | *"Assalamu Alaikum. We are Team [Team Name], and we built MedNex—an AI-powered clinical triage and healthcare navigation platform for Bangladesh. Outside Dhaka, millions struggle to find the right verified specialist, understand lab reports, or get fast emergency care. MedNex fixes this before a minor issue becomes a crisis."* |
| **0:30 – 2:25** | **How It Works & Tech** | Show live screen walkthrough of the deployed prototype:<br>1. **Symptom Checker & SVG Body Map** → Demo chest pain triggering instant **999 Red-Flag Override**, then non-urgent headache mapping to Neurology.<br>2. **Verified Khulna Doctors & Serial Booking** → Filter by area/specialty, show real BMDC numbers, book a chamber serial.<br>3. **Lab Report Reader** → Load CBC Anemia sample, show abnormal Hemoglobin flagged with plain-English advice & doctor questions.<br>4. **First Aid & CPR Metronome + Medicine Interaction Checker** → Demo 110 BPM CPR rhythm & Ciprofloxacin-Antacid interaction.<br>5. **Architecture & Business Model** → Explain React 19 frontend, planned FastAPI + TF-IDF/Naive Bayes + SQLAlchemy backend (built Dec 11–20), and B2B2C Chamber SaaS + Pharmacy network revenue model. |
| **2:25 – 2:45** | **UN Goal (SDG)** | *"MedNex directly advances **UN SDG 3**: **Target 3.8** by expanding universal access to verified doctors and safe medicines outside Dhaka, and **Target 3.d** by providing early warning for life-threatening symptoms and instant 999 emergency routing."* |
| **2:45 – 3:00** | **Future Plan** | *"Starting with our Khulna Division pilot, we will onboard local chambers, diagnostic centers, and pharmacies across all 64 districts of Bangladesh, adding Bangla voice triage so every citizen has a smarter path to care. Thank you."* |

---

## 3. Round 1 Pre-Submission Checklist (Dec 5, 2026)

- [ ] **GitHub Repository Rule (Rule 3.2 & 5.3):** Public repository created **on or after Nov 25, 2026**, containing **ONLY the static Round 1 frontend mockup + docs + MIT License** (use the `round-1-static` branch to push to your new repository!).
- [ ] **Live Frontend Prototype:** Deploy `frontend/` to Vercel (`Root Directory: frontend`) or Netlify so all routes (`/`, `/login`, `/dashboard/*`) work publicly.
- [ ] **Lean Canvas / Pitch Deck PDF:** Export up to 7 slides to Google Drive (`Anyone with the link can view`).
- [ ] **YouTube Pitch Video:** Under 3:00 minutes, public or unlisted, matching the 4 timestamp blocks above.
- [ ] **Update `README.md`:** Fill in your real Team Name, Student Names, IDs, Universities, and public links before submission.
