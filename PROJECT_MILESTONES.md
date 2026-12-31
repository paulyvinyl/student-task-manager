# Project Milestones — Student Task Manager V2

This document tracks the approved V2 assignment plan, current checkpoint, verification evidence, and progress toward the final pull request for Somya's review.

## Progress Dashboard

`🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜` **93% Complete**

| Total Milestones | Completed | Remaining |
| :--------------: | :-------: | :-------: |
|        14        |    13     |     1     |

- **Last Completed Milestone:** Update the README and verify local-only files are excluded from the submission.
- **Next Milestone:** Prepare the walkthrough and submit the GitHub repository link, evidence, and `v2-dev`-to-`main` pull request for Somya's review. _(Status: Awaiting approval to proceed.)_
- **Work Ahead:** Prepare the walkthrough and submit the GitHub repository link, evidence, and `v2-dev` → `main` pull request for Somya's review.

## 🎮 Git & GitHub Tracker · v2-dev

| Change                                                       |                  🧪 Tested                   | 📦 Staged & reviewed |     💾 Committed      |          🚀 On GitHub           |
| :----------------------------------------------------------- | :------------------------------------------: | :------------------: | :-------------------: | :-----------------------------: |
| SQLite migration for `priority` and `due_date` (`db.js`)     | ✅ _(Aggi isolated + student SQLite Viewer)_ |     ✅ _(Leo)_      |     ✅ `8de4406`      |    ✅ _(In `origin/v2-dev`)_    |
| Extend `GET` & `POST /api/tasks` (`server.js`)               |            ✅ _(Student Postman)_            |     ✅ _(Leo)_      |     ✅ `38730e2`      |    ✅ _(In `origin/v2-dev`)_    |
| Edit priority and due date via `PUT /api/tasks/:id`          |              ✅ _(Leo Postman)_              |     ✅ _(Aggi)_      | ✅ `d98d676` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Record verified PUT Git checkpoint (`PROJECT_MILESTONES.md`) |               — _(Docs-only)_                |     ✅ _(Aggi)_      | ✅ `a67af7f` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Record API evidence audit & pending checks (`PROJECT_MILESTONES.md`, `prompt-chain-history.md`) |               — _(Docs-only)_                | ⬜ _(Leo: `--check` & `--stat` only)_ | ✅ `386d548` _(Leo)_ | ✅ _(Leo, in `origin/v2-dev`)_ |
| Close out broader API verification & evidence (`PROJECT_MILESTONES.md`, `prompt-chain-history.md`, 3 API PNGs) |              ✅ _(Leo Postman)_              |              ✅ _(Aggi)_              | ✅ `7799a20` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Add priority & due-date controls, card display, & date/inline-error fix (`public/dashboard.html`, `public/dashboard.js`, `public/style.css`, `server.js`) | ✅ _(Aggi checks + Leo browser/Postman)_ | ⬜ _(Staged by Aggi; full diff review pending)_ | ✅ `ae16686` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Add priority filter & task sorting (`public/dashboard.html`, `public/dashboard.js`, `21-22-search-filter-due-date-sort.png`) |          ✅ _(Leo 6/6 browser)_           |              ✅ _(Aggi)_              | ✅ `ae16686` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Add overdue highlighting & 6 summary cards (`public/dashboard.html`, `public/dashboard.js`, `public/style.css`, 2 browser PNGs) |            ✅ _(Leo browser)_             |              ✅ _(Aggi)_              | ✅ `ae16686` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Complete full browser flow & Section 9 screenshots (`PROJECT_MILESTONES.md`, `prompt-chain-history.md`, 8 browser PNGs) |         ✅ _(Leo 17/17 browser)_          |              ✅ _(Aggi)_              | ✅ `de53d78` _(Aggi)_ | ✅ _(Aggi, in `origin/v2-dev`)_ |
| Update README, `.gitignore` exclusions, & Milestone #13 (`README.md`, `.gitignore`, `PROJECT_MILESTONES.md`, `prompt-chain-history.md`) |       — _(Docs & exclusions verified)_       |              ✅ _(Aggi)_              |     ⬜ _(Pending)_     |        ⬜ _(Pending)_         |

**Confirmed So Far:** `8` tested · `9` staged diff reviews · `8` local V2 commits (`8de4406`, `38730e2`, `d98d676`, `a67af7f`, `386d548`, `7799a20`, `ae16686`, `de53d78`) · `7` confirmed push events (`38730e2`, `d98d676`, `a67af7f`, `386d548`, `7799a20`, `ae16686`, `de53d78` to `origin/v2-dev`)

**Badges:**

- **Earned:** 🔍 **Diff Detective** · 💾 **Clean Commit** · 🚀 **Launch Confirmed** · 🔥 **Hat Trick** _(4 changes have all three confirmed steps: `8de4406`, `38730e2`, `d98d676`, `7799a20`)_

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
- **Latest Local Milestone Commit:** `de53d78` — _"Complete V2 browser verification and screenshot evidence"_ (after `ae16686`)
- **GitHub Push Status:** `origin/v2-dev` matches local `de53d78`
- **Next Action:** Await approval to stage/commit `README.md` + Milestone #13 updates and begin Milestone #14 (final walkthrough and `v2-dev` → `main` pull request).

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
- [x] Add priority and due-date controls to task creation and editing, and display the new fields on task cards.
- [x] Add priority filtering, sorting, overdue highlighting, and all six dashboard counts. Verify these alongside search and status filtering.
- [x] Run the complete browser flow and capture required screenshots.
- [x] Update the README and verify local-only files are excluded from the submission.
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
  - **Evidence note:** All 7 `PUT` screenshot files were visually inspected by Aggi and confirm method, URL, request body, response JSON, and status code.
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
  - **Check #9 — Confirm one user cannot access another user's tasks (`PUT /api/tasks/19` as User B):** Passed (`404 Not Found`). Visually inspected [10-PUT-tasks-other-user-404.png](screenshots/api/10-PUT-tasks-other-user-404.png) shows `PUT http://localhost:3000/api/tasks/19` with JSON body `{"title": "Cross-user edit test", "status": "Pending"}` returning `404 Not Found` with `{"message": "Task not found."}`. The test record supplies the context that User B was signed in, User A owned task `19`, and Leo's User A recheck confirmed task `19`'s title and status were unchanged.
  - **Screenshot inspection note:** All 9 of 9 API checks in Section 6 of Somya Barolia's assignment have saved Postman screenshots in `screenshots/api/`, all visually inspected by Aggi (confirming method, URL, request body where applicable, response JSON, and HTTP status code), with manual Postman testing attributed to Leo.
- **Dashboard Priority & Due-Date UI & Date/Inline-Error Fix Evidence (Closed — Entries `#35`, `#36`, `#37`):**
  - **Files updated:** `public/dashboard.html`, `public/dashboard.js`, `public/style.css` (create form Priority/Due Date controls, inline edit Priority/Due Date controls sending explicit `null` when cleared, task-card priority badge + `Due: YYYY-MM-DD` / `No due date` display, and inline `role="alert"` save error feedback), and `server.js` (shared `isValidDateString()` helper using `new Date(0)` + `setUTCFullYear(year, month - 1, day)` for `0001`–`9999`).
  - **Aggi's automated checks:** `node --check server.js` passed (exit code `0`), `node --check public/dashboard.js` passed (exit code `0`), and `git diff --check` passed (exit code `0`).
  - **Leo's manual browser & Postman verification (all passed after `#37` fix):**
    - Original browser checklist passed: task creation, priority and due-date display, inline editing and Cancel, clearing a date, status changes and counts, form validation, search, filtering, and deletion (past dates accepted as valid input).
    - Post-fix inline edits saved `0099-01-15` and `0100-01-15`, persisted across page reload, and clearing a date also persisted.
    - Postman checks: `POST` accepted valid early leap date `0004-02-29`, rejected `0001-02-29`, `PUT` rejected `2026-02-30`, and follow-up `GET` confirmed the rejected update left the saved date intact.
    - Inline error feedback: saving an edit for a disposable task deleted in another tab returned `404`, displayed the error beside Save, and kept the inline editor open.
  - **Browser screenshot evidence:** No browser screenshots exist in `screenshots/` yet (pending capture in the later full browser-flow milestone).
- **Priority Filter & Task Sorting Evidence (Milestone #11 Partial — Verified & Staged):**
  - **Files updated:** `public/dashboard.html` (`#priority-filter` and `#sort-select` in `.controls-bar`) and `public/dashboard.js` (`renderTasks()` filtering by search, status, and priority, plus sorting via `compareCreationOrder()` using `created_at` + `id` tie-breaker, `due_date` ascending with undated last, and `PRIORITY_RANK`).
  - **Aggi's automated checks:** `node --check public/dashboard.js` passed (exit code `0`) and `git diff --check` passed (exit code `0`).
  - **Leo's manual browser verification (6/6 passed):**
    1. Default view (`All priorities`, `Newest first`) showed all tasks newest-first.
    2. Priority filter (`High`, `Medium`, `Low`, `All priorities`) filtered and restored correctly.
    3. Creation order (`Newest first` ↔ `Oldest first`) reversed task order as expected.
    4. Due-date order (`Due date – earliest first`) ordered dated tasks chronologically and placed undated tasks last.
    5. Priority order (`Priority – High to Low`) ordered `High` → `Medium` → `Low`.
    6. Combined controls (`java` search + `In Progress` + `High` + `Newest first` / `Oldest first`) preserved the matching subset in reversed order and restored the full list on reset.
  - **Browser screenshot evidence (visually inspected by Aggi):**
    - Section 9 **#21 (Search and filtering functionality)** & **#22 (Sorting functionality):** [21-22-search-filter-due-date-sort.png](screenshots/browser/21-22-search-filter-due-date-sort.png) (shows `java` search, `In Progress` status, `High` priority, and `Due date – earliest first` with `2026-12-19` above `2027-01-20`).
- **Overdue Highlighting & Six Summary Counts Evidence (Milestone #11 Final Part — Closed & Staged):**
  - **Files updated:** `public/dashboard.html` (`#high-priority-count`, `#overdue-count`), `public/dashboard.js` (`getLocalTodayDateString()`, `isTaskOverdue()`, `updateSummary()`, `createTaskElement()` overdue badge & highlight), and `public/style.css` (3x2 `.summary-grid`, `.summary-high-priority`, `.summary-overdue`, `.task-overdue`, `.overdue-badge`, `.task-date-overdue`).
  - **Aggi's automated checks:** `node --check public/dashboard.js` passed (exit code `0`) and `git diff --check` passed (exit code `0`).
  - **Leo's manual browser verification (all passed):**
    - Past-due open tasks show the `Overdue` badge and red highlighting; completed past-due tasks, tasks due today, and tasks without a due date are excluded from overdue highlighting and the `Overdue` count.
    - All six summary cards display accurate counts and refresh after add, edit, and delete, including status and priority updates.
    - Search, status, priority filtering, and all four sort options continue to work together.
  - **Browser screenshot evidence (visually inspected by Aggi):**
    - Section 9 **#16 (Dashboard with all summary cards):** [16-dashboard-all-summary-cards.png](screenshots/browser/16-dashboard-all-summary-cards.png) (shows all six summary cards: Total Tasks `13`, Pending `4`, In Progress `6`, Completed `3`, High Priority `6`, Overdue `3`).
    - Section 9 **#19 (Overdue task highlighting):** [19-overdue-task-highlighting.png](screenshots/browser/19-overdue-task-highlighting.png) (shows past-due open tasks with `Overdue` badge, red highlighting, and red due date, while completed past-due tasks are not highlighted).
- **Full Browser-Flow & Section 9 Evidence (Milestone #12 — Closed, Entry `#46`):**
  - **Leo's manual Section 7 browser verification (17/17 passed):**
    1. Registration succeeded and switched to Login.
    2. Duplicate registration was rejected with an already-registered email message.
    3. Valid login opened the dashboard and displayed the test account name.
    4. Incorrect password was rejected and the app stayed on Login.
    5. `Alpha study guide` appeared after creation.
    6. `Alpha` displayed `High` priority and `Beta` displayed `Low`.
    7. `Alpha` displayed the exact due date entered.
    8. `Beta`'s updated title appeared on the task card after saving.
    9. `Beta` displayed `Completed` and the `Completed` count increased by one.
    10. `Gamma` showed the `Overdue` badge and highlighting, and the `Overdue` count increased by one.
    11. Searching for `Alpha` showed only `Alpha`; clearing search restored `Beta` and `Gamma`.
    12. `Completed` status showed only `Beta`; resetting status to `All` restored `Alpha` and `Gamma`.
    13. `High` showed `Alpha`, `Medium` showed `Gamma`, and `Low` showed `Beta`; `All priorities` restored all three.
    14. All four sort orders matched; with search and `Pending` applied, newest/oldest reversed `Alpha` and `Gamma` while `Beta` stayed hidden.
    15. Deleting `Beta` removed it, left `Alpha` and `Gamma` visible, and decreased `Total Tasks` by one.
    16. Logout returned to the Login page.
    17. Opening the dashboard URL while signed out redirected to Login and displayed no task data.
  - **Section 9 screenshot inventory (new captures visually inspected by Aggi; no credentials exposed):**
    - **#14 Registration page:** [14-registration-page.png](screenshots/browser/14-registration-page.png)
    - **#15 Login page:** [15-login-page.png](screenshots/browser/15-login-page.png)
    - **#16 Dashboard with all summary cards:** [16-dashboard-all-summary-cards.png](screenshots/browser/16-dashboard-all-summary-cards.png)
    - **#17 Add Task form showing priority and due date:** [17-add-task-priority-and-due-date.png](screenshots/browser/17-add-task-priority-and-due-date.png)
    - **#18 Task cards showing different priorities:** [18-task-cards-different-priorities.png](screenshots/browser/18-task-cards-different-priorities.png)
    - **#19 Overdue task highlighting:** [19-overdue-task-highlighting.png](screenshots/browser/19-overdue-task-highlighting.png)
    - **#20 Task editing functionality:** [20-task-editing.png](screenshots/browser/20-task-editing.png)
    - **#21–#22 Search, filtering, and sorting:** [21-22-search-filter-due-date-sort.png](screenshots/browser/21-22-search-filter-due-date-sort.png)
    - **#23 Successful task deletion:** [23b-successful-task-deletion.png](screenshots/browser/23b-successful-task-deletion.png) (primary post-deletion list); supplemental confirmation popup: [23a-delete-confirmation.png](screenshots/browser/23a-delete-confirmation.png)
    - **#24 API testing screenshots:** Preserved under `screenshots/api/` (excluding untracked local `user-B-logged-in.png` and `User-A-task-19.png`).
    - **#25 Successful logout and login protection:** [25a-successful-logout.png](screenshots/browser/25a-successful-logout.png) and [25b-dashboard-access-after-logout.png](screenshots/browser/25b-dashboard-access-after-logout.png) (resulting Login page views; Leo's manual results establish logout vs. direct dashboard URL protection).
- **README & Submission Exclusions Audit (Milestone #13 — Closed, Entry `#48`):**
  - **README updates (`README.md`):** Updated project overview, implemented V2 features (priorities, due dates, overdue highlighting, search/filter/sort, six summary counts, validation), `Tasks` schema (`status`, `priority`, `due_date`), `/api/health` and task endpoints, `npm install` + `.env.example` setup, and `http://127.0.0.1:5500` / `http://127.0.0.1:3000` Live Server & CORS instructions. Verified by file inspection (`package.json`, `.env.example`, `server.js`, `public/auth.js`, `public/dashboard.js`); commands were not re-executed.
  - **Submission exclusions (`git ls-files` & `.gitignore`):** Confirmed `node_modules/`, `.env`, and `student_tasks.db` are untracked and excluded from Git; `.env.example` (placeholder values only), `package.json`, and `package-lock.json` are tracked.
  - **Screenshot tracking status:** All required Section 6/9 API screenshots and all required Section 9 browser screenshots (`14`, `15`, `16`, `17`, `18`, `19`, `20`, `21-22`, `23b`, `25a`, `25b`) are tracked in Git; `screenshots/api/user-B-logged-in.png` and `screenshots/api/User-A-task-19.png` remain untracked and outside the submission.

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
