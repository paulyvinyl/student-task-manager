# Prompt Chain History

## #1 Create SQLite database setup in db.js

Act as an experienced Node.js developer.

We are building a beginner-friendly Student Task Manager using Node.js and SQLite.

First, read our README.md to understand the project requirements and database design.

Task

Create the code for `db.js` in the project root.

Requirements

1. Use CommonJS (`require`) syntax.
2. Use the installed `better-sqlite3` package.
3. Create or open a SQLite database named `student_tasks.db` in the project root.
4. Use `path.join(__dirname, ...)` so the database path does not depend on where the terminal command is executed.
5. Create these two tables using `CREATE TABLE IF NOT EXISTS`.

Users table:
- id: INTEGER PRIMARY KEY AUTOINCREMENT
- name: TEXT NOT NULL
- email: TEXT NOT NULL UNIQUE
- password_hash: TEXT NOT NULL

Tasks table:
- id: INTEGER PRIMARY KEY AUTOINCREMENT
- user_id: INTEGER NOT NULL, foreign key referencing Users(id)
- title: TEXT NOT NULL
- description: TEXT
- status: TEXT NOT NULL DEFAULT 'Pending'
- created_at: DATETIME DEFAULT CURRENT_TIMESTAMP

6. Enable foreign key enforcement using SQLite PRAGMA.
7. Export the database connection using `module.exports`.
8. Add simple console messages confirming that the database connection and table setup were successful.

Important instructions

- Modify only `db.js`.
- Do not modify any other project files.
- Do not create APIs, login or registration functionality.
- Do not add extra tables, columns or packages.
- Keep the code simple and beginner-friendly.
- Use the same basic JavaScript concepts we have learned in class.
- Do not use unnecessary advanced patterns or complicated abstractions.

After generating the file, explain the code section by section, including the database connection, SQL table creation, primary key, foreign key, PRAGMA and module.exports.

Stop after completing `db.js`. Do not start the next file.

---

## #2 Create Express backend server setup in server.js

Act as an experienced Node.js and Express developer.

We are building a beginner-friendly Student Task Manager application.

First, read our README.md and existing db.js to understand the project structure and database design.

Create the backend server code in server.js.

Requirements:

1. Use CommonJS (require) syntax.
2. Load environment variables using dotenv.
3. Import Express, CORS, express-session and our existing db.js.
4. Create an Express application.
5. Configure express.json() middleware to read JSON request bodies.
6. Configure CORS to allow our frontend running through VS Code Live Server to communicate with the backend. Allow credentials because we will use sessions.
7. Use the actual Live Server origin for the CORS configuration. Add a clearly marked constant so we can easily change the port if Live Server uses a different port.
8. Configure express-session with:
   - A secret loaded from process.env.SESSION_SECRET.
   - httpOnly: true
   - sameSite: "lax"
   - secure: false for our local HTTP development environment.
9. Add a simple GET route at /api/health that returns a JSON response confirming that the backend server is running.
10. Start the server using the PORT value from the .env file, with 3000 as the default port.
11. Display a simple console message showing the server URL when it starts.

Important:

- Configure middleware in the correct order, before the API routes.
- Use the existing db.js connection. Do not create another database connection.
- Do not create registration, login, logout, session-check or task CRUD APIs yet.
- Do not modify db.js or any other existing files.
- Do not add extra packages, tables, columns or features.
- Keep the code simple and beginner-friendly.
- Do not use unnecessary advanced patterns or complicated abstractions.

After generating server.js, explain the code section by section in simple language, including Express, dotenv, the database connection, JSON middleware, CORS, sessions and the health-check route.

Stop after completing server.js. Do not start the next file.

---

## #3 Add user registration API to server.js

We are continuing our Student Task Manager project.

Read the existing README.md, db.js and server.js before making changes.

Task: Add a user registration API to our existing server.js.

Requirements:

1. Use the existing Express application and existing database connection.
2. Import the already-installed bcryptjs package.
3. Create a POST API endpoint: /api/register.
4. The API should receive name, email and password from the request body.
5. Validate that all three fields are provided.
6. Remove unnecessary spaces from the name and email, and convert the email to lowercase.
7. Validate the email format.
8. Require a password of at least 8 characters.
9. Check whether the email already exists in the users table. If it exists, return an appropriate error response.
10. Hash the password using bcryptjs before storing it.
11. Insert the name, email and hashed password into the existing users table using a parameterized SQL query with db.prepare().
12. Never store or return the original password or password_hash in the API response.
13. Return appropriate HTTP status codes:
    - 201 for successful registration.
    - 400 for invalid or missing input.
    - 409 if the email is already registered.
    - 500 for unexpected server errors.
14. Return clear JSON responses with a message indicating success or failure.
15. Use async/await for password hashing where appropriate. Remember that better-sqlite3 database queries are synchronous.

Important:

- Add the registration API to the existing server.js.
- Do not create another Express application or another database connection.
- Preserve the existing health-check API, middleware, CORS and session configuration.
- Do not modify db.js or any other files.
- Do not create login, logout, session-check or task APIs yet.
- Do not add extra packages, tables or columns.
- Keep the code simple and beginner-friendly.

After generating the code, explain the registration API section by section, including request.body, validation, duplicate email checking, bcrypt password hashing, parameterized SQL queries and HTTP status codes.

Stop after implementing registration. Do not start the next API.

---

## #4 Provide registration API test commands

Review my existing registration API (POST /api/register).

Give me the shortest working test commands for Windows PowerShell and macOS/Linux using:

Windows: Invoke-RestMethod
macOS/Linux: curl

Use sample data: Alice, alice@example.com, Alice123.

Explain how to run the commands and show the expected success response.

Do not modify any files or APIs.

---

## #5 Add user login API to server.js

We are continuing our Student Task Manager project.

Read the existing README.md, db.js and server.js before making changes.

Task: Add a user login API to our existing server.js.

Requirements:

1. Create a POST API endpoint: /api/login.
2. Receive email and password from req.body.
3. Validate that both fields are provided and are strings.
4. Remove unnecessary spaces from the email and convert it to lowercase.
5. Find the user in the existing users table using a parameterized SQL query with db.prepare().
6. If the user does not exist, return HTTP 401 with a clear message.
7. Use bcrypt.compare() to verify the entered password against the stored password_hash.
8. If the password is incorrect, return HTTP 401 with a clear message.
9. If the credentials are correct:
   - Regenerate the session before creating the authenticated session.
   - Store the user's ID in req.session.userId.
   - Return a successful JSON response containing the user's id, name and email.
   - Never return the password or password_hash.
10. Use appropriate error handling and HTTP status codes.
11. Keep the code beginner-friendly and easy to understand.

Important:

- Use the existing Express application, database connection, bcrypt import and session middleware.
- Do not create another Express application or database connection.
- Preserve the existing health-check and registration APIs.
- Do not modify db.js or any other files.
- Do not create logout, session-check or task APIs yet.
- Do not install additional packages.
- Use async/await where appropriate.
- Remember that better-sqlite3 database queries are synchronous.

After generating the code, explain the login API section by section, especially bcrypt.compare(), session regeneration, req.session.userId and the response.

Stop after implementing the login API. Do not start the next API.

---

## #6 Export verbatim prompt chain history markdown file

can you make a prompt chain history md file with all the prompts from this chat in chronilogical order, verbatim with no changes exactly as written. you may add a number starting at #1 followed by  a <10 word name fore each prompt that says what the prompts objective is, then the exact prompt. all in one downloadable md file and the contents displayed in a code block.


---

## #7 Add user logout API to server.js

We are continuing our Student Task Manager project.

Read the existing README.md first, then inspect
db.js and server.js before making changes.

The health-check, registration and login APIs
have already been implemented and manually
tested successfully using Postman and a browser.

Task: Add a user logout API to our existing
server.js.

Requirements:

1. Create a POST API endpoint: /api/logout.

2. Use the existing Express application and
   express-session middleware.

3. Inspect the existing session configuration
   and login implementation to confirm how
   authenticated users are identified and
   how the session cookie is configured.

4. Destroy the current session using
   req.session.destroy().

5. Handle session destruction asynchronously
   using its callback. Do not send a successful
   response until session destruction has
   completed successfully.

6. After successful session destruction,
   clear the session cookie using res.clearCookie()
   with the correct cookie name and matching
   applicable cookie options from the existing
   session configuration. Do not supply expires
   or maxAge when clearing the cookie.

7. Return HTTP 200 with a clear JSON success
   message when logout is successful.

   Example:
   {
     "message": "Logout successful"
   }

8. If the user is already logged out, handle
   the request gracefully and return HTTP 200
   without creating an authenticated session.
   Clear any remaining session cookie.

9. If session destruction fails, return
   HTTP 500 with a clear JSON error message.
   Do not expose internal server error details
   to the client.

10. Do not delete or modify any user accounts,
    passwords or tasks in the SQLite database.

Important:

- Modify only server.js and prompt-chain-history.md.
- Use the existing CommonJS syntax.
- Preserve the existing health-check,
  registration and login APIs.
- Preserve the existing middleware, CORS,
  database connection and session configuration.
- Do not create another Express application,
  database connection or session middleware.
- Do not install additional packages.
- Do not create the /api/me endpoint or any
  task management APIs yet.
- Do not modify db.js, README.md or any other files.
  prompt-chain-history.md or any other files.
- Do not perform Git operations or deployment.
- Keep the code simple and beginner-friendly.
- Avoid unnecessary advanced patterns or
  complicated abstractions.
- If the existing implementation conflicts
  with these requirements and would require
  changes outside the authorized scope, stop
  and explain the conflict before editing.

After implementing the code:

1. Show the complete new logout API section
   and explain where it was added in server.js.

2. Explain the code section by section in
   beginner-friendly language, especially:

   - req.session
   - req.session.destroy()
   - Why a callback is used
   - res.clearCookie()
   - The difference between a server-side
     session and a browser session cookie
   - HTTP status codes and JSON responses
   - Why logging out does not delete the
     user's database account

3. Confirm which files were modified and
   whether any existing functionality was
   changed.

4. Clearly distinguish any checks actually
   performed from functionality that still
   requires manual testing.
Prompt Chain Documentation:

After completing the authorized task, append
this entire prompt verbatim to the existing
prompt-chain-history.md file.

- Read the existing file first.
- Continue the existing chronological numbering.
- Follow the existing Markdown formatting.
- Add a descriptive heading of fewer than
  10 words summarizing this prompt's objective.
- Preserve the complete prompt exactly as
  submitted, including these documentation
  instructions and the final stop instruction.
- Do not summarize, paraphrase, correct or
  omit any part of the prompt.
- Do not include your response, generated
  code or implementation report.
- Do not modify or remove previous entries.
- Do not duplicate an existing identical entry.
- Verify that the appended prompt matches
  the original prompt verbatim.
- Confirm the entry number and heading in
  your completion report.
Stop after implementing and explaining the
logout API. Do not start the next API.
