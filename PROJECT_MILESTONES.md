# Project Milestones — Student Task Manager V2

This document tracks the approved V2 assignment plan, current checkpoint, verification evidence, and progress toward the final pull request for Somya's review.

## Progress Dashboard

`🟩🟩🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜⬜` **57% Complete**

| Total Milestones | Completed | Remaining |
| :--------------: | :-------: | :-------: |
|        14        |     8     |     6     |

- **Last Completed Milestone:** Extend and verify `PUT /api/tasks/:id` for priority and due-date edits.
- **Next Milestone:** Complete and capture the required API checks, including `DELETE`, validation, unauthenticated access, and user isolation. _(Status: Not started.)_
- **Work Ahead:** Complete and capture the broader API checks (`DELETE`, validation, auth, user isolation), add priority and due-date UI controls, filtering, sorting, overdue highlighting, and 6 dashboard counts, run full browser tests with screenshots, update `README.md` / exclusions, and submit the `v2-dev` → `main` pull request.

## 🎮 Git & GitHub Tracker · v2-dev

| Change                                                       |                  🧪 Tested                   | 📦 Staged & reviewed |     💾 Committed      |          🚀 On GitHub           |
| :----------------------------------------------------------- | :------------------------------------------: | :------------------: | :-------------------: | :-----------------------------: |
| SQLite migration for `priority` and `due_date` (`db.js`)     | ✅ _(Aggi isolated + student SQLite Viewer)_ |  ⬜ _(Unconfirmed)_  |     ✅ `8de4406`      |    ✅ _(In `origin/v2-dev`)_    |
| Extend `GET` & `POST /api/tasks` (`server.js`)               |            ✅ _(Student Postman)_            |  ⬜ _(Unconfirmed)_  |     ✅ `38730e2`      |    ✅ _(In `origin/v2-dev`)_    |
| Edit priority and due date via `PUT /api/tasks/:id`          |              ✅ _(Leo Postman)_              |     ✅ _(Aggi)_      | ✅ `d98d676` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Record verified PUT Git checkpoint (`PROJECT_MILESTONES.md`) |               — _(Docs-only)_                |     ✅ _(Aggi)_      | ✅ `a67af7f` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |

**Confirmed So Far:** `3` tested · `2` staged diff reviews · `4` local V2 commits (`8de4406`, `38730e2`, `d98d676`, `a67af7f`) · `3` confirmed push events (`38730e2`, `d98d676`, `a67af7f` to `origin/v2-dev`)

**Badges:**

- **Earned:** 🔍 **Diff Detective** · 💾 **Clean Commit** · 🚀 **Launch Confirmed**
- **Pending:** 🔥 **Hat Trick** _(1 of 3 changes has all three confirmed steps: Tested + Staged & reviewed + Committed)_

<details>
<summary>Badge Legend</summary>

- 🔍 **Diff Detective** — first confirmed review of a staged diff.
- 💾 **Clean Commit** — first tested, focused local commit.
- 🚀 **Launch Confirmed** — first confirmed push verified on GitHub.
- 🔥 **Hat Trick** — three distinct meaningful changes tested, staged and reviewed, then committed.

</details>

---

## 1. Current Checkpoint

- **Active Branch:** `v2-dev` (created from classroom baseline `0d45606`)
- **Latest Local Milestone Commit:** `a67af7f` — _"docs: record verified PUT Git checkpoint"_ (after feature commit `d98d676`)
- **GitHub Push Status:** `origin/v2-dev` matches local `a67af7f`
- **Next Action:** Capture Postman screenshots for the 3 remaining API audit gaps (`DELETE /api/tasks/:id` `200`, unauthenticated `401`, and cross-user isolation `404`).

---

## 2. Approved Plan Checklist

- [x] Define the V2 assignment scope and review the classroom baseline.
- [x] Inspect the live SQLite schema and existing task routes.
- [x] Create v2-dev from the verified classroom baseline.
- [x] Add priority and due_date to SQLite without losing existing tasks.
- [x] Verify the migration locally and commit the database milestone.
- [x] Extend and verify GET /api/tasks to return priority and due_date.
- [x] Extend and verify POST /api/tasks for single and bulk creation.
- [x] Extend and verify PUT /api/tasks/:id for priority and due-date edits.
- [ ] Complete and capture the required API checks, including DELETE, validation, unauthenticated access, and user isolation.
- [ ] Add priority and due-date controls to task creation and editing, and display the new fields on task cards.
- [ ] Add priority filtering, sorting, overdue highlighting, and all six dashboard counts. Verify these alongside search and status filtering.
- [ ] Run the complete browser flow and capture required screenshots.
- [ ] Update the README and verify local-only files are excluded from the submission.
- [ ] Prepare the walkthrough and submit the GitHub repository link, evidence, and v2-dev-to-main pull request for Somya's review.

---

## 3. Verification Notes

- **Prompt History References:** See entries `#23` (read-only schema and task API inspection) and `#24` (SQLite `priority` and `due_date` migration) in `prompt-chain-history.md`.
- **Database Migration Evidence:**
  - **Aggi's isolated checks:** Tested `db.js` against a disposable copy of `student_tasks.db` (7 tasks preserved with `Medium` priority and `NULL` due dates, second run idempotent) and a fresh isolated database.
  - **Student's manual check:** Ran the migration locally and verified in SQLite Viewer that all 7 tasks were present with `Medium` priority and `NULL` due dates.
- **GET /api/tasks Evidence:**
  - **Aggi's check:** `node --check server.js` passed (exit code `0`).
  - **Student's manual check:** Postman `GET http://localhost:3000/api/tasks/` returned `200 OK` with all 7 tasks for the logged-in student (`user_id: 3`, IDs `11` down to `5`), each including `"priority": "Medium"` and `"due_date": null`.
- **POST /api/tasks Evidence:**
  - **Aggi's check:** `node --check server.js` passed (exit code `0`); `db.transaction` reviewed in code.
  - **Student's manual Postman verification (all 6 checks passed):**
    1. Single create returned `201` with the supplied `priority` and `due_date` ([post-tasks-single-201.png](screenshots/api/post-tasks-single-201.png)).
    2. Bulk create returned `201` with expected explicit and default values.
    3. Invalid `priority` returned `400`.
    4. Impossible `due_date` returned `400`.
    5. Mixed-validity bulk request containing a blank title returned `400` ([post-tasks-bulk-invalid-400.png](screenshots/api/post-tasks-bulk-invalid-400.png)), and the follow-up `GET /api/tasks` `200` response confirmed the valid item from the rejected batch was absent — captured in four parts: [part 1](screenshots/api/get-tasks-after-invalid-bulk-200-01.png), [part 2](screenshots/api/get-tasks-after-invalid-bulk-200-02.png), [part 3](screenshots/api/get-tasks-after-invalid-bulk-200-03.png), [part 4](screenshots/api/get-tasks-after-invalid-bulk-200-04.png). _(Note: The mixed-validity test verified rejection before insertion; rollback after a database insertion failure was not exercised in Postman.)_
    6. `POST /api/tasks` sent after logout returned `401`.
- **PUT /api/tasks/:id Evidence:**
  - **Aggi's check:** `node --check server.js` passed (exit code `0`).
  - **Leo's manual Postman verification (task ID `19`, all 7 checks passed):**
    1. Initial state of task ID `19` verified via `GET` ([01-GET-task-id-19.png](screenshots/api/01-GET-task-id-19.png)).
    2. Changed only `priority` and preserved omitted fields ([02-PUT-tasks-Change-only-priority.png](screenshots/api/02-PUT-tasks-Change-only-priority.png)).
    3. Changed only `due_date` and preserved omitted fields ([03-PUT-tasks-Change-only-due-date.png](screenshots/api/03-PUT-tasks-Change-only-due-date.png)).
    4. Changed `status` using the old request format without `priority` or `due_date` ([04-PUT-tasks-Change-status-using-the-old-request-format.png](screenshots/api/04-PUT-tasks-Change-status-using-the-old-request-format.png)).
    5. Rejected invalid `priority` with `400` ([05-PUT-tasks-Reject-invalid-priority.png](screenshots/api/05-PUT-tasks-Reject-invalid-priority.png)).
    6. Rejected impossible `due_date` with `400` ([06-PUT-tasks-Reject-impossible-date.png](screenshots/api/06-PUT-tasks-Reject-impossible-date.png)).
    7. Cleared `due_date` explicitly with `null` to SQL `NULL` ([07-PUT-tasks-Clear-the-date-explicitly.png](screenshots/api/07-PUT-tasks-Clear-the-date-explicitly.png)).
  - **Evidence note:** All 7 screenshot files exist on disk (`80 KB`–`110 KB`); visual pixel inspection of the PNG contents was not performed.
- **Pending Work (Broader API Evidence Audit):**
  - Checks 1–5 and 7 (`POST` create, `GET` list, `PUT` priority/due_date/status, and `400` validation) have recorded manual Postman passes and screenshot files on disk (visual pixel inspection not performed).
  - **Remaining Postman evidence gaps:**
    - **Check #6 (`DELETE /api/tasks/:id` → `200`):** Not yet recorded/captured for V2.
    - **Check #8 (Unauthenticated access → `401`):** `POST /api/tasks` `401` was reported earlier without a screenshot; capture a `401` screenshot.
    - **Check #9 (Cross-user isolation → `404`):** Not yet recorded/captured in Postman; test User B accessing User A's task ID and capture `404`.

---

## 4. Plan Change Log

No approved plan changes recorded.

_(For future approved changes, record the date, affected milestone, original plan, approved change, and reason. Keep the original checklist entry visible, show replacement or superseding work here, and leave canceled work unchecked.)_

---

## Maintenance Rules

- Preserve the original checklist wording and order. Routine updates may change checkbox states, add verification notes, and update the current checkpoint.
- When implementation is ready but manual verification is pending, leave the checkbox unchecked and note the status.
- Check off a milestone only when its completion criteria are met. Record the evidence and distinguish student manual checks from AI checks. Never infer a pass.
- If a plan change is needed, explain it and wait for user approval before recording it as approved.
- Whenever a milestone status changes, refresh the Progress Dashboard and verify the numbers match the checklist.
