# Student Task Manager

A full-stack web application where students can register, log in, and manage their personal tasks with priorities, due dates, overdue highlighting, search, filtering, sorting, and live dashboard summary counts.

---

## Implemented Features (V2)

- **User Authentication:** Register a new account, log in, and log out securely with `bcryptjs` password hashing and `express-session` cookies.
- **Protected Dashboard:** Restricts `dashboard.html` and `/api/tasks` routes to authenticated sessions.
- **Task Management:** Create (single or bulk via API), view, edit, and delete personal tasks with strict per-user ownership checks.
- **Task Priorities & Due Dates:** Assign `Low`, `Medium` (default), or `High` priority and optional `YYYY-MM-DD` due dates when creating or editing tasks, and clear saved due dates explicitly.
- **Overdue Highlighting:** Automatically highlights past-due open tasks (where `due_date` is before today and `status !== 'Completed'`) with an `Overdue` badge and visual accent.
- **Search, Filter & Sort:** Live keyword search, status filter (`Pending`, `In Progress`, `Completed`), priority filter (`Low`, `Medium`, `High`), and four sort options (`Newest first`, `Oldest first`, `Due date – earliest first`, `Priority – High to Low`).
- **Six Dashboard Summary Counts:** Live cards for `Total Tasks`, `Pending`, `In Progress`, `Completed`, `High Priority`, and `Overdue`.
- **Validation & Error Feedback:** Validates required titles, allowed statuses/priorities, real calendar dates (`0001`–`9999`), transactional bulk `POST` inserts, and inline edit error banners.

---

## Technology Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Database:** SQLite with `better-sqlite3`
- **Authentication:** `bcryptjs` (password hashing) and `express-session` (session management)
- **Configuration:** `dotenv`
- **CORS:** `cors`
- **Tools:** Antigravity, Git, and GitHub

---

## Project Structure

All frontend files live directly inside the `public/` folder.

```text
student-task-manager/
├── public/
│   ├── index.html
│   ├── dashboard.html
│   ├── style.css
│   ├── auth.js
│   └── dashboard.js
├── db.js
├── server.js
├── .env
├── .env.example
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

---

## Database Design

The application uses SQLite with two tables:

### `Users`

| Column          | Type / Key  | Description                                  |
| :-------------- | :---------- | :------------------------------------------- |
| `id`            | Primary Key | Unique identifier for each student           |
| `name`          | Text        | Student's full name                          |
| `email`         | Text        | Student's email address                      |
| `password_hash` | Text        | Hashed password (never stored in plain text) |

### `Tasks`

| Column        | Type / Key  | Description                                                      |
| :------------ | :---------- | :--------------------------------------------------------------- |
| `id`          | Primary Key | Unique identifier for each task                                  |
| `user_id`     | Foreign Key | References `Users.id`                                            |
| `title`       | Text        | Short title of the task                                          |
| `description` | Text        | Details about the task (optional)                                |
| `status`      | Text        | Task status (`Pending`, `In Progress`, or `Completed`)           |
| `priority`    | Text        | Task priority (`Low`, `Medium`, or `High`; default `Medium`)     |
| `due_date`    | Text        | Optional calendar due date in `YYYY-MM-DD` format (`NULL` if unset) |
| `created_at`  | Timestamp   | Date and time when the task was created                          |

### Relationships & Access Control

- **One-to-Many:** One user can have many tasks (`Users.id` -> `Tasks.user_id`).
- **Task Ownership:** Users can only view, edit, or delete their own tasks. The backend uses the active logged-in session to verify task ownership on every request.

---

## Application Workflow

1. **Register:** A student opens `index.html` and creates an account with their name, email, and password.
2. **Log In:** The student logs in with their email and password. The server verifies the password and creates a user session.
3. **Access Dashboard:** The student is redirected to `dashboard.html`, which checks the active session via the backend. Unauthenticated visitors are sent back to `index.html`.
4. **Manage Tasks:** On the dashboard, the student can add new tasks, view task summaries, search/filter tasks, edit details, mark tasks as pending or completed, or delete tasks.
5. **Log Out:** The student clicks log out, which destroys the session on the server and returns them to `index.html`.

---

## API Endpoints

| Method   | Endpoint         | Purpose                                                                 |
| :------- | :--------------- | :---------------------------------------------------------------------- |
| `GET`    | `/api/health`    | Health check confirming the Express server is running                   |
| `POST`   | `/api/register`  | Register a new student account                                          |
| `POST`   | `/api/login`     | Authenticate a student and start a session                              |
| `POST`   | `/api/logout`    | End the current session and log the student out                         |
| `GET`    | `/api/me`        | Get the currently logged-in student's info                              |
| `GET`    | `/api/tasks`     | Fetch all tasks belonging to the logged-in student (newest first)       |
| `POST`   | `/api/tasks`     | Create one task or bulk-create `{ tasks: [...] }` atomically            |
| `PUT`    | `/api/tasks/:id` | Update a task (preserves omitted `priority`/`due_date`; `null` clears)  |
| `DELETE` | `/api/tasks/:id` | Delete a task (ownership verified)                                      |

---

## Environment Variables

Create a `.env` file in the root folder (use `.env.example` as a reference) and add the following variables:

```env
PORT=3000
SESSION_SECRET=your_secret_key_here
```

- `PORT`: The port number where the Express backend runs (`3000`).
- `SESSION_SECRET`: A secret string used by `express-session` to sign session cookies.

> **Note:** Never commit `.env` to GitHub. Keep `.env` listed in `.gitignore`.

---

## Installation & Running the Project

### 1. Install Dependencies

Run in the `student-task-manager/` root directory:

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and set your local values (do not commit `.env`):

```env
PORT=3000
SESSION_SECRET=<your_secret_key_here>
```

### 3. Start the Backend Server

Start the Express server with:

```bash
node server.js
```

The backend listens on `http://localhost:3000` (and `http://127.0.0.1:3000`, which `public/auth.js` and `public/dashboard.js` call via `API_BASE_URL`).

### 4. Run the Frontend (Live Server)

- Open `public/index.html` using the **Live Server** extension in VS Code.
- **Local URLs:**
  - Login / Registration: `http://127.0.0.1:5500/public/index.html`
  - Dashboard: `http://127.0.0.1:5500/public/dashboard.html`
- **CORS Origin:** `server.js` configures `FRONTEND_ORIGIN = 'http://127.0.0.1:5500'` with `credentials: true`. If Live Server runs on a different port or host, update `FRONTEND_ORIGIN` in `server.js` to match.

---

## Git and GitHub Workflow

1. **Check status:**
   ```bash
   git status
   ```
2. **Stage changes:**
   ```bash
   git add .
   ```
3. **Commit changes with a clear message:**
   ```bash
   git commit -m "Describe your change here"
   ```
4. **Push to GitHub:**
   ```bash
   git push origin main
   ```

---

## Development Phases

1. **Phase 1 – Project Setup:** Initialize npm, install packages, configure `.env` and `.gitignore`, and set up `server.js` and `db.js`.
2. **Phase 2 – Authentication:** Build `/api/register`, `/api/login`, `/api/logout`, and `/api/me` with `bcryptjs` and `express-session`, plus the UI in `index.html` and `auth.js`.
3. **Phase 3 – Task Management:** Build `/api/tasks` CRUD endpoints with session-based ownership checks, plus the UI in `dashboard.html` and `dashboard.js`.
4. **Phase 4 – Search, Filter & Summary:** Add task filtering, keyword search, and summary counts on the dashboard.
5. **Phase 5 – Testing & Polish:** Verify all flows, fix bugs, and update documentation.

---

## Testing Checklist

- [ ] New user can register and duplicate emails are rejected
- [ ] Registered user can log in with correct credentials and fails with wrong credentials
- [ ] Unauthenticated users cannot access `dashboard.html` or `/api/tasks`
- [ ] Logged-in user can create, view, edit, and delete their own tasks
- [ ] Users cannot view, edit, or delete another user's tasks
- [ ] Task status toggles cleanly between `pending` and `completed`
- [ ] Search and filter update the displayed task list accurately
- [ ] Dashboard summary counts match the user's tasks
- [ ] Logging out clears the session and blocks further protected requests
- [ ] CORS works properly between the backend and the active Live Server origin
