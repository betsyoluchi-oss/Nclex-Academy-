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
| NCLEXA-CASE-011 | Three six-item clinical-judgment unfolding cases: fluid/perfusion, infection prevention and mealtime insulin safety | 18 | Draft; human clinical and educational review pending |
| NCLEXA-RN-012 | Renal and urinary nursing: CKD, AKI risk, dialysis access, PD and urinary care | 20 | Draft; source verification and human review pending |
| NCLEXA-MS-013 | Medication mathematics: conversions, dose calculations and safe notation | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-014 | Tissue level of organization | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-015 | Integumentary system | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-016 | Skeletal and muscular systems | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-017 | Nervous system and special senses | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-018 | Endocrine system | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-019 | Cardiovascular system | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-020 | Respiratory system | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-021 | Digestive system | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-022 | Renal and urinary system | 20 | Draft; source verification and human review pending |
| NCLEXA-AP-023 | Reproductive system | 20 | Draft; source verification and human review pending |
| **Total authored** | | **458** | **0 clinically approved** |

The 458-item count is an inventory of original draft questions. It is not a claim that these questions have completed qualified human clinical review or are ready for publication.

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
- `batch-011-clinical-judgment-cases.json` — three six-item unfolding clinical-judgment cases (18 draft items).
- `batch-012-renal-urinary-nursing.json` — 20 original renal and urinary nursing draft questions.
- `batch-013-medication-mathematics.json` — 20 original medication mathematics draft questions.
- `batch-014-tissues-histology.json` — 20 original tissue and histology draft questions.
- `batch-015-integumentary-system.json` — 20 original integumentary-system draft questions.
- `batch-016-skeletal-muscular-system.json` — 20 original skeletal and muscular system draft questions.
- `batch-017-nervous-system-special-senses.json` — 20 original nervous system and special senses draft questions.
- `batch-018-endocrine-system.json` — 20 original endocrine system draft questions.
- `batch-019-cardiovascular-system.json` — 20 original cardiovascular system draft questions.
- `batch-020-respiratory-system.json` — 20 original respiratory system draft questions.
- `batch-021-digestive-system.json` — 20 original digestive system draft questions.
- `batch-022-renal-urinary-system.json` — 20 original renal and urinary system draft questions.
- `batch-023-reproductive-system.json` — 20 original reproductive system draft questions.
- `../question-bank.js` — app-side rendering and scoring engine.

## Development target and next steps

The minimum development target is **4,000 original questions**, with scope to grow beyond that. This is a target, not the current bank size.

1. Continue writing balanced batches across all 2026 NCSBN RN Test Plan categories.
2. Qualified human clinical review and a correction log.
3. Automated schema, answer-key and near-duplicate checks.
4. Browser testing for every item format and accessibility.
5. Build baseline, course-level and four-weekly assessments only when enough distinct reviewed items exist for meaningful alternate forms.


## Jurisdiction and clinical-source framework

- **US / NCLEX is the primary examination frame.** The current NCSBN RN Test Plan governs exam categories and clinical-judgment alignment. US clinical guidance is used for US entry-level nursing decisions where applicable.
- **Nigeria is a separately labelled practice context.** Use Nigerian Ministry of Health policies, NMCN professional requirements and locally adopted protocols where verified. A Nigerian policy reference must not be presented as a US NCLEX rule.
- **International guidance is labelled as such.** WHO/IMCI material may support globally relevant child-health content and Nigerian context where adopted, but is not automatically a Nigerian facility protocol or a US standard.
- **No UK guidance is to be used as the primary clinical standard for this project.** The source registries for batches 001–003 have now been checked: no UK-specific primary references were found. Batches 004–010 were previously revised to remove UK-specific primary references. This is a source-registry check, not proof that every clinical statement is correct; item-level clinical review remains outstanding across all batches.
- **Source limitations are explicit.** Where no current Nigerian condition-specific guideline can be confirmed, the item must say so and must not imply that a general policy establishes a detailed treatment threshold.

### Paediatric batch revisions

Batches 004–010 have been revised to remove UK-specific sources as primary references. Batch 004 uses Open RN/Merck respiratory assessment material, AARC adult oxygen guidance and AHA 2025 adult BLS. Batch 005 uses 2025 ACC/AHA acute coronary syndrome guidance, the 2026 AHA/ASA stroke guideline, AHA adult life-support guidance, ACC/AHA/HFSA heart-failure guidance and US National Library of Medicine anticoagulant safety information. Batch 006 uses the ADA 2026 Standards of Care, including hypoglycaemia, hospital diabetes care and foot care. Batch 007 uses ACOG/CDC guidance and Nigeria's 2024 national postpartum haemorrhage guideline. Batch 008 uses US AHA/AAP/CDC/HRSA sources alongside Nigeria's 2021 basic and comprehensive newborn-care guidelines; it explicitly distinguishes US newborn screening and cord-care recommendations from Nigerian guidance. Batch 009 uses US AAP/CDC sources alongside WHO/IMCI and Nigeria's Child Survival Action Plan. Batch 010 uses the 2026 paediatric Surviving Sepsis Campaign, 2025 AHA/AAP PALS guidance, AAAAI/ACAAI anaphylaxis practice parameter, American Epilepsy Society guidance, Merck Manual acute asthma assessment, CDC meningococcal information and Nigerian policy/professional context. All seven batches remain drafts pending qualified clinical review.


### Audit log — 6 December 2026

- Batches 001–003: checked item counts, unique IDs, source links, rationale presence and source-registry references. No missing source references or UK-specific primary sources were found. Spot-checked representative fluid/electrolyte, fundamentals, infection-prevention and medication-safety items against cited sources.
- Batch 003: clarified the insulin case so the exhibit explicitly identifies rapid-acting mealtime insulin; added Nigeria-specific NMCN Code context to the patient-refusal item while keeping the US NCLEX principle separately identified.
- Question engine: corrected numeric scoring to respect either `tolerance` or `accepted_tolerance`, matching the field variants present in the authored items; service-worker cache advanced to v17.
- Batch 007: removed two repeated maternal concepts; added a magnesium-sulfate toxicity scenario and an eclampsia emergency-action item, and linked the pre-eclampsia warning items to ACOG guidance.
- Batch 010: aligned paediatric septic-shock antimicrobial timing with the 2026 guideline, removed an unsupported universal 30-minute monitoring interval, and strengthened anaphylaxis source coverage.
- Full-bank structural check: 200 items, 200 unique IDs, no unresolved source IDs, and no answer/option or supported-format schema mismatches in the automated validation pass.
- These are development corrections and source checks only. All 200 questions remain unapproved pending qualified human clinical review. Full item-by-item review, conceptual duplicate analysis and browser testing are still required.
- Batch 009 audit: revised the febrile-infant rationale to accurately describe the AAP 29–60-day evaluation pathway without labelling every infant in that age band categorically high risk; removed exact diarrhoea/vomiting count thresholds that were traceable to UK NICE guidance and rewrote the dehydration-risk item around young age, ongoing losses and reduced intake. The 12-kg ORS ongoing-loss calculation remains supported by the CDC MMWR 10 mL/kg-per-watery-stool guidance. These remain draft items pending qualified clinical review.
- Batch 006 endocrine/diabetes audit: replaced repeated generic distractors across the hypoglycaemia, DKA/HHS, insulin-safety and foot-care items with clinically relevant alternatives; corrected the DKA item’s primary source to the ADA 2026 hospital-care standard; aligned the ordered hypoglycaemia response with the ADA 2026 15-minute reassessment interval. Item content remains draft pending qualified clinical approval.

- Batch 005 cardiovascular/cerebrovascular audit: replaced repeated generic distractors in ACS, heart-failure, stroke, rhythm and troponin items with topic-specific alternatives. Added a question on avoiding routine supplemental oxygen in suspected ACS when SpO₂ is at least 90% and there is no separate indication, aligned with the 2025 ACC/AHA ACS guideline. Batch remains draft pending qualified clinical review.

- Respiratory batch 004 audit: corrected source attribution so general ABCDE assessment, emergency reassessment and structured escalation items cite respiratory assessment references rather than adult BLS guidance; oxygen-specific safety items retain AARC oxygen guidance. Reviewed oxygen-target wording: individual prescribed targets remain primary, with AARC adult ranges presented as guidance rather than universal rules.
- Cardiovascular/cerebrovascular batch 005 audit: replaced repeated generic distractors in 13 ACS, heart-failure, stroke, rhythm and troponin items with topic-specific alternatives. Added an evidence-based ACS oxygen question: routine oxygen is not recommended when SpO₂ is at least 90% without another indication, per the 2025 ACC/AHA guideline. All items remain drafts pending qualified human clinical review.

- Batch 002 fundamentals audit: updated pressure-injury staging and prevention content against the 2026 NPIAP/EPUAP/PPPIA Fourth Edition. The Stage 1 item now explicitly limits its visible erythema description to light skin and explains that medium/dark skin assessment must not rely on colour or blanching alone; temperature, tissue consistency, focal oedema and pain are additional cues. The repositioning matrix rationale now reflects individualised intervals and clarifies that 2–3-hour schedules are conditional, not universal.
- Batch 003 medication-safety audit: strengthened source attribution for barcode/order discrepancies, incomplete medication orders and medication-error response using NCC MERP recommendations; added AHRQ MATCH guidance to the medication-reconciliation item for prescribed, OTC and herbal products. The ISMP 2024 list remains clearly dated rather than presented as a 2026 update.
- Both batches remain draft content pending qualified human clinical review. No item has been approved for publication.

- Question-bank interaction pass: corrected the post-submission interaction state so submitted answers are locked while feedback is displayed, preventing learners from changing a response while retaining a stale score. The Reset answers control now clears the current set's selections and feedback without silently drawing a different set. Controls are re-enabled on reset. Updated the service-worker cache to v24. Browser-level end-to-end testing has not yet been run; the repository has no workflow configuration in `.github/workflows` on this branch.

- Question-bank reset follow-up: removed each question card's previous feedback block when Reset answers is used. This prevents stale "Correct response" and rationale panels remaining visible after the learner clears answers and starts a fresh attempt on the same question set. The selected questions remain unchanged. Service-worker cache advanced to v25. Automated static/answer-key checks passed; browser-level end-to-end testing remains outstanding.

- Question-bank progress-history audit: renamed the displayed prior result to “Last saved practice result”, made the device-local storage scope explicit, and showed the number of saved attempts (history remains capped at 50). Submission now reports when saving fails instead of silently presenting an unsaved score as persisted. Invalid history data is not silently overwritten; the learner receives a read warning. Changing set size and resetting answers do not erase saved attempts. Static review only; browser persistence/reload/quota testing remains outstanding.

- Question-bank accessibility pass: added fieldset/legend semantics to single-answer and multiple-response choice groups, and explicit programmatic labels for numeric entry, cloze blanks, matching controls, ordered-response positions and matrix rows. Added consistent label styling and placed labels before their controls. Static markup-generation review only; keyboard, screen-reader and mobile browser testing remain outstanding.


## Human review and approval controls

The live development review register is `review-register.json` and the read-only status dashboard is `review-dashboard.html`. The register contains one record for each of the 218 authored questions. Every item starts with all human-review gates pending and `final_status: not_approved`.

**No item is approved by source checking or AI review alone.** The required gates are source verification, qualified US RN clinical review, independent educational/NCLEX review, technical validation and recorded final approval. Specialist items require a reviewer with relevant competence. A material content change resets the affected gates and must be recorded in the audit trail.

Use reviewer codes in this repository. Do not commit licence numbers, personal contact details, signatures or other unnecessary personal data. Credential verification evidence should be retained securely outside the public repository. GitHub pull-request review history provides an additional change-control record; it does not replace item-level decisions in the register.

The dashboard is a read-only summary. It does not authenticate reviewers, save approvals, or establish that credentials are valid. Register changes must be made through a reviewed Git commit on the development branch. Do not mark an item approved until every gate has supporting evidence.


### Linked clinical case presentation audit — 6 December 2026

- The three existing linked case groups contain 5 items (fluid-volume/perfusion), 4 items (infection prevention) and 2 items (insulin safety). Their topics show partial clinical-judgement progression, but none currently contains the six items needed to represent a complete NCSBN six-item case study. Do not market these as complete six-item NCJMM case studies.
- The practice renderer now keeps each linked case group together, displays its shared client exhibit once, and presents its connected questions in the authored sequence. Random selection treats a linked case group as one unit; a requested 10- or 20-question set may contain fewer questions if a complete group cannot fit. The full-bank set still includes every item.
- Learner-facing grouping is labelled Linked case practice, not a complete NCJMM case study. This avoids implying official six-step completeness.
- The shared case exhibit is no longer repeated above every question. Each connected question retains its own topic/clinical-judgement label and individual scoring.
- Static source inspection confirms group sizes and authored topic labels. No browser, keyboard, screen-reader or mobile interaction test has yet been completed. Human clinical and educational review remains outstanding.


- `case-study-audit.md` — structural audit of the existing linked cases against the 2026 NCSBN six-item case-study model.
- `case-blueprints.md` — six-stage design blueprints for fluid-volume/perfusion, infection prevention and insulin safety cases.
- `batch-011-clinical-judgment-cases.json` — authored draft case items based on those blueprints; all remain unapproved.

- `batch-011-clinical-judgment-cases.json` — 18 original draft questions across three six-item unfolding clinical-judgment case studies (fluid/perfusion, infection prevention and mealtime insulin safety). All require qualified human clinical and educational review.


- **Batch 011 case authoring — 6 December 2026:** Added 18 original questions as three six-item unfolding case studies. Each case maps in sequence to the six NCSBN clinical-judgment functions. Added the batch to the manifest and item-level review register; all 18 records are `not_approved`, with human verification and review pending. Added the batch to the service-worker precache and advanced the cache to v30. Static structure/answer-key checks passed; no browser or assistive-technology test has been performed.

- **Batch 011 audit refinements:** Updated the fluid/perfusion evaluation item to use actual follow-up observations, clarified the glove-to-cuff contamination route, strengthened the CDC noncritical-equipment item, and made the insulin priority item address current hypoglycaemia. All 18 questions remain drafts awaiting human review.


- **Batch 011 source-attribution follow-up — 6 December 2026:** Added the AHRQ Patient Safety Network rapid-response systems primer to the source registry and linked it to `FE011-005`, whose acute-confusion deterioration scenario tests escalation. The AHRQ source lists acute mental-status change and staff concern among common activation criteria; local facility policy remains controlling. This corrects the source mismatch without treating a general heart-failure guideline as the sole evidence for rapid-response activation. All Batch 011 items remain unapproved.


- **Batch 012 renal and urinary nursing — 7 December 2026:** Added 20 original draft items across CKD evaluation, medication stewardship, acute kidney injury risk, hyperkalaemia escalation, anaemia in CKD, haemodialysis access, dialysis infection prevention, peritoneal dialysis, urinary catheter safety, renal calculi and kidney infection. Ten source records are linked. Source verification and qualified human clinical/educational review remain pending; all 20 records are `not_approved`. Added the batch to the manifest, item-level review register and service-worker precache. Static schema and reference checks are being performed; no browser or assistive-technology test has been performed.


- **Batch 013 medication mathematics — 7 December 2026:** Added 20 original questions covering metric conversions, oral doses, oral liquids, weight-based arithmetic, IV infusion rates, safe notation, order clarification and calculation verification. NCSBN 2026 test-plan and ISMP dose-notation sources mapped. Qualified human clinical and independent educational review remain pending; all 20 items are `not_approved`.


- **Batch 014 tissue foundations — 7 December 2026:** Added 20 original draft questions on the four primary tissue types, epithelial classification, connective tissue, muscle, nervous tissue, tissue membranes and tissue repair. OpenStax *Anatomy and Physiology 2e*, Chapter 4, is mapped as the source. All 20 items remain `not_approved`; source verification and qualified human clinical/educational review are pending. Static structural checks only; no browser or assistive-technology test has been performed.


- **Batch 016 skeletal and muscular systems — 7 December 2026:** Added 20 original draft items covering skeletal functions and divisions, bone classification and remodelling, joint structure and movement, muscle tissue types, skeletal muscle organisation, neuromuscular transmission and contraction. OpenStax *Anatomy and Physiology 2e*, Chapters 6, 7, 9 and 10, are mapped in the batch source registry. All 20 items remain `not_approved`; human source verification and qualified clinical/independent educational review are pending. Static structure and answer-key checks only; no browser or assistive-technology test has been performed.


- **Batch 015 integumentary system — 7 December 2026:** Added 20 original draft questions on skin layers, epidermal cells, dermis, hypodermis, accessory structures, thermoregulation, vitamin D synthesis and ageing. OpenStax *Anatomy and Physiology 2e*, Chapter 5, is mapped as the source. All 20 items remain `not_approved`; source verification and qualified human clinical/educational review are pending. Static structural checks only; no browser or assistive-technology test has been performed.


- **Batch 016 skeletal and muscular systems — 7 December 2026:** Added 20 original draft items covering skeletal functions and divisions, bone classification and remodelling, joint structure and movement, muscle tissue types, skeletal muscle organisation, neuromuscular transmission and contraction. OpenStax *Anatomy and Physiology 2e*, Chapters 6, 7, 9 and 10, are mapped in the batch source registry. All 20 items remain `not_approved`; human source verification and qualified clinical/independent educational review are pending. Static structure and answer-key checks only; no browser or assistive-technology test has been performed.

- **Batch 019 cardiovascular system — 7 December 2026:** Added 20 original draft items on heart anatomy and blood flow, coronary circulation, cardiac conduction and ECG basics, cardiac cycle, cardiac output, vessel structure, vascular resistance, blood pressure, venous return and capillary exchange. OpenStax *Anatomy and Physiology 2e*, Chapters 19 and 20, are mapped in the batch source registry. All 20 items remain `not_approved`; qualified human clinical and independent educational review are pending. Static structure and answer-key checks only; no browser or assistive-technology test has been performed.

- **Batch 020 respiratory system — 7 December 2026:** Added 20 original draft items covering airway anatomy, alveolar cells and surfactant, ventilation mechanics, minute and alveolar ventilation, gas exchange, ventilation-perfusion matching, haemoglobin, carbon-dioxide transport, chemoreceptors, hyperventilation and altitude acclimatisation. OpenStax *Anatomy and Physiology 2e*, Chapter 22, is mapped in the batch source registry. All 20 items remain `not_approved`; qualified human clinical and independent educational review are pending. Static structure and answer-key checks only; no browser or assistive-technology test has been performed.


### Renal and urinary batch source note
Batch 022 uses NCBI Bookshelf StatPearls renal physiology and GFR chapters, NIDDK kidney education material, and the NCSBN 2026 RN Test Plan for exam-framework alignment. These sources are reference material, not independent approval of the authored items.


### Reproductive system batch source note
Batch 023 uses NCBI Bookshelf StatPearls physiology chapters on male reproduction, female reproduction and ovulation, plus NCBI Bookshelf embryology material on fertilisation. The NCSBN 2026 RN Test Plan informs exam-framework alignment. Sources are references, not independent approval of the authored items.

| NCLEXA-PH-024 | Introductory pathophysiology: homeostasis and feedback | 20 | Draft; source verification and qualified clinical/educational review pending |
| NCLEXA-PH-025 | Introductory pathophysiology: cellular adaptation and injury | 20 | Draft; source verification and qualified clinical/educational review pending |


### Homeostasis and feedback batch source note
Batch 024 uses the NCBI Bookshelf StatPearls chapter on homeostasis for control-system and feedback principles, NIDDK kidney education material for renal regulation context, and the NCSBN 2026 RN Test Plan for exam-framework alignment. References do not constitute independent approval; all 20 items remain pending qualified human clinical and educational review.


### Cellular adaptation and injury batch source note
Batch 025 uses NCBI Bookshelf StatPearls chapters on cell histology and cell death for cellular adaptations, mechanisms of injury, necrosis and apoptosis, with the NCSBN 2026 RN Test Plan for exam-framework alignment. References are not independent approval; all 20 items remain pending qualified human clinical and educational review.


| NCLEXA-PH-026 | Introductory pathophysiology: inflammation and healing | 20 | Draft; source verification and qualified clinical/educational review pending |

### Inflammation and healing batch source note
Batch 026 uses NCBI Bookshelf material on acute inflammation and wound healing for inflammatory mechanisms, cellular recruitment, resolution, repair phases and healing factors, with the NCSBN 2026 RN Test Plan for exam-framework alignment. References do not constitute independent approval; all 20 items remain pending qualified human clinical and educational review.


- **Batch 027 advanced fluid, electrolyte and acid–base clinical reasoning — 7 December 2026:** Added 20 original draft items on effective circulating volume and third spacing, crystalloid tonicity, monitoring for fluid-related harm, ABG interpretation and compensation, mixed-disorder recognition, anion-gap calculation, electrolyte safety and clinical escalation. Sources: Open RN Chapter 15, NCBI Bookshelf StatPearls *Physiology, Acid Base Balance*, Merck Manual Professional Edition acid–base material, and the NCSBN 2026 RN Test Plan. All 20 items remain not approved; source verification and qualified human clinical and independent educational review are pending. Static checks do not constitute clinical approval.


| NCLEXA-IM-028 | Introductory pathophysiology: immunity and hypersensitivity | 20 | Draft; source verification and qualified clinical/educational review pending |

### Immunity and hypersensitivity batch source note
Batch 028 contains 20 original draft questions on innate/adaptive immunity, antigen presentation, lymphocyte and antibody functions, active/passive immunity, hypersensitivity mechanisms, autoimmunity, immunodeficiency and complement. Sources include NCBI Bookshelf StatPearls chapters on immune response, hypersensitivity types I–IV and immunodeficiency; the CDC Pink Book chapter on vaccination principles; and the NCSBN 2026 RN Test Plan. Source mapping is not independent approval; all items remain pending qualified human clinical and educational review.
