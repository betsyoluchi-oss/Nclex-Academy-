# NCLEX Academy: Assessment and Question-Bank Specification

## Purpose
Build a substantial, original NCLEX-RN practice bank and assessment system aligned to the 2026 NCSBN RN Test Plan (effective 1 April 2026–31 March 2029). This specification is a development target, not a claim that the bank is complete.

## Scale target
- Initial target: at least 4,000 complete, original, reviewed RN practice items.
- Count only distinct, quality-reviewed items with a keyed answer, rationale, clinical reference, item-type tag and blueprint tags.
- Do not count answer-option permutations, superficial rewrites, flashcards or unreviewed drafts as separate questions.
- Build and release in audited batches. The bank must show its actual published count and review status.
- Do not reproduce or scrape proprietary questions from UWorld, Archer, Kaplan, ATI/BoardVitals, The Princeton Review or other commercial providers.
- Do not use recalled, leaked or reconstructed live NCLEX examination items.

## Permitted source strategy
1. Use the current NCSBN test plan, candidate tutorial, exam preview, sample pack and clinical-judgment resources to understand the blueprint, item formats and exam delivery. Link to official resources. Do not embed or republish NCSBN sample content unless the applicable licence/terms expressly permit that use.
2. Write original questions using authoritative, current, openly accessible clinical references and professional guidance. Record the exact source, URL, publication/update date where available, and date checked.
3. Use open educational resources only under their stated licence. Preserve required attribution and licence notices; do not assume that publicly viewable content is reusable.
4. Keep a source/provenance record for every item. A reviewer must verify the clinical answer, rationale, currency and scope before publication.

## Current NCLEX-RN blueprint
Use the eight Client Needs categories and percentage ranges in the 2026 NCSBN RN Test Plan. Keep the blueprint configurable so it can be updated when NCSBN publishes a new plan. Also tag each item to one or more clinical-judgment functions: recognise cues, analyse cues, prioritise hypotheses, generate solutions, take action and evaluate outcomes.

## Item formats
Support the five NGN clinical-judgment formats described by NCSBN:
- Extended multiple response
- Extended drag and drop
- Cloze (drop-down)
- Enhanced hot spot (highlighting)
- Matrix/grid

Also support traditional formats where appropriate:
- Single-best-answer multiple choice
- Multiple response / select all that apply
- Numeric fill-in response, including dosage and calculation items
- Ordered response
- Stand-alone clinical-judgment items
- Unfolding case studies

Supplementary learning activities may include matching, flashcards, short written responses, image interpretation and audio/video interpretation. Label these as learning activities rather than claiming they are all current NCLEX item formats.

## Case-study standard
Create original unfolding patient scenarios with a coherent chart (history, observations, medication list, labs and progress notes as appropriate). Use six linked items mapped across the six clinical-judgment functions. Ensure later items build on the evolving scenario and do not reveal answers to earlier items.

## Required item metadata
Each item must include:
- Unique stable ID and version
- Course, subject, topic and learning objective
- NCSBN Client Needs category and subcategory
- Clinical-judgment function(s)
- Cognitive level and difficulty
- Item format and scoring method
- Stem, response options or interaction data, correct answer/key
- Rationale for the correct response and explanations for distractors
- Clinical source(s), URL(s), source date/version and date checked
- Author, clinical reviewer, review date and review status
- Copyright/licence/provenance status
- Any relevant image/audio/video asset rights and accessibility text

## Assessment programme
- Entry diagnostic before lessons begin.
- Course/topic assessments when the relevant teaching content is available.
- Four-weekly progress assessments using new items mapped to comparable learning objectives.
- Comprehensive end-of-programme assessment.
- Practice quizzes with immediate rationales and targeted remediation.
- Assessment history: baseline, most recent, previous attempt, category-level and topic-level performance.

## Reporting and interpretation
Report raw score, percentage, item-format performance, Client Needs performance, topic gaps and change in percentage points from prior attempts. Provide learning recommendations. Do not describe a percentage score as a statistically valid NCLEX pass prediction. Alternate forms are blueprint-matched practice sets, not psychometrically equated exams unless formal validation is later completed.

## Privacy and technical limits
The first implementation may store progress locally in the browser. Clearly disclose that local progress is device/browser-specific and can be lost if site data is cleared. Do not imply cross-device synchronisation or shared student accounts until a secure backend and authentication are implemented.

## Release quality gate
No item is published as reviewed until clinical accuracy, answer key, rationale, source currency, blueprint mapping, accessibility and reuse rights have been checked. Display the real number of published items and the last content-review date.


## Anti-duplication and question-variety controls
- Assign every item a unique ID and a structured concept/learning-objective tag set.
- Before an item enters the bank, compare its clinical scenario, tested decision, answer key, rationale and learning objective against existing items.
- Use automated exact-match and near-duplicate checks to flag repeated wording, reordered options, changed patient names/numbers and superficial paraphrases. Similarity flags require human review; automated similarity alone must not decide clinical equivalence.
- Reject an item if it only changes names, ages, values or option order without testing a meaningfully different skill or decision.
- Allow deliberate reinforcement of important concepts only when the item tests a distinct objective, clinical phase, patient context, prioritisation decision or application.
- Track format distribution, topic coverage, cognitive demand, difficulty and clinical-judgment function. Avoid letting a large item count conceal gaps in the blueprint.
- Maintain a duplicate-review log and record why flagged items were retained, revised or rejected.

## Answer verification and clinical safety controls
- Every item must have a traceable primary or authoritative reference supporting the keyed answer. Record the exact relevant section/page where feasible, URL, version/publication date and date accessed.
- Verify against current US clinical practice and NCLEX entry-level RN scope. Clearly flag jurisdiction-dependent guidance, institutional policy variation and medication-specific caveats.
- For calculations, independently recalculate the answer using a second method or reviewer; verify units, conversions, rounding instructions, concentration, dose, route and safe plausibility. State the requested rounding convention in the question.
- For select-all, matrix, cloze and drag/drop items, verify every keyed response and scoring rule; ensure no distractor is inadvertently defensible.
- For case studies, check that chart data are internally consistent, timelines make clinical sense, and later exhibits do not contradict earlier facts without an explained clinical change.
- Require a second qualified clinical reviewer for high-risk subjects and all medication, dosage, emergency, prioritisation and delegation items. Reviewers must document their approval and any corrections.
- Use an editorial checklist for grammar, ambiguity, cultural assumptions, accessibility, bias, answer leakage and whether the stem contains all information needed to answer.
- If reputable references conflict or the correct answer depends on missing context, do not publish the item until the discrepancy is resolved or the necessary context is added.
- Withdraw or correct an item promptly when a source changes, an error is reported or a review identifies a safety concern. Keep version history and a correction log.
- Never claim that an item is verified solely because an AI generated or checked it. AI may assist drafting and flagging; human clinical review is required before the item is marked verified.

## Publication statuses
Use explicit statuses: Draft; Source checked; Clinical review pending; Reviewed and approved; Published; Under review; Withdrawn. Only Reviewed and approved items may be Published. Show users the live published count separately from drafts and items under review.
