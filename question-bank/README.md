# NCLEX Academy question bank

## Current development inventory

| Batch | Focus | Items | Current status |
|---|---|---:|---|
| NCLEXA-FE-001 | Fluid, electrolyte and acid–base foundations | 20 | Source checked; clinical review pending |
| NCLEXA-FU-002 | Infection prevention, safety, oxygenation, skin integrity and pain | 20 | Source checked; clinical review pending |
| NCLEXA-PH-003 | Pharmacology and medication safety | 20 | Source checked; clinical review pending |
| NCLEXA-MS-004 | Respiratory assessment and clinical judgement | 20 | Source checked; clinical review pending |
| NCLEXA-MS-005 | Cardiovascular and cerebrovascular care | 20 | Source checked; clinical review pending |
| NCLEXA-EN-006 | Diabetes and hyperglycaemic emergencies | 20 | Source checked; clinical review pending |
| NCLEXA-OB-007 | Obstetric emergencies and maternal warning signs | 20 | Source checked; clinical review pending |
| NCLEXA-NB-008 | Newborn transition, assessment and preventive care | 20 | Source checked; clinical review pending |
| NCLEXA-PA-009 | Paediatric acute illness, hydration, respiratory care and development | 20 | Source checked; clinical review pending |
| NCLEXA-PE-010 | Paediatric time-critical emergencies: sepsis, anaphylaxis, seizures and acute asthma | 20 | Source checked; clinical review pending |
| **Total authored** | | **200** | **0 clinically approved** |

The 200-item count is an inventory of original draft questions. It is not a claim that these questions have completed qualified human clinical review or are ready for publication.

## Content safeguards

- Items are original and are not copied from commercial question banks or recalled live NCLEX examinations.
- Each item has a stable ID, topic/objective tags, an answer key, rationale and source references.
- Calculation answers are independently recomputed and show the calculation check.
- High-risk and medication-related items remain subject to qualified human clinical review.
- All items are currently marked **clinical review pending**. AI-assisted source checking is not a substitute for clinical sign-off.
- Future batches must be checked for conceptual duplication, not merely identical wording.
- Do not describe these practice scores as a validated NCLEX pass probability.

## Format coverage

Current batches include single-best-answer, multiple-response, numeric fill-in, cloze/drop-down, matching, ordered-response, matrix/grid and linked case-study items. This includes NCLEX-style formats and supplementary learning activities; not every format is an official NCLEX item type.

## Application

The question bank is available in the app's **Question bank** tab. Learners can choose a 10-, 20- or full-bank practice set, submit responses, read rationales and open the linked references. Practice results are stored locally in the current browser only.

## File structure

- `index.json` — manifest loaded by the app.
- `batch-001-fluid-electrolytes.json` — first content batch.
- `batch-002-fundamentals-safety-infection.json` — second content batch.
- `batch-003-medication-safety.json` — third content batch.
- `batch-004-respiratory-care.json` — fourth content batch.
- `batch-005-cardiovascular-cerebrovascular.json` — fifth content batch.
- `batch-006-endocrine-diabetes.json` — sixth content batch.
- `batch-007-maternal-obstetric-emergencies.json` — seventh content batch.
- `batch-008-newborn-transition-screening.json` — eighth content batch.
- `batch-009-paediatric-acute-care-development.json` — ninth content batch.
- `batch-010-paediatric-time-critical-emergencies.json` — tenth content batch.
- `../question-bank.js` — app-side rendering and scoring engine.

## Development target and next steps

The minimum development target is **4,000 original questions**, with scope to grow beyond that. This is a target, not the current bank size.

1. Continue writing balanced batches across all 2026 NCSBN RN Test Plan categories.
2. Qualified human clinical review and a correction log.
3. Automated schema, answer-key and near-duplicate checks.
4. Browser testing for every item format and accessibility.
5. Build baseline, course-level and four-weekly assessments only when enough distinct reviewed items exist for meaningful alternate forms.
