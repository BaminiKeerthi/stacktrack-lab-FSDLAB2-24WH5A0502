// API Configuration
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

// Helper function to handle API responses
async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`API Error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

// Get all tasks
export async function getTasks() {
  const response = await fetch(`${API_BASE_URL}/api/tasks`);
  return handleResponse(response);
}

// Get task by ID
export async function getTaskById(taskId) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`);
  return handleResponse(response);
}

// Create a new task
export async function createTask(taskData) {
  const response = await fetch(`${API_BASE_URL}/api/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });
  return handleResponse(response);
}

// Update a task
export async function updateTask(taskId, taskData) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(taskData),
  });
  return handleResponse(response);
}

// Delete a task
export async function deleteTask(taskId) {
  const response = await fetch(`${API_BASE_URL}/api/tasks/${taskId}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  return handleResponse(response);
}

