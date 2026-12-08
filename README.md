# NCLEX Academy

Independent six-month NCLEX-RN study aid. Open `index.html` through GitHub Pages to use it.

## Publish with GitHub Pages
1. Upload all files in this folder to the repository root.
2. In the repository, open Settings → Pages.
3. Under Build and deployment, choose Deploy from a branch.
4. Select `main` and `/ (root)`, then Save.
5. Wait for the published HTTPS site link to appear.

This is an independent study resource, not an official NCSBN product. Check the current NCSBN NCLEX-RN Test Plan when planning final exam preparation.

## Beta testing

The development build is intended for controlled beta testing, not as a clinically approved NCLEX preparation product.

- The question bank currently contains 598 original draft questions across 30 batches; **0 are clinically approved**.
- Qualified US RN clinical review and independent nurse-educator/NCLEX-educator review are still required before questions can be labelled approved.
- Course catalogue entries marked planned are outlines, not completed lessons. Month 1 currently includes draft teaching modules for Days 2–20, including microbiology/infection prevention and nursing foundations; all remain educational drafts pending qualified review.
- This is not an official NCSBN product, a validated NCLEX pass predictor, or a tool for clinical decision-making.
- Testers can report bugs, unclear wording and content concerns through [GitHub beta feedback](https://github.com/betsyoluchi-oss/Nclex-Academy-/issues/new).
- Never include patient-identifiable information, confidential workplace information, passwords or personal data in feedback.
- Progress and study history are stored locally in the browser/device; there are no student accounts or cloud sync.

Suggested feedback: device/browser, app section, steps to reproduce, expected result, actual result, and (for content concerns) the question ID plus a source or explanation. Do not post personal or patient information.

## Development branch

The current development work is on `academy-expansion`. The default `main` branch is kept separate until the changes are reviewed and approved.

## Current prototype features

- Responsive, installable progressive web app (PWA).
- Day 1 sample lesson and five-question knowledge check.
- Browser-local progress dashboard, study timer, study history and stars.
- Community and leaderboard interface preview only; it is not connected to real student accounts or shared rankings.

**Important:** progress is stored in the current browser/device. Clearing browser storage or changing devices can remove or make that local progress unavailable. There is no secure sign-in, cloud sync, live leaderboard or functioning study-group backend yet.

## Curriculum planning

See [the curriculum blueprint](docs/curriculum/curriculum-blueprint.md) for the six-month course map, lesson standards, assessment approach and alignment to the 2026 NCLEX-RN Test Plan.

The 2026 NCLEX-RN Test Plan is effective 1 April 2026 through 31 March 2029. Official source: https://www.ncsbn.org/files/2026_rn_test-plan.pdf

## Before public release

The curriculum needs to be developed and clinically reviewed topic by topic. Shared accounts and community features require a secure backend, privacy controls and testing; mock leaderboard entries must not be represented as real learners.
