# Project Milestones — Student Task Manager V2

This document tracks the approved V2 assignment plan, current checkpoint, verification evidence, and progress toward the final pull request for Somya's review.

## Progress Dashboard

`🟩🟩🟩🟩🟩🟩🟩⬜⬜⬜⬜⬜⬜⬜` **50% Complete**

| Total Milestones | Completed | Remaining |
| :---: | :---: | :---: |
| 14 | 7 | 7 |

- **Last Completed Milestone:** Extend and verify `POST /api/tasks` for single and bulk creation.
- **Next Milestone:** Extend and verify `PUT /api/tasks/:id` for priority and due-date edits. *(Status: Not started; waiting for PUT prompt.)*
- **Work Ahead:** Update and verify V2 task APIs (`GET`, `POST`, `PUT`, and `DELETE`/isolation checks), add priority and due-date UI controls, filtering, sorting, overdue highlighting, and 6 dashboard counts, run full browser tests with screenshots, update `README.md` / exclusions, and submit the `v2-dev` → `main` pull request.

---

## 1. Current Checkpoint

- **Active Branch:** `v2-dev` (created from classroom baseline `0d45606`)
- **Latest Local Milestone Commit:** `8de4406` — *"Add SQLite migration for task priority and due dates."*
- **GitHub Push Status:** Unconfirmed
- **Next Action:** Wait for the `PUT /api/tasks/:id` prompt to add `priority` and `due_date` editing while preserving task ownership and existing edit behavior (`GET /api/tasks` and `POST /api/tasks` are verified).

---

## 2. Approved Plan Checklist

- [x] Define the V2 assignment scope and review the classroom baseline.
- [x] Inspect the live SQLite schema and existing task routes.
- [x] Create v2-dev from the verified classroom baseline.
- [x] Add priority and due_date to SQLite without losing existing tasks.
- [x] Verify the migration locally and commit the database milestone.
- [x] Extend and verify GET /api/tasks to return priority and due_date.
- [x] Extend and verify POST /api/tasks for single and bulk creation.
- [ ] Extend and verify PUT /api/tasks/:id for priority and due-date edits.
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
    5. Mixed-validity bulk request containing a blank title returned `400` ([post-tasks-bulk-invalid-400.png](screenshots/api/post-tasks-bulk-invalid-400.png)), and the follow-up `GET /api/tasks` `200` response confirmed the valid item from the rejected batch was absent — captured in four parts: [part 1](screenshots/api/get-tasks-after-invalid-bulk-200-01.png), [part 2](screenshots/api/get-tasks-after-invalid-bulk-200-02.png), [part 3](screenshots/api/get-tasks-after-invalid-bulk-200-03.png), [part 4](screenshots/api/get-tasks-after-invalid-bulk-200-04.png). *(Note: The mixed-validity test verified rejection before insertion; rollback after a database insertion failure was not exercised in Postman.)*
    6. `POST /api/tasks` sent after logout returned `401`.
- **Handoff & Pending Work:** `GET /api/tasks` and `POST /api/tasks` are verified. The next prompt will cover editing `priority` and `due_date` through the existing `PUT /api/tasks/:id` route while preserving task ownership and existing edit behavior (`PUT /api/tasks/:id` remains unchecked).

---

## 4. Plan Change Log

No approved plan changes recorded.

*(For future approved changes, record the date, affected milestone, original plan, approved change, and reason. Keep the original checklist entry visible, show replacement or superseding work here, and leave canceled work unchecked.)*

---

## Maintenance Rules

- Preserve the original checklist wording and order. Routine updates may change checkbox states, add verification notes, and update the current checkpoint.
- When implementation is ready but manual verification is pending, leave the checkbox unchecked and note the status.
- Check off a milestone only when its completion criteria are met. Record the evidence and distinguish student manual checks from AI checks. Never infer a pass.
- If a plan change is needed, explain it and wait for user approval before recording it as approved.
- Whenever a milestone status changes, refresh the Progress Dashboard and verify the numbers match the checklist.
