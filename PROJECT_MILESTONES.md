# Project Milestones — Student Task Manager V2

This document tracks the approved V2 assignment plan, current checkpoint, verification evidence, and progress toward the final pull request for Somya's review.

## Progress Dashboard

`🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜` **64% Complete**

| Total Milestones | Completed | Remaining |
| :--------------: | :-------: | :-------: |
|        14        |     9     |     5     |

- **Last Completed Milestone:** Complete and capture the required API checks, including `DELETE`, validation, unauthenticated access, and user isolation.
- **Next Milestone:** Add priority and due-date controls to task creation and editing, and display the new fields on task cards. _(Status: Awaiting the next authorized prompt.)_
- **Work Ahead:** Add priority and due-date UI controls, filtering, sorting, overdue highlighting, and 6 dashboard counts, run full browser tests with screenshots, update `README.md` / exclusions, and submit the `v2-dev` → `main` pull request.

## 🎮 Git & GitHub Tracker · v2-dev

| Change                                                       |                  🧪 Tested                   | 📦 Staged & reviewed |     💾 Committed      |          🚀 On GitHub           |
| :----------------------------------------------------------- | :------------------------------------------: | :------------------: | :-------------------: | :-----------------------------: |
| SQLite migration for `priority` and `due_date` (`db.js`)     | ✅ _(Aggi isolated + student SQLite Viewer)_ |  ⬜ _(Unconfirmed)_  |     ✅ `8de4406`      |    ✅ _(In `origin/v2-dev`)_    |
| Extend `GET` & `POST /api/tasks` (`server.js`)               |            ✅ _(Student Postman)_            |  ⬜ _(Unconfirmed)_  |     ✅ `38730e2`      |    ✅ _(In `origin/v2-dev`)_    |
| Edit priority and due date via `PUT /api/tasks/:id`          |              ✅ _(Leo Postman)_              |     ✅ _(Aggi)_      | ✅ `d98d676` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Record verified PUT Git checkpoint (`PROJECT_MILESTONES.md`) |               — _(Docs-only)_                |     ✅ _(Aggi)_      | ✅ `a67af7f` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Record API evidence audit & pending checks (`PROJECT_MILESTONES.md`, `prompt-chain-history.md`) |               — _(Docs-only)_                | ⬜ _(Leo: `--check` & `--stat` only)_ | ✅ `386d548` _(Leo)_ | ✅ _(Leo, in `origin/v2-dev`)_ |

**Confirmed So Far:** `3` tested · `2` staged diff reviews · `5` local V2 commits (`8de4406`, `38730e2`, `d98d676`, `a67af7f`, `386d548`) · `4` confirmed push events (`38730e2`, `d98d676`, `a67af7f`, `386d548` to `origin/v2-dev`)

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
- **Latest Local Milestone Commit:** `386d548` — _"docs: record API evidence audit and pending checks"_ (after `a67af7f`)
- **GitHub Push Status:** `origin/v2-dev` matches local `386d548`
- **Next Action:** Await the next authorized prompt to add priority and due-date controls to task creation and editing and display the new fields on task cards.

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
- [x] Complete and capture the required API checks, including DELETE, validation, unauthenticated access, and user isolation.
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
- **Broader API Checks & Evidence Closeout (9 of 9 Required Checks Passed):**
  - _(Recorded after commit `386d548`; not part of that docs commit.)_
  - **Check #1 — Create a task with priority and due date (`POST /api/tasks`):** Passed (`201 Created`). Student's manual Postman verification confirmed single and bulk creation with `priority` and `due_date`; evidence: [post-tasks-single-201.png](screenshots/api/post-tasks-single-201.png).
  - **Check #2 — Retrieve all tasks for the logged-in user (`GET /api/tasks`):** Passed (`200 OK`). Student's/Leo's manual Postman verification confirmed `GET /api/tasks/` returned all 7 tasks for `user_id: 3` with `priority` and `due_date`, `GET` for task `19` ([01-GET-task-id-19.png](screenshots/api/01-GET-task-id-19.png)), and the four-part post-invalid-bulk `GET /api/tasks` `200` response (counted as one response): [part 1](screenshots/api/get-tasks-after-invalid-bulk-200-01.png), [part 2](screenshots/api/get-tasks-after-invalid-bulk-200-02.png), [part 3](screenshots/api/get-tasks-after-invalid-bulk-200-03.png), [part 4](screenshots/api/get-tasks-after-invalid-bulk-200-04.png).
  - **Check #3 — Update task priority (`PUT /api/tasks/:id`):** Passed (`200 OK`). Leo's manual Postman verification on task `19`; evidence: [02-PUT-tasks-Change-only-priority.png](screenshots/api/02-PUT-tasks-Change-only-priority.png).
  - **Check #4 — Update task due date (`PUT /api/tasks/:id`):** Passed (`200 OK`). Leo's manual Postman verification on task `19` (set due date and explicit `null` clear); evidence: [03-PUT-tasks-Change-only-due-date.png](screenshots/api/03-PUT-tasks-Change-only-due-date.png), [07-PUT-tasks-Clear-the-date-explicitly.png](screenshots/api/07-PUT-tasks-Clear-the-date-explicitly.png).
  - **Check #5 — Update task status (`PUT /api/tasks/:id`):** Passed (`200 OK`). Leo's manual Postman verification on task `19` using legacy format without `priority` or `due_date`; evidence: [04-PUT-tasks-Change-status-using-the-old-request-format.png](screenshots/api/04-PUT-tasks-Change-status-using-the-old-request-format.png).
  - **Check #6 — Delete a task (`DELETE /api/tasks/:id`):** Passed (`200 OK`). Visually inspected [08-DELETE-task-200.png](screenshots/api/08-DELETE-task-200.png) shows `DELETE http://localhost:3000/api/tasks/10` (no request body) returning `200 OK` with `{"message": "Task deleted successfully."}`. Follow-up `GET` confirming the deleted task was gone is attributed to Leo's manual verification (no separate `GET` capture).
  - **Check #7 — Submit invalid task data and verify validation (`POST /api/tasks`, `PUT /api/tasks/:id`):** Passed (`400 Bad Request`). Student's/Leo's manual Postman verification for invalid `priority`, impossible `due_date`, and mixed-validity bulk request; evidence: [post-tasks-bulk-invalid-400.png](screenshots/api/post-tasks-bulk-invalid-400.png), [05-PUT-tasks-Reject-invalid-priority.png](screenshots/api/05-PUT-tasks-Reject-invalid-priority.png), [06-PUT-tasks-Reject-impossible-date.png](screenshots/api/06-PUT-tasks-Reject-impossible-date.png).
  - **Check #8 — Access tasks without authentication and verify rejection (`GET /api/tasks` after logout):** Passed (`401 Unauthorized`). Visually inspected [09-GET-tasks-unauthenticated-401.png](screenshots/api/09-GET-tasks-unauthenticated-401.png) shows `GET http://localhost:3000/api/tasks` (no request body) returning `401 Unauthorized` with `{"message": "Not logged in."}` (in addition to the earlier uncaptured `POST /api/tasks` `401`).
  - **Check #9 — Confirm one user cannot access another user's tasks (`PUT /api/tasks/19` as User B):** Passed (`404 Not Found`). Visually inspected [10-PUT-tasks-other-user-404.png](screenshots/api/10-PUT-tasks-other-user-404.png) shows `PUT http://localhost:3000/api/tasks/19` with JSON body `{"title": "Cross-user edit test", "status": "Pending"}` returning `404 Not Found` with `{"message": "Task not found."}`. User A's recheck confirming task `19`'s title and status were unchanged is attributed to Leo's manual verification.
  - **Screenshot inspection note:** The three new closeout captures (`08-DELETE-task-200.png`, `09-GET-tasks-unauthenticated-401.png`, `10-PUT-tasks-other-user-404.png`) were visually inspected (including checking for exposed credentials, cookies, or tokens); earlier `POST`/`GET`/`PUT` captures remain verified as files on disk without pixel inspection.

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
