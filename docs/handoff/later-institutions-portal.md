# LATER — Institutions portal (concept only, do not build in v1)

This summarises the founder-approved concept doc «بوابة المؤسسات التعليمية — التصور» of 2 December 2026. It belongs to the "Later" scope in CLAUDE.md §4. Read it only so that v1 data structures do not block it.

## Idea
- **What it is.** Schools use عالم تساوي with their classes and follow progress on their own dashboard.
- **What it is not.** It is a monitoring layer on top of the same platform: the same lessons, the same safety rules and the same kid screens. It is not a separate copy.
- **When.** Phase 2, after family accounts launch.

## Roles

| Role | Can | Cannot |
|---|---|---|
| Institution admin (verified by the school) | Register the school, add teachers, see aggregated stats for all classes | See one student's progress |
| Teacher (added by the admin) | Create classes, generate student codes, follow each student by code or display name, choose which lessons are open for the class | See anything the student typed, or parent data |
| Parent | Link their child to a class with the code, and unlink at any time | See other students |
| Student | Log in as usual (avatar + PIN); class lessons appear | See anything about classmates; no ranking or comparison |
| Tasawy team | Verify schools, review the school list, support | See real names |

## Joining
- **School onboarding.** The school joins in 4 steps.
- **Linking a student.** Each student is linked to the class by a code **that the parent enters and approves**. A school alone cannot add a child.

## Teacher dashboard
**Shows:**
- each student's completed lessons and current lesson;
- where the class is stuck;
- questions that more than half the class got wrong;
- badges;
- the suggested off-screen activity for each lesson.

**Never shows:**
- real names (those stay on the school's own roster);
- reflection or typing text;
- parent data;
- rankings;
- time spent at home.

## School admin dashboard
**Shows only aggregates:**
- active students per grade and class;
- unit completion rate;
- the hardest lessons;
- badges per unit;
- the teacher list.

**Small classes.** Any class with fewer than 10 active students shows «أقل من 10».

## Data and privacy
- **Real names.** They stay with the school, which maps codes to names on its own roster. Tasawy never asks for roster uploads.
- **Consent and agreements.**
  - Linking is recorded in the consent log: type, version and date.
  - A data-processing agreement is signed with each school before go-live.
- **Retention.** Class data is deleted after the period set in the agreement. Progress in the family account stays while the account exists.
- **Law.** In Egypt, children's data is sensitive under Law 151/2020. Run a legal review per country.

## Rollout
- **Pilot.** Start with 1–2 schools after family accounts launch. Each phase has an entry condition.
- **Pilot metrics:**
  - weekly teacher dashboard use;
  - the share of parents who link;
  - unit 1 completion;
  - teacher interviews.

## Open questions (founder to decide)
- Free for all schools, or a yearly subscription for private schools?
- Does a student need a family account, or is a school account enough?
- Who signs the data agreement on Tasawy's side, and under which legal entity?
- How long is class data kept after the school year?
- Which two countries come after Egypt?
- **Added at handoff.** The concept was written when kids had nickname-only display names. Now the display name may be the real name (CLAUDE.md §3.5). The founder needs to decide whether teachers see the display name or only the class code.

## Implications for v1
- **Data model.** Keep `child_profiles` independent of any class concept. Plan a future `class_links` table (profile_id, class_id, consent_id, linked_at, unlinked_at) rather than adding school fields to the profile.
- **Statistics.** The aggregate-stats pipeline should already support k-anonymity thresholds (< 10 → "fewer than 10").
