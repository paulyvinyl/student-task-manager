const API_BASE_URL = 'http://127.0.0.1:3000'; 

// Grab elements from index.html
const showLoginBtn = document.getElementById('show-login-btn');
const showRegisterBtn = document.getElementById('show-register-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const authMessage = document.getElementById('auth-message');

// Display a success or error message inside #auth-message
function showMessage(text, type) {
  authMessage.textContent = text;
  authMessage.classList.remove('hidden', 'success', 'error');
  authMessage.classList.add(type);
}

function clearMessage() {
  authMessage.textContent = '';
  authMessage.classList.add('hidden');
  authMessage.classList.remove('success', 'error');
}

// Switch between Login and Registration tabs
function switchToLogin(keepMessage = false) {
  loginForm.classList.remove('hidden');
  registerForm.classList.add('hidden');

  showLoginBtn.classList.add('active');
  showLoginBtn.setAttribute('aria-selected', 'true');

  showRegisterBtn.classList.remove('active');
  showRegisterBtn.setAttribute('aria-selected', 'false');

  if (!keepMessage) {
    clearMessage();
  }
}

function switchToRegister() {
  registerForm.classList.remove('hidden');
  loginForm.classList.add('hidden');

  showRegisterBtn.classList.add('active');
  showRegisterBtn.setAttribute('aria-selected', 'true');

  showLoginBtn.classList.remove('active');
  showLoginBtn.setAttribute('aria-selected', 'false');

  clearMessage();
}

showLoginBtn.addEventListener('click', () => switchToLogin(false));
showRegisterBtn.addEventListener('click', switchToRegister);

// Handle Registration Form Submission
registerForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();

  const name = document.getElementById('register-name').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const password = document.getElementById('register-password').value;

  try {
    const response = await fetch(`${API_BASE_URL}/api/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ name, email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Registration failed.', 'error');
      return;
    }

    registerForm.reset();
    showMessage(
      data.message || 'Registration successful. Please log in.',
      'success'
    );
    switchToLogin(true);
  } catch (error) {
    console.error('Registration network error:', error);
    showMessage(
      'Unable to connect to the server. Please make sure the backend is running.',
      'error'
    );
  }
});

// Handle Login Form Submission
loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();

  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;

  try {
    const response = await fetch(`${API_BASE_URL}/api/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Login failed.', 'error');
      return;
    }

    // Redirect to dashboard after successful login
    window.location.href = 'dashboard.html';
  } catch (error) {
    console.error('Login network error:', error);
    showMessage(
      'Unable to connect to the server. Please make sure the backend is running.',
      'error'
    );
  }
});
