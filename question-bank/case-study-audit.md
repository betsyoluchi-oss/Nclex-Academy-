# Linked case-study completeness audit

**Audit date:** 6 December 2026  
**Scope:** All question-bank items with a non-empty `case_id` in batches 001–003.  
**Purpose:** Determine whether existing linked practice sets can accurately be described as complete six-item NCJMM case studies.

## Standard used

The NCSBN 2026 NCLEX-RN Test Plan describes six-item case studies that assess the six clinical-judgement functions in sequence:

1. Recognize cues
2. Analyze cues
3. Prioritize hypotheses
4. Generate solutions
5. Take action
6. Evaluate outcomes

A linked set with fewer than six items, or without a distinct item for each function, must not be represented as a complete six-item NCJMM case study. The current bank therefore labels these as **Linked case practice**.

Official test-plan source: https://www.nclex.com/test-plans.page  
Official 2026 NCLEX-RN Test Plan PDF: https://www.ncsbn.org/files/2026_rn_test-plan.pdf#page=8

## Findings

| Case ID | Existing item count | Current topic progression | Gap / decision |
|---|---:|---|---|
| FE001-CASE-01 | 5 | Recognize cues; analyze cues; prioritize hypothesis; generate solutions; combined take-action/evaluate-outcomes matrix | Incomplete. The last item is an evaluation matrix after a management plan starts; there is no distinct take-action item. Split the last stage and add a separate action item before claiming six-step coverage. |
| FU002-CASE-01 | 4 | Recognize infection risk; analyze contamination risk; select safe actions; evaluate infection prevention | Incomplete. No distinct prioritise-hypotheses item; the safe-action item does not clearly separate generating solutions from taking action. Expand with separate judgement steps. |
| PH003-CASE-01 | 2 | Insulin safety factors; evaluate safe action | Incomplete. The current pair does not provide a six-stage progression. Rebuild as a coherent unfolding medication-safety case rather than padding with loosely related questions. |

## Required work before calling these complete NCJMM case studies

- Create a six-item blueprint for each new or rebuilt case, with one item mapped to each clinical-judgement function.
- Make the client information unfold in clinically meaningful stages. Later items may provide new observations, results or response to interventions; do not reveal future information in earlier items.
- Ensure the keyed answer and rationale are consistent with the information available at that point in the case.
- Use an independent qualified US RN clinical reviewer and an independent nurse educator/NCLEX educator; use relevant specialist review for high-risk specialist content.
- Validate the six-step sequence, item formats, answer-key logic, accessibility and scoring before approval.
- Keep existing short linked sets labelled as practice sets until they have been rebuilt and approved. Do not add superficial questions solely to reach six.

## Current application behaviour

The practice engine groups items sharing a `case_id`, displays the shared client exhibit once, and keeps the authored item order intact. Random practice selection treats each linked group as a single unit so a learner is not given a fragment of a case. The requested question count may be slightly lower when a complete group cannot fit. The all-questions mode includes all items.

## Review status

This is a structural design audit, not clinical approval. The 200-item question bank remains draft content; no item has received qualified human clinical or educational approval. Browser and assistive-technology testing also remain outstanding.


## Blueprint follow-up — 6 December 2026

- Added `case-blueprints.md`, which maps the fluid-volume/perfusion, infection-prevention and insulin-safety scenarios to six distinct NCSBN clinical-judgment functions each.
- Each blueprint identifies the information to reveal at each stage, the intended judgement target, possible item formats, clinical guardrails and source gaps to resolve before drafting.
- These are design documents only: no new case questions have been authored or approved by this change. Existing linked sets remain incomplete practice sets until they are rebuilt and reviewed.


## Batch 011 implementation follow-up — 6 December 2026

A new file, `batch-011-clinical-judgment-cases.json`, now contains three new six-item unfolding cases (18 questions total):

- `FE011-CASE-01`: fluid-volume/perfusion assessment in a client with heart failure.
- `FU011-CASE-01`: standard precautions and shared blood-pressure equipment during a transition between clients.
- `PH011-CASE-01`: rapid-acting mealtime insulin safety, including a low glucose result and clarification of an ambiguous order.

Each case contains one item for each NCSBN function in the specified order. The batch has been added to the manifest and review register; all 18 records are `not_approved`, with source verification and human clinical/educational review pending. The new questions do not replace the older incomplete linked sets, which remain labelled as practice sets.

Static validation performed on the new batch: 18 unique IDs; six items per case; six distinct functions in sequence; supported renderer formats; answer keys refer to available options; ordered-response key uses the engine's `answer_order` field; all source IDs resolve within the batch registry; manifest and review-register counts agree at 218 total items. This does not constitute browser, accessibility or clinical validation.


## Clinical-content audit refinements — 6 December 2026

A source-led review of Batch 011 identified and corrected four issues before wider testing:

1. `FE011-006` now presents actual follow-up observations (symptom improvement, urine-output trend, vital signs and absence of new respiratory congestion cues) and asks the learner to compare observed outcomes with the expected response. This more directly tests the NCSBN evaluate-outcomes function.
2. `FU011-001` now explicitly states that gloves that contacted wound drainage handled the outer surface of the shared cuff. The transmission route is therefore present in the initial exhibit rather than appearing for the first time in item 2.
3. `FU011-002` now tests the correct interpretation of a noncritical device that contacts intact skin: shared blood-pressure cuffs still require cleaning and disinfection before reuse, in line with CDC recommendations and manufacturer instructions.
4. `PH011-003` now prioritises the documented current hypoglycaemia, while recognising the added risk from administering rapid-acting insulin before the low glucose is addressed and the ambiguous order is clarified.

These are editorial/source-alignment corrections, not human clinical approval. All 18 items remain `not_approved`.

A further answer-key check clarified `FU011-001`: the glove contact with wound drainage is now an explicitly worded relevant cue and is included in the correct multi-response key. Static answer-key checks were rerun after this correction.


## Source-attribution follow-up — 6 December 2026

- Reviewed all 18 Batch 011 stems, answer keys, rationales, distractor rationales and source-ID links in a source-led editorial pass.
- Added the AHRQ Patient Safety Network rapid-response systems primer to the Batch 011 source registry and linked it to `FE011-005`. The source identifies acute mental-status change and staff concern among common rapid-response activation criteria. The question appropriately leaves the precise pathway to local facility protocol; the AHRQ examples are not presented as universal thresholds.
- Rechecked `PH011-001` through `PH011-006` against ADA 2026 hospital-care and hypoglycaemia standards. The 68 mg/dL and 58 mg/dL values are below the ADA <70 mg/dL threshold; the rationales direct learners to the facility hypoglycaemia protocol and a 15-minute reassessment cycle where protocol specifies it. ADA guidance also supports coordination of point-of-care glucose, meal delivery and nutritional insulin coverage.
- Rechecked the shared-cuff items against CDC guidance: blood-pressure cuffs are noncritical equipment, and when common use is unavoidable they must be cleaned and disinfected before use on another patient. Hand hygiene and glove removal remain separate required actions.
- Rechecked the heart-failure monitoring items against the 2022 AHA/ACC/HFSA guideline, including assessment of congestion and perfusion and monitoring intake/output, vital signs, weight, symptoms and laboratory values during treatment adjustment.
- No additional answer-key or wording changes were made in this pass. This is source-attribution and editorial checking, not independent clinical approval. All 18 items remain `not_approved`; browser, accessibility and human educational testing remain outstanding.


## Cross-bank stem similarity screen — 6 December 2026

- Ran a static comparison across all 218 authored items: 218 unique IDs, no exact duplicate stems, and one high-similarity stem pair flagged for manual inspection.
- The flagged pair was `FE001-019` and `PH011-004`. Their underlying objectives, clinical situations, options and keyed actions are materially different (general fluid/perfusion deterioration versus current hypoglycaemia and an unresolved mealtime insulin order), so this was not a content duplicate. However, the generic wording was unnecessarily similar.
- Revised `PH011-004` to explicitly refer to the current glucose of 68 mg/dL, delayed meal and mealtime insulin decision. This improves item specificity and reduces superficial template repetition.
- This is a lexical screen, not semantic proof that the entire bank is free of near-duplicates. A broader expert content-overlap review remains necessary. All questions remain draft content.
