import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getTasks, deleteTask } from '../api/client';
import '../styles/TasksPage.css';

function TasksPage() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      setLoading(true);
      setError(null);
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error loading tasks:', err);
      setError(`Unable to load tasks. ${err.message}`);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(taskId) {
    try {
      setTasks((prevTasks) => 
        prevTasks.filter((task) => (task.id || task._id) !== taskId)
      );
      await deleteTask(taskId);
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Unable to delete the task. Please try again.');
      loadTasks();
    }
  }

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <div>
          <h1>📋 Tasks Page</h1>
          <p className="subtitle">All assigned tasks for this lab</p>
        </div>
        <Link to="/" className="back-btn">← Back to Home</Link>
      </div>

      {error && (
        <div className="error-banner">
          <p>{error}</p>
          <button onClick={() => setError(null)}>Dismiss</button>
        </div>
      )}

      <div className="tasks-container">
        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>
            <p>Loading tasks...</p>
          </div>
        )}

        {!loading && tasks.length === 0 && !error && (
          <div className="empty-state">
            <p className="empty-icon">📭</p>
            <p className="empty-text">No tasks available.</p>
            <p className="empty-hint">Check back later for new tasks or create one to get started.</p>
          </div>
        )}

        {!loading && tasks.length > 0 && (
          <div className="tasks-grid">
            <div className="task-stats">
              <span className="stat-item">
                <strong>{tasks.length}</strong>
                <em>Total Tasks</em>
              </span>
            </div>

            <ul className="tasks-list">
              {tasks.map((task) => (
                <li key={task.id || task._id} className="task-card">
                  <div className="task-header">
                    <h3>{task.title || task.name || 'Unnamed task'}</h3>
                    <span className="task-id">#{task.id || task._id}</span>
                  </div>
                  
                  {task.description && (
                    <p className="task-description">{task.description}</p>
                  )}

                  <div className="task-meta">
                    {task.status && <span className="task-status">{task.status}</span>}
                    {task.priority && <span className="task-priority">{task.priority}</span>}
                  </div>

                  <button
                    type="button"
                    className="delete-task-btn"
                    onClick={() => handleDelete(task.id || task._id)}
                    title="Delete this task"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <footer className="tasks-footer">
        <p>Question-specific tasks are managed in the <Link to="/question">Question Page</Link></p>
      </footer>
    </div>
  );
}

export default TasksPage;
