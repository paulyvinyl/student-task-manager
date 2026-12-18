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

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
