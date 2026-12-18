const API_BASE_URL = 'http://127.0.0.1:3000'; 

// Grab elements from dashboard.html
const userNameEl = document.getElementById('user-name');
const logoutBtn = document.getElementById('logout-btn');
const dashboardMessage = document.getElementById('dashboard-message');

const totalCountEl = document.getElementById('total-count');
const pendingCountEl = document.getElementById('pending-count');
const inProgressCountEl = document.getElementById('in-progress-count');
const completedCountEl = document.getElementById('completed-count');

const taskForm = document.getElementById('task-form');
const taskTitleInput = document.getElementById('task-title');
const taskDescriptionInput = document.getElementById('task-description');

const searchInput = document.getElementById('search-input');
const statusFilter = document.getElementById('status-filter');
const taskListEl = document.getElementById('task-list');

// Store tasks in memory so search and filter work without extra API calls
let allTasks = [];

// Show a temporary feedback banner on the dashboard
function showMessage(text, type) {
  dashboardMessage.textContent = text;
  dashboardMessage.classList.remove('hidden', 'success', 'error');
  dashboardMessage.classList.add(type);
}

function clearMessage() {
  dashboardMessage.textContent = '';
  dashboardMessage.classList.add('hidden');
  dashboardMessage.classList.remove('success', 'error');
}

// Map task status to the matching CSS badge class
function getStatusClass(status) {
  if (status === 'Completed') {
    return 'status-completed';
  }
  if (status === 'In Progress') {
    return 'status-in-progress';
  }
  return 'status-pending';
}

// Update the four summary cards
function updateSummary(tasks) {
  const total = tasks.length;
  const pending = tasks.filter((task) => task.status === 'Pending').length;
  const inProgress = tasks.filter(
    (task) => task.status === 'In Progress'
  ).length;
  const completed = tasks.filter((task) => task.status === 'Completed').length;

  totalCountEl.textContent = total;
  pendingCountEl.textContent = pending;
  inProgressCountEl.textContent = inProgress;
  completedCountEl.textContent = completed;
}

// Build a single task card using safe DOM methods (no innerHTML)
function createTaskElement(task) {
  const item = document.createElement('article');
  item.className = 'task-item';

  const content = document.createElement('div');
  content.className = 'task-content';

  const topRow = document.createElement('div');
  topRow.className = 'task-top';

  const titleEl = document.createElement('h3');
  titleEl.className = 'task-title';
  titleEl.textContent = task.title;

  const statusBadge = document.createElement('span');
  statusBadge.className = `status-badge ${getStatusClass(task.status)}`;
  statusBadge.textContent = task.status;

  topRow.appendChild(titleEl);
  topRow.appendChild(statusBadge);
  content.appendChild(topRow);

  if (task.description) {
    const descEl = document.createElement('p');
    descEl.className = 'task-description';
    descEl.textContent = task.description;
    content.appendChild(descEl);
  }

  const dateEl = document.createElement('p');
  dateEl.className = 'task-date';
  dateEl.textContent = `Created: ${task.created_at}`;
  content.appendChild(dateEl);

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const editBtn = document.createElement('button');
  editBtn.type = 'button';
  editBtn.className = 'btn btn-secondary btn-small';
  editBtn.textContent = 'Edit';
  editBtn.addEventListener('click', () => openEditMode(item, task));

  const deleteBtn = document.createElement('button');
  deleteBtn.type = 'button';
  deleteBtn.className = 'btn btn-danger btn-small';
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => handleDeleteTask(task.id));

  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  item.appendChild(content);
  item.appendChild(actions);

  return item;
}

// Replace a task card with an inline edit form for title, description, and status
function openEditMode(taskItemEl, task) {
  taskItemEl.replaceChildren();

  const editForm = document.createElement('form');
  editForm.className = 'task-content';

  const titleGroup = document.createElement('div');
  titleGroup.className = 'form-group';
  const titleLabel = document.createElement('label');
  titleLabel.textContent = 'Title';
  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.value = task.title;
  titleInput.required = true;
  titleGroup.appendChild(titleLabel);
  titleGroup.appendChild(titleInput);

  const descGroup = document.createElement('div');
  descGroup.className = 'form-group';
  const descLabel = document.createElement('label');
  descLabel.textContent = 'Description';
  const descInput = document.createElement('textarea');
  descInput.rows = 2;
  descInput.value = task.description || '';
  descGroup.appendChild(descLabel);
  descGroup.appendChild(descInput);

  const statusGroup = document.createElement('div');
  statusGroup.className = 'form-group';
  const statusLabel = document.createElement('label');
  statusLabel.textContent = 'Status';
  const statusSelect = document.createElement('select');
  ['Pending', 'In Progress', 'Completed'].forEach((statusOption) => {
    const option = document.createElement('option');
    option.value = statusOption;
    option.textContent = statusOption;
    if (task.status === statusOption) {
      option.selected = true;
    }
    statusSelect.appendChild(option);
  });
  statusGroup.appendChild(statusLabel);
  statusGroup.appendChild(statusSelect);

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const saveBtn = document.createElement('button');
  saveBtn.type = 'submit';
  saveBtn.className = 'btn btn-primary btn-small';
  saveBtn.textContent = 'Save';

  const cancelBtn = document.createElement('button');
  cancelBtn.type = 'button';
  cancelBtn.className = 'btn btn-secondary btn-small';
  cancelBtn.textContent = 'Cancel';
  cancelBtn.addEventListener('click', () => renderTasks());

  actions.appendChild(saveBtn);
  actions.appendChild(cancelBtn);

  editForm.appendChild(titleGroup);
  editForm.appendChild(descGroup);
  editForm.appendChild(statusGroup);
  editForm.appendChild(actions);

  editForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearMessage();

    await handleUpdateTask(task.id, {
      title: titleInput.value.trim(),
      description: descInput.value.trim(),
      status: statusSelect.value,
    });
  });

  taskItemEl.appendChild(editForm);
}

// Render tasks after applying both search and status filters
function renderTasks() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;

  const filteredTasks = allTasks.filter((task) => {
    const matchesStatus =
      selectedStatus === 'All' || task.status === selectedStatus;
    const titleMatch = task.title.toLowerCase().includes(searchTerm);
    const descMatch = (task.description || '')
      .toLowerCase()
      .includes(searchTerm);
    const matchesSearch = !searchTerm || titleMatch || descMatch;

    return matchesStatus && matchesSearch;
  });

  taskListEl.replaceChildren();

  if (filteredTasks.length === 0) {
    const emptyEl = document.createElement('p');
    emptyEl.id = 'empty-state';
    emptyEl.className = 'empty-state';
    emptyEl.textContent =
      allTasks.length === 0
        ? 'No tasks yet. Add your first task above!'
        : 'No tasks match your search or filter.';
    taskListEl.appendChild(emptyEl);
    return;
  }

  filteredTasks.forEach((task) => {
    taskListEl.appendChild(createTaskElement(task));
  });
}

// 1. Check login session via GET /api/me
async function checkSession() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/me`, {
      method: 'GET',
      credentials: 'include',
    });

    if (response.status === 401 || !response.ok) {
      window.location.href = 'index.html';
      return false;
    }

    const data = await response.json();
    userNameEl.textContent = data.user.name;
    return true;
  } catch (error) {
    console.error('Session check error:', error);
    showMessage('Unable to verify login session with the server.', 'error');
    return false;
  }
}

// 2. Load all tasks via GET /api/tasks
async function loadTasks() {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tasks`, {
      method: 'GET',
      credentials: 'include',
    });

    if (response.status === 401) {
      window.location.href = 'index.html';
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Failed to load tasks.', 'error');
      return;
    }

    allTasks = data.tasks || [];
    updateSummary(allTasks);
    renderTasks();
  } catch (error) {
    console.error('Load tasks error:', error);
    showMessage('Unable to load tasks from the server.', 'error');
  }
}

// 3. Add a new task via POST /api/tasks
taskForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  clearMessage();

  const title = taskTitleInput.value.trim();
  const description = taskDescriptionInput.value.trim();

  if (!title) {
    showMessage('Please enter a task title.', 'error');
    return;
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify({ title, description }),
    });

    if (response.status === 401) {
      window.location.href = 'index.html';
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Failed to add task.', 'error');
      return;
    }

    taskForm.reset();
    showMessage(data.message || 'Task added successfully.', 'success');
    await loadTasks();
  } catch (error) {
    console.error('Add task error:', error);
    showMessage('Unable to connect to the server to add task.', 'error');
  }
});

// 4. Update a task via PUT /api/tasks/:id
async function handleUpdateTask(taskId, updatedData) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(updatedData),
    });

    if (response.status === 401) {
      window.location.href = 'index.html';
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Failed to update task.', 'error');
      return;
    }

    showMessage(data.message || 'Task updated successfully.', 'success');
    await loadTasks();
  } catch (error) {
    console.error('Update task error:', error);
    showMessage('Unable to connect to the server to update task.', 'error');
  }
}

// 5. Delete a task via DELETE /api/tasks/:id
async function handleDeleteTask(taskId) {
  const confirmed = window.confirm(
    'Are you sure you want to delete this task?'
  );
  if (!confirmed) {
    return;
  }

  clearMessage();

  try {
    const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
      method: 'DELETE',
      credentials: 'include',
    });

    if (response.status === 401) {
      window.location.href = 'index.html';
      return;
    }

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Failed to delete task.', 'error');
      return;
    }

    showMessage(data.message || 'Task deleted successfully.', 'success');
    await loadTasks();
  } catch (error) {
    console.error('Delete task error:', error);
    showMessage('Unable to connect to the server to delete task.', 'error');
  }
}

// 6. Search and status filter listeners
searchInput.addEventListener('input', renderTasks);
statusFilter.addEventListener('change', renderTasks);

// 7. Logout via POST /api/logout
logoutBtn.addEventListener('click', async () => {
  clearMessage();

  try {
    const response = await fetch(`${API_BASE_URL}/api/logout`, {
      method: 'POST',
      credentials: 'include',
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || 'Logout failed.', 'error');
      return;
    }

    window.location.href = 'index.html';
  } catch (error) {
    console.error('Logout error:', error);
    showMessage('Unable to connect to the server to log out.', 'error');
  }
});

// Initialize dashboard on page load
document.addEventListener('DOMContentLoaded', async () => {
  const isLoggedIn = await checkSession();
  if (isLoggedIn) {
    await loadTasks();
  }
});
