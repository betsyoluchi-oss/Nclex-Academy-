# Student Progress, Stars, Leaderboards and Study Groups

## Product decision

NCLEX Academy will include a student community and progress system. This is a planned feature for the academy expansion; it is not yet implemented in the live website.

## Student accounts and profiles

- Students can register and sign in securely.
- Each student has a private progress dashboard.
- Students choose a display name and whether to appear on public or group leaderboards.
- Students can hide their profile from rankings without losing their own progress records.

## Personal study log

Track, per learner:
- Total focused study time, plus daily and weekly summaries.
- Lessons started and completed.
- Courses and topics completed.
- Quiz and assessment attempts.
- Study streaks and learning milestones.

Study time should use an in-app active-session timer, with pause/stop controls and sensible inactivity handling. Do not count an open browser tab as continuous study. Make clear that time is an estimate of active sessions, not proof of attention.

## Academic progress and assessment history

For each course and topic, show:
- Questions attempted.
- Correct and incorrect answers.
- Score and score trend across attempts.
- Topics marked for revision and suggested next steps.
- Course completion percentage.

Detailed answer history, incorrect answers, and areas of weakness are private by default. A learner may choose to share a summary score or progress snapshot. Never expose another learner's detailed failures or answers to peers, group members, or the public leaderboard.

## Stars, badges and achievements

Award stars for meaningful learning activity, such as:
- Completing a lesson.
- Completing a topic or course.
- Completing a quiz or case study.
- Demonstrating improvement on a later attempt.
- Maintaining a study routine.

Use transparent rules. Avoid rewarding repeated guessing, excessive time logged, or raw question volume alone. Provide achievement badges for milestones and show learners how each reward was earned.

## Leaderboards

Provide:
- Academy-wide weekly and monthly leaderboards.
- Optional subject/course leaderboards.
- Study-group leaderboards.
- A learner's own rank and progress trend.

Use display names rather than legal names. Give learners a clear opt-in/opt-out setting. Consider ranking by a balanced points system that rewards completion, accuracy, improvement and consistency rather than hours alone. Show the scoring rules beside the leaderboard. Include a tie-break rule and reset weekly/monthly competition periods predictably.

## Study groups and friendly competition

- Learners can create a group and invite others using a private invite link or code.
- Group owners can manage membership and remove members.
- Groups can run weekly study challenges and view a group leaderboard.
- Group membership and group progress summaries are visible only to members.
- Learners can leave a group at any time.

## Privacy, security and safeguarding requirements

- Use a proper authentication provider and database; browser local storage alone is not sufficient for multi-user accounts or shared rankings.
- Enforce access controls on the server/database, not just by hiding interface elements.
- Each learner can read and update only their own detailed records.
- Group members can see only opted-in profile details and approved summary metrics.
- Public rankings must never reveal detailed incorrect-answer histories, private notes, email addresses or other personal data.
- Provide account deletion and data export processes, and explain what data is collected and why.
- Collect the minimum data needed and set appropriate retention rules.
- Protect against score manipulation and fraudulent study-time logging.

## Suggested navigation

Add a **Community & Progress** area with:
1. My Dashboard
2. Study Log
3. My Courses
4. Achievements
5. Leaderboards
6. Study Groups

## Suggested delivery sequence

1. Design the data model and privacy rules.
2. Choose and configure authentication and database services.
3. Build private learner profiles and progress syncing.
4. Add lesson completion, quiz history and study-time tracking.
5. Add transparent stars and badges.
6. Add opt-in leaderboards.
7. Add private study groups and invitations.
8. Test access controls, privacy, accuracy and mobile usability before release.

## Important status

This document records the agreed product requirement. The current academy is a static, single-user PWA, so shared accounts, synchronised records, rankings and study groups require backend services and are not available until implemented and tested.
