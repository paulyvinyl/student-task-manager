require('dotenv').config();

const express = require('express');
const cors = require('cors');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const db = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Change the port here if VS Code Live Server opens on a different port
const FRONTEND_ORIGIN = 'http://127.0.0.1:5500';

// 1. CORS middleware: allow the Live Server frontend to send requests and cookies
app.use(
  cors({
    origin: FRONTEND_ORIGIN,
    credentials: true,
  })
);

// 2. JSON middleware: parse incoming JSON request bodies
app.use(express.json());

// 3. Session middleware: manage user login sessions with cookies
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: false,
    },
  })
);

// Health-check route to verify the backend server is running
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Student Task Manager backend server is running.',
  });
});

// User registration route
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // 1. Check that all required fields are provided
    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Name, email, and password are required.',
      });
    }

    // 2. Clean up name and email
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanName || !cleanEmail) {
      return res.status(400).json({
        message: 'Name and email cannot be empty.',
      });
    }

    // 3. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      return res.status(400).json({
        message: 'Please enter a valid email address.',
      });
    }

    // 4. Validate password length
    if (password.length < 8) {
      return res.status(400).json({
        message: 'Password must be at least 8 characters long.',
      });
    }

    // 5. Check if the email is already registered
    const existingUser = db
      .prepare('SELECT id FROM Users WHERE email = ?')
      .get(cleanEmail);

    if (existingUser) {
      return res.status(409).json({
        message: 'This email is already registered.',
      });
    }

    // 6. Hash the password before storing it
    const passwordHash = await bcrypt.hash(password, 10);

    // 7. Insert the new user using a parameterized SQL query
    const result = db
      .prepare('INSERT INTO Users (name, email, password_hash) VALUES (?, ?, ?)')
      .run(cleanName, cleanEmail, passwordHash);

    // 8. Return 201 Created without password or password_hash
    return res.status(201).json({
      message: 'User registered successfully.',
      user: {
        id: result.lastInsertRowid,
        name: cleanName,
        email: cleanEmail,
      },
    });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// User login route
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate that email and password are provided and are strings
    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      !email.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: 'Email and password are required.',
      });
    }

    // 2. Clean up email
    const cleanEmail = email.trim().toLowerCase();

    // 3. Find the user by email using a parameterized SQL query
    const user = db
      .prepare('SELECT id, name, email, password_hash FROM Users WHERE email = ?')
      .get(cleanEmail);

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    // 4. Compare entered password with the stored password_hash
    const isMatch = await bcrypt.compare(password, user.password_hash);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password.',
      });
    }

    // 5. Regenerate the session before storing userId
    req.session.regenerate((err) => {
      if (err) {
        console.error('Session regeneration error:', err);
        return res.status(500).json({
          message: 'Could not create login session.',
        });
      }

      req.session.userId = user.id;

      // 6. Return user info without password or password_hash
      return res.status(200).json({
        message: 'Login successful.',
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// User logout route
app.post('/api/logout', (req, res) => {
  const cookieOptions = {
    httpOnly: true,
    sameSite: 'lax',
    secure: false,
  };

  if (!req.session) {
    res.clearCookie('connect.sid', cookieOptions);
    return res.status(200).json({
      message: 'Logout successful.',
    });
  }

  req.session.destroy((err) => {
    if (err) {
      console.error('Logout error:', err);
      return res.status(500).json({
        message: 'Could not log out. Please try again.',
      });
    }

    res.clearCookie('connect.sid', cookieOptions);
    return res.status(200).json({
      message: 'Logout successful.',
    });
  });
});

// Get currently logged-in user route
app.get('/api/me', (req, res) => {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        message: 'Not logged in.',
      });
    }

    const user = db
      .prepare('SELECT id, name, email FROM Users WHERE id = ?')
      .get(req.session.userId);

    if (!user) {
      return res.status(401).json({
        message: 'User not found or not logged in.',
      });
    }

    return res.status(200).json({
      user,
    });
  } catch (error) {
    console.error('Error fetching current user:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// Get all tasks for the currently logged-in student
app.get('/api/tasks', (req, res) => {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        message: 'Not logged in.',
      });
    }

    // Fetch only tasks owned by the logged-in student, sorted newest first
    const tasks = db
      .prepare(
        'SELECT id, user_id, title, description, status, priority, due_date, created_at FROM Tasks WHERE user_id = ? ORDER BY created_at DESC, id DESC'
      )
      .all(req.session.userId);

    return res.status(200).json({
      tasks,
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// Create one or multiple tasks for the currently logged-in student
app.post('/api/tasks', (req, res) => {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        message: 'Not logged in.',
      });
    }

    const userId = req.session.userId;
    const isBulk = Array.isArray(req.body.tasks);

    if (isBulk && req.body.tasks.length === 0) {
      return res.status(400).json({
        message: 'Tasks array cannot be empty.',
      });
    }

    const rawTasks = isBulk ? req.body.tasks : [req.body];
    const cleanTasks = [];
    const allowedPriorities = ['Low', 'Medium', 'High'];

    const isValidDateString = (dateStr) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return false;
      }
      const [year, month, day] = dateStr.split('-').map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      );
    };

    for (let i = 0; i < rawTasks.length; i++) {
      const item = rawTasks[i];
      const prefix = isBulk ? `Task #${i + 1}: ` : '';

      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return res.status(400).json({
          message: `${prefix}Each task must be an object with a title.`,
        });
      }

      if (typeof item.title !== 'string' || !item.title.trim()) {
        return res.status(400).json({
          message: `${prefix}Every task must have a non-empty title.`,
        });
      }

      if (
        item.description !== undefined &&
        item.description !== null &&
        typeof item.description !== 'string'
      ) {
        return res.status(400).json({
          message: `${prefix}Task description must be a string.`,
        });
      }

      let priority = 'Medium';
      if (item.priority !== undefined) {
        if (
          typeof item.priority !== 'string' ||
          !allowedPriorities.includes(item.priority)
        ) {
          return res.status(400).json({
            message: `${prefix}Priority must be Low, Medium, or High.`,
          });
        }
        priority = item.priority;
      }

      let dueDate = null;
      if (item.due_date !== undefined && item.due_date !== null) {
        if (
          typeof item.due_date !== 'string' ||
          !isValidDateString(item.due_date)
        ) {
          return res.status(400).json({
            message: `${prefix}Due date must be a valid calendar date in YYYY-MM-DD format.`,
          });
        }
        dueDate = item.due_date;
      }

      cleanTasks.push({
        title: item.title.trim(),
        description:
          typeof item.description === 'string' ? item.description.trim() : null,
        priority,
        dueDate,
      });
    }

    const insertTask = db.prepare(
      'INSERT INTO Tasks (user_id, title, description, priority, due_date) VALUES (?, ?, ?, ?, ?)'
    );
    const getTaskById = db.prepare(
      'SELECT id, user_id, title, description, status, priority, due_date, created_at FROM Tasks WHERE id = ?'
    );

    if (isBulk) {
      const insertMany = db.transaction((tasksToInsert) => {
        const created = [];
        for (const task of tasksToInsert) {
          const result = insertTask.run(
            userId,
            task.title,
            task.description,
            task.priority,
            task.dueDate
          );
          created.push(getTaskById.get(result.lastInsertRowid));
        }
        return created;
      });

      const createdTasks = insertMany(cleanTasks);
      return res.status(201).json({
        message: 'Tasks created successfully.',
        tasks: createdTasks,
      });
    }

    const singleTask = cleanTasks[0];
    const result = insertTask.run(
      userId,
      singleTask.title,
      singleTask.description,
      singleTask.priority,
      singleTask.dueDate
    );
    const createdTask = getTaskById.get(result.lastInsertRowid);

    return res.status(201).json({
      message: 'Task created successfully.',
      task: createdTask,
    });
  } catch (error) {
    console.error('Error creating task:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// Update one task belonging to the currently logged-in student
app.put('/api/tasks/:id', (req, res) => {
  try {
    // 1. Check that the user is logged in
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        message: 'Not logged in.',
      });
    }

    // 2. Read and validate the task ID from the URL
    const taskId = Number(req.params.id);
    if (!Number.isInteger(taskId) || taskId <= 0) {
      return res.status(400).json({
        message: 'Task ID must be a valid positive integer.',
      });
    }

    const { title, description, status, priority, due_date } = req.body;

    // 3. Validate title, description, status, priority, and due_date
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({
        message: 'Title is required and cannot be empty.',
      });
    }

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== 'string'
    ) {
      return res.status(400).json({
        message: 'Description must be a string.',
      });
    }

    const allowedStatuses = ['Pending', 'In Progress', 'Completed'];
    if (typeof status !== 'string' || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Status must be one of: Pending, In Progress, or Completed.',
      });
    }

    const allowedPriorities = ['Low', 'Medium', 'High'];
    if (
      priority !== undefined &&
      (typeof priority !== 'string' || !allowedPriorities.includes(priority))
    ) {
      return res.status(400).json({
        message: 'Priority must be Low, Medium, or High.',
      });
    }

    const isValidDateString = (dateStr) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
        return false;
      }
      const [year, month, day] = dateStr.split('-').map(Number);
      const date = new Date(Date.UTC(year, month - 1, day));
      return (
        date.getUTCFullYear() === year &&
        date.getUTCMonth() === month - 1 &&
        date.getUTCDate() === day
      );
    };

    if (
      due_date !== undefined &&
      due_date !== null &&
      (typeof due_date !== 'string' || !isValidDateString(due_date))
    ) {
      return res.status(400).json({
        message: 'Due date must be a valid calendar date in YYYY-MM-DD format.',
      });
    }

    const cleanTitle = title.trim();
    const cleanDescription =
      typeof description === 'string' ? description.trim() : null;

    // 4. Check task exists and belongs to the logged-in user before updating
    const existingTask = db
      .prepare(
        'SELECT id, priority, due_date FROM Tasks WHERE id = ? AND user_id = ?'
      )
      .get(taskId, req.session.userId);

    if (!existingTask) {
      return res.status(404).json({
        message: 'Task not found.',
      });
    }

    // Preserve saved priority/due_date when omitted; clear due_date on explicit null
    const nextPriority =
      priority !== undefined ? priority : existingTask.priority;
    const nextDueDate =
      due_date === undefined
        ? existingTask.due_date
        : due_date === null
          ? null
          : due_date;

    // 5. Update only if the task exists AND belongs to the logged-in user
    const result = db
      .prepare(
        'UPDATE Tasks SET title = ?, description = ?, status = ?, priority = ?, due_date = ? WHERE id = ? AND user_id = ?'
      )
      .run(
        cleanTitle,
        cleanDescription,
        status,
        nextPriority,
        nextDueDate,
        taskId,
        req.session.userId
      );

    if (result.changes === 0) {
      return res.status(404).json({
        message: 'Task not found.',
      });
    }

    // 6. Fetch and return the updated task
    const updatedTask = db
      .prepare(
        'SELECT id, user_id, title, description, status, priority, due_date, created_at FROM Tasks WHERE id = ? AND user_id = ?'
      )
      .get(taskId, req.session.userId);

    return res.status(200).json({
      message: 'Task updated successfully.',
      task: updatedTask,
    });
  } catch (error) {
    console.error('Error updating task:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// Delete one task belonging to the currently logged-in student
app.delete('/api/tasks/:id', (req, res) => {
  try {
    // 1. Check that the user is logged in
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        message: 'Not logged in.',
      });
    }

    // 2. Read and validate the task ID from the URL
    const taskId = Number(req.params.id);
    if (!Number.isInteger(taskId) || taskId <= 0) {
      return res.status(400).json({
        message: 'Task ID must be a valid positive integer.',
      });
    }

    // 3. Delete only if the task exists AND belongs to the logged-in user
    const result = db
      .prepare('DELETE FROM Tasks WHERE id = ? AND user_id = ?')
      .run(taskId, req.session.userId);

    if (result.changes === 0) {
      return res.status(404).json({
        message: 'Task not found.',
      });
    }

    return res.status(200).json({
      message: 'Task deleted successfully.',
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    return res.status(500).json({
      message: 'An unexpected server error occurred.',
    });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
