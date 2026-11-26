# Remote Healthcare Monitoring POC — Market, Competition & Targeting

**Audience:** Sales team preparing for client conversations.
**Prepared:** 20 Nov 2026, from web research plus the POC's feature list in [remote_healthcare_poc_context.md](remote_healthcare_poc_context.md).

> **How to read this document.** Each claim is marked with how much to trust it:
> **[Solid]** came from a primary or authoritative source. **[Directional]** came from analyst or trade sources that disagree or that we could not check. **[Unverified]** is a lead to confirm before you say it to a client.
> Several figures below come from vendor blogs and market-research press releases. Check the number before it goes on a slide.

---

## 1. The 60-second version

- **Demand is real and growing.** Analysts put remote patient monitoring (RPM) at roughly $12–28B in 2025, growing about 12–22% a year. Cardiac monitoring is a proven paying segment. For example, iRhythm (a cardiac patch company) reported $747M revenue in 2025, up 26%.
- **The space is crowded.** Medtech giants (Philips, GE, Masimo), US RPM platforms (Biofourmis/CopilotIQ, Current Health), cardiac-patch specialists (iRhythm, Vivalink) and Indian players (Dozee, Cardiotrack) all compete. Consolidation is under way.
- **The industry's biggest unsolved problem is alert fatigue.** Clinicians drown in false alarms and extra workload. That is where our POC is strongest.
- **Our differentiation is smarter, explainable, hardware-agnostic alerting.** The POC offers per-patient baselines, heart-rate + motion fusion, plain-English AI explanations, and one pipeline for simulated and real devices. It is **not** a regulated clinical product yet. Position it as a platform and pilot, not a cleared medical device.
- **Best first targets:** hospital cardiology departments and post-discharge cardiac programs, tele-cardiology and diagnostic providers, and wearable/device makers who need an analytics layer. Insurers are a second wave.

---

## 2. Market demand

### 2.1 Market size

Published estimates differ because each publisher defines "RPM" differently (devices only, devices plus software and services, or AI-enabled only).

| Source | Scope / base | Forecast | Trust |
|---|---|---|---|
| MarketsandMarkets | $24.4B (2023) | $56.9B by 2030, 12.7% CAGR | Directional |
| 360iResearch | $28.1B (2025) | $50.7B by 2030, 12.5% CAGR | Directional |
| Knowledge Sourcing Intelligence | $12.1B (2025) | $32.1B by 2030, 21.6% CAGR | Directional |
| MarketsandMarkets, AI in RPM only | — | $8.4B by 2030 | Directional |

**What to say:** "Analysts estimate a global market of about $12–28B today, with most forecasts roughly doubling by 2030." Do not quote one number as fact. The 12–13% CAGR cluster is the most consistent, and the larger figures (for example, $175B in one blog) should be ignored.

**India.** The numbers are far smaller and less consistent. IMARC puts India's remote health monitoring market at about **$255M in 2025, reaching roughly $1.4B by 2034** (about 20.5% CAGR) **[Directional]**. Market Research Future gives a figure more than 100x larger, so treat India sizing as a rough order of magnitude only.

### 2.2 Why demand exists

1. **Chronic cardiac burden.** Cardiovascular disease accounts for roughly a quarter of deaths in India (about 25–27% depending on source; Global Burden of Disease data cites about 28.6 lakh deaths a year) **[Directional]**. Rural cardiovascular deaths have been rising faster than urban ones, and rural and semi-urban India has weak access to cardiologists, cath labs and diagnostics **[Directional]**.
2. **Readmission pressure.** In the US, Medicare penalises hospitals with high 30-day heart-failure readmission rates, so hospitals pay for tools that keep discharged patients stable **[Solid, as a policy fact]**. Reported results include a 50% cut in 30-day heart-failure readmissions at UMass Memorial (vendor blog citing AJMC) and a 38% relative reduction in 90-day readmissions in a 522-patient wearable-biosensor trial **[Unverified: both are from secondary summaries; find the primary papers before using them]**.
3. **Proven reimbursement in the US.** Medicare pays for remote physiologic monitoring through specific billing codes (CPT 99454 for devices, 99457 for management time, plus new 2026 codes for shorter monitoring periods). Quoted payment is about $43–47 per patient per month for the device code, but sources conflict on the rules and the amount, and enforcement is rising **[Directional]**. **We did not find an equivalent per-patient reimbursement scheme in India.** Indian buyers must therefore be sold on cost savings, capacity and outcomes, not on billing codes.
4. **Staff shortage.** Hospitals need monitoring that does not require more nurses watching screens. Dozee's Indian public-hospital deployments reportedly saved significant nursing time (Sattva impact assessment) **[Directional]**.
5. **Ageing population and home-based care.** The long-term shift from hospital to home is the common thread across all analyst reports.

### 2.3 The honest caution on demand

- Interest is not the same as adoption. Even for implanted cardiac devices, remote monitoring has been adopted **more slowly than expected**, and clinics worry about extra workload and alert burden (2025 JMIR Cardio and Australian studies) **[Solid, small studies]**.
- In a 2025 US electrophysiologist survey (50 respondents), a recurring buying criterion was: *if it doesn't help the bottom line or integrate with the EHR, it isn't valuable* **[Directional, small sample]**. We have **no EHR integration yet**, so expect that question.

---

## 3. Competitive landscape

> The competitor descriptions below come from broad web searches that returned only high-level profiles. No head-to-head feature comparison was available. **Confirm each competitor's current product and pricing on their own websites before a client meeting.**

### 3.1 Competitor groups

| Group | Examples | What they are known for | Our relative position |
|---|---|---|---|
| **Medtech incumbents** | Philips, GE HealthCare, Masimo | Hospital-grade monitors, trusted brands, regulatory clearances, large sales channels. Masimo is best known for pulse oximetry. GE partnered with Biofourmis for at-home monitoring (2024). | They win on trust, clearances and distribution. We cannot match that. We win on flexibility, speed, cost and open integration. |
| **US RPM / virtual-care platforms** | Biofourmis (merged with CopilotIQ, Oct 2024), Current Health (Best Buy Health) | Care-delivery platforms with analytics. Biofourmis markets FDA-cleared "Biovitals" deterioration analytics. | Strong in the US reimbursement model, which is not our likely market. Useful as a feature benchmark. |
| **Cardiac-monitoring specialists** | iRhythm (Zio patch), Vivalink and other patch makers | Clinical-grade ECG patches and diagnostic services with proven revenue. | They own the ECG-diagnostic niche. We do not do ECG waveforms yet, so do not compete head-on there. |
| **Indian RPM / cardiac players** | **Dozee** (contactless under-mattress monitor, Bengaluru), **Cardiotrack** (Holter, patch, tele-ECG, "Padma Vitals" step-down monitor) | Dozee reports roughly 15,000–17,000 hospital beds across about 200–300 hospitals and holds a CE mark and reportedly FDA 510(k) clearance. Cardiotrack offers tele-ECG and wearable ICU-style monitoring. | The closest local rivals. Dozee is hospital-bed-first (in-hospital); home and rural patient monitoring is less crowded. |
| **Consumer wearables** | Apple Watch, Samsung, Fitbit, Withings, Ultrahuman | Mass adoption, good heart-rate and atrial-fibrillation detection. The Fitbit Heart Study reported 98.2% positive predictive value for AF notifications. | Great sensors, weak clinical workflow: data sits in consumer apps, not in a clinician's view, and general-wellness products are not clinically validated medical devices. They are potential **data sources** for us, not only competitors. |

**Market signal:** consolidation is happening (Biofourmis/CopilotIQ merger, Biofourmis Connect sold to ActiGraph, both in late 2024). Platforms without scale are being absorbed. This favours being a **partner or component** rather than going alone.

### 3.2 Where competitors are strong and we are not (be ready to concede these)

- **Regulatory clearance** (CE, FDA, CDSCO): they have it, we do not.
- **Clinical evidence and published outcomes:** none for us yet.
- **Hardware at scale:** we have two ESP32 prototypes, not a manufactured, certified device.
- **ECG waveform analysis:** not built.
- **EHR/HIS integration:** not built.
- **Installed base and references:** none yet.

---

## 4. Differentiation

### 4.1 The problem we are best placed to attack: alert fatigue

- Hospital monitoring studies report that **72–99% of alarms need no intervention** **[Solid, inpatient reviews]**.
- For RPM specifically, figures of 49% and 80–90% false positives circulate, but they come from vendor blogs citing studies we could not verify **[Unverified]**.
- Clinic staff already report increased alert burden as a barrier to remote monitoring.

**Sales line:** "The reason remote monitoring programs stall is not a lack of data. It is too many alarms. Our approach is built to send fewer, better ones."

### 4.2 What the POC does that maps to that problem

| POC capability | Why a client should care | Honest caveat |
|---|---|---|
| **Per-patient personalised baselines** (learned, population default, or clinician-set) | A naturally low or high heart rate doesn't trigger false alarms for that patient. The clinician stays in control. | Learned baselines currently run on simulated data. Population norms for SpO₂ and HRV are placeholders pending clinical review. |
| **Sensor fusion** (heart rate + motion) | Separates "heart rate high because exercising" from "heart rate high while at rest." | Rule-based, not clinically validated. |
| **Sustained-window rules, not single-reading triggers** | A momentary blip does not become an alarm. | Thresholds are demo-tuned, not clinically signed off. |
| **Risk score (0–100) and level on every alert** | Triage: clinicians see how serious, not only that something fired. | Score is heuristic, not a validated clinical score. |
| **Plain-English AI explanation and on-demand clinical briefing** | Saves clinician time; makes alerts understandable to non-specialists. | LLM output must be reviewed by a clinician. Raises data-privacy questions if a cloud model is used (see 4.4). |
| **Data-quality handling** (finger-off reports "no reading", not zero) | Avoids false bradycardia alarms, a real-world device problem. | Demonstrated on one prototype device. |
| **One pipeline for simulated and real devices** (open MQTT contract) | Hardware-agnostic: a client's existing or preferred devices can plug in. Simulator also lets us demo any clinical story on demand. | Only one real device is registered at a time today. |
| **Config-driven personas and scenarios** | New patient types and demos without code. | Applies to the simulator, not clinical logic. |
| **Browser-based, no install** | Easy pilot setup. | — |

### 4.3 Suggested positioning statement

> *"A hardware-agnostic monitoring layer that learns what is normal for each patient, combines signals to cut false alarms, and explains every alert in plain language — so a small clinical team can safely watch many patients."*

We cannot claim to be the only product doing any one of these. Rivals such as Biofourmis already market AI deterioration analytics. The defensible angle is the **combination**, plus **openness, speed of customisation and cost**, aimed at a segment the incumbents serve poorly. Prove it with a pilot, not a slide.

### 4.4 Questions the sales team should expect, and honest answers

| Question | Suggested answer |
|---|---|
| "Is this FDA/CDSCO approved?" | "No. This is a proof of concept. A product would need regulatory classification. India's CDSCO issued software-as-medical-device guidance (draft October 2025, reported as finalised in 2026), and the intended-use claims determine the class." Verify the CDSCO status before saying it. |
| "Has it been clinically validated?" | "Not yet. The next step is a supervised pilot with a clinical partner." |
| "Does it work with our hospital system / EHR?" | "Not today. Integration is a planned phase." |
| "Is the ECG real?" | "No. Heart rate, SpO₂, HRV, temperature and motion today. Full ECG waveforms are a possible later phase." |
| "Is the data real?" | "Demos use scripted simulations plus a real wrist prototype. Be explicit about which is which." |
| "Where does patient data go, and what about the AI?" | "A production deployment needs a data-residency and consent design. The LLM provider is configurable, and a self-hosted or in-region option should be offered for regulated clients." Confirm with engineering before promising. |
| "Why not just use Apple Watch?" | "Consumer watches are good sensors. They do not give a clinician a triaged, explainable, patient-specific alert queue. We can ingest that kind of data too." |

---

## 5. Who to target

Ranked by fit with what the POC does today. This ranking is **our judgement from the research, not research output**. Adjust it to the markets the company actually sells into.

### Priority 1: Hospital cardiology departments and post-discharge cardiac programs
- **Why:** The pain is clear (readmissions, thin staffing). The POC's personas already match: post-surgery recovery, elderly hypertensive, cardiac risk.
- **Buyer:** Head of cardiology or cardiac surgery, CMO, hospital innovation or digital-health lead.
- **Pilot offer:** 20–50 discharged cardiac patients for 8–12 weeks. Measure alert volume per patient, clinician time, and escalations.
- **Watch for:** Dozee and Cardiotrack in-hospital incumbents. EHR integration questions.

### Priority 2: Tele-cardiology, diagnostic chains and cardiac clinics
- **Why:** They already run remote cardiac services (tele-ECG, Holter) and want an always-on layer on top. Lower regulatory friction than a hospital rollout.
- **Buyer:** Business head or medical director.
- **Watch for:** Cardiotrack-style incumbents. They will ask about ECG, which we lack.

### Priority 3: Wearable and medical-device makers (partner channel)
- **Why:** The pipeline is hardware-agnostic. Device makers with good sensors but no clinical analytics, alerting or dashboard layer need exactly what the POC provides. Selling through them multiplies reach and avoids us competing on hardware or regulation alone.
- **Buyer:** Product or CTO of a device company.
- **Watch for:** Consolidation. Larger platforms may prefer to build in-house.

### Priority 4: Insurers, TPAs and corporate wellness (second wave)
- **Why:** Indian insurers are moving towards outpatient, preventive and chronic-care cover, which makes chronic cardiac monitoring a plausible add-on **[Directional]**. We found **no existing remote cardiac monitoring program at the insurers we searched**, so this is an open opportunity but also an unproven one.
- **Needs first:** Outcome evidence from Priority 1 pilots. Insurers buy on proven cost reduction.

### Priority 5: Government and public-health programs, rural health networks
- **Why:** Rural cardiac access gaps are well documented, and the persona set includes a rural patient.
- **Reality:** Long procurement cycles, price pressure, and a need for local-language and low-bandwidth operation. Treat as a later play.

### Lower priority: US-style RPM service providers
The US market is the most mature (clear reimbursement) but also the most crowded, with FDA requirements and established platforms. Not a good first target for a POC-stage product.

### Worker-safety side of the simulator
The same engine also supports a factory worker-safety scenario, but this document covers the healthcare POC only. We did not research the industrial safety market.

---

## 6. Suggested next steps before sales conversations

1. **Choose the home market** (India-first, US, or both). It changes the competitor set, regulation and buyer.
2. **Verify the numbers you plan to quote.** Open the primary sources for the readmission and false-alarm statistics.
3. **Confirm regulatory status** of the CDSCO software guidance with a regulatory advisor.
4. **Settle the data-privacy story** for the LLM features (in-region or self-hosted option).
5. **Line up one clinical partner** for a pilot. A single reference outweighs any market statistic.
6. **Decide the roadmap order** for the questions you will be asked most: EHR integration, ECG waveform, multi-device support, clinical validation of thresholds.

---

## 7. Gaps in this research

- No head-to-head feature or pricing comparison of competitors was found.
- Cardiologist density in India, the Ayushman Bharat Digital Mission and eSanjeevani were not covered in the results.
- Dozee's CDSCO status, and whether Best Buy still owns Current Health, were not confirmed.
- FDA software-as-medical-device and clinical-decision-support rules were not researched.
- Samsung, Withings and Noise returned little usable information.
- The industrial worker-safety market was not researched.

---

## Sources

**Market size and demand**
- [MarketsandMarkets RPM press release](https://www.prnewswire.co.uk/news-releases/remote-patient-monitoring-market-to-hit-usd-56-94-billion-by-2030-with-12-7-cagr--marketsandmarkets-302375683.html)
- [MarketsandMarkets, AI in RPM](https://www.globenewswire.com/news-release/2025/08/20/3136335/0/en/AI-in-Remote-Patient-Monitoring-RPM-Market-to-Reach-USD-8-438-5-Million-by-2030-MarketsandMarkets.html)
- [Knowledge Sourcing Intelligence RPM forecast](https://www.marketresearch.com/Knowledge-Sourcing-Intelligence-LLP-v4221/Remote-Patient-Monitoring-Forecasts-42726432)
- [Technavio RPM analysis](https://www.technavio.com/report/remote-patient-monitoring-market-industry-analysis)
- [IMARC, India remote health monitoring](https://www.imarcgroup.com/report/en/india-remote-health-monitoring-market)
- [iRhythm FY2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1388658/000138865826000011/irtc-20251231.htm)

**Reimbursement and outcomes**
- [Foley, RPM changes](https://www.foley.com/wp-content/uploads/2025/06/RPM-Changes-Are-on.pdf)
- [Mindbowser, cardiac RPM and heart-failure readmission penalties](https://www.mindbowser.com/cardiac-remote-patient-monitoring/)
- [MGMA, RPM program for high-risk CHF patients](https://www.mgma.com/articles/development-and-implementation-of-a-remote-patient-monitoring-program-for-high-risk-chf-patients)

**Competitors**
- [BCG, monitoring patient health from hospital to home](https://bcg.com/publications/2022/monitoring-patient-health-hospital-to-home)
- [Fierce Healthcare, CopilotIQ and Biofourmis merger](https://www.fiercehealthcare.com/health-tech/hlth24-copilotiq-biofourmis-merge-carve-out-bigger-slice-home-care-solutions-market)
- [HC Innovation Group, CopilotIQ and Biofourmis merger](https://www.hcinnovationgroup.com/population-health-management/remote-patient-monitoring-rpm/news/55239595/remote-health-monitoring-companies-copilotiq-biofourmis-merge)
- [GE HealthCare and Biofourmis collaboration](https://www.gehealthcare.com/en/about/newsroom/press-releases/ge-healthcare-and-biofourmis-collaborate-to-extend-patient-monitoring-outside-the-hospital-with-virtual-care-at-home-solutions)
- [Becker's, Best Buy to acquire Current Health](https://beckershospitalreview.com/disruptors/best-buy-to-acquire-remote-care-monitoring-platform-5-details.html)
- [Future Market Insights, hospital-at-home wearable biosensor key players](https://www.futuremarketinsights.com/reports/hospital-at-home-wearable-biosensor-market/companies)
- [Entrepreneur India, Dozee expansion](https://india.entrepreneur.com/growth-strategies/healthtech-startup-dozee-eyes-expansion-in-the-us-india/481454)
- [Sattva, Dozee impact assessment](https://www.sattva.co.in/wp-content/uploads/2022/07/Sattva_Dozee_Impact-Assessment-Report_July-2022.pdf)
- [Entrackr, Dozee debt raise](https://entrackr.com/exclusive/exclusive-healthtech-startup-dozee-to-raise-10-mn-in-debt-9656670)
- [Cleveland Clinic Journal of Medicine, consumer wearable cardiac monitors](https://www.ccjm.org/content/91/1/23/tab-article-info)
- [ElectronicSpecifier, consumer wearable limitations](https://electronicspecifier.com/industries/medical/beyond-step-count-five-ways-consumer-wearables-fall-short/)

**Alert fatigue and adoption barriers**
- [AMSN, reducing non-actionable alarms](https://amsn.org/Publications/AMSN-Blog/reducing-non-actionable-alarms-to-improve-patient-care-and-staff-well-being)
- [Cleveland Clinic, centralised telemetry and alarm fatigue](https://consultqd.clevelandclinic.org/centralized-cardiac-telemetry-monitoring-slashes-alarm-fatigue-saves-lives)
- [Mindbowser, RPM alert fatigue](https://www.mindbowser.com/rpm-alert-fatigue/)
- [JMIR Cardio 2025, stakeholder perspectives on remote monitoring](https://cardio.jmir.org/2025/1/e66464)
- [JMIR Cardio 2025, digital heart-disease technology barriers](https://cardio.jmir.org/2025/1/e66215/PDF)
- [ESC, CIED clinic survey](https://esc365.escardio.org/journal/79803)

**India health context and regulation**
- [Outlook Business, NCDs and heart disease in India](https://www.outlookbusiness.com/news/ncds-account-for-63-of-deaths-in-india-heart-disease-diabetes-impact-workforce-report)
- [Nivarana, heart disease deaths and access in India](https://nivarana.org/reality-check/heart-disease-annually-kills-286-lakh-indians-yet-treatment-access-remains-erratic)
- [Business Standard, India's share of global heart-attack deaths](https://www.business-standard.com/health/india-20-percent-global-heart-attack-deaths-report-126021900584_1.html)
- [India Briefing, CDSCO medical device software guidance](https://india-briefing.com/news/cdsco-draft-guidance-medical-software-40691.html)
- [Emergo by UL, CDSCO finalises software guidance](https://www.emergobyul.com/news/india-cdsco-finalizes-guidance-medical-device-software)
- [Freyr, SaMD regulation in India](https://www.freyrsolutions.com/blog/regulation-of-software-as-medical-device-samd-in-india)
- [Insurance Business, Indian health cover shifts to prevention](https://www.insurancebusinessmag.com/asia/news/life-insurance/indian-health-cover-shifts-to-personalised-preventionfocused-plan-designs-571374.aspx)
