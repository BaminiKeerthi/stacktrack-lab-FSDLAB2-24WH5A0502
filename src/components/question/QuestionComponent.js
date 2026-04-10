import React, { useEffect, useState } from 'react';
import { getTasks, deleteTask, createTask } from '../../api/client';

function QuestionComponent() {
  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDescription, setNewTaskDescription] = useState('');

  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const data = await getTasks();
      setTasks(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error('Error loading tasks:', err);
    }
  }

  async function handleCreateTask(e) {
    e.preventDefault();
    
    if (!newTaskTitle.trim()) {
      alert('Task title is required');
      return;
    }

    try {
      const newTask = await createTask({
        title: newTaskTitle,
        description: newTaskDescription,
      });
      
      setTasks([...tasks, newTask]);
      setNewTaskTitle('');
      setNewTaskDescription('');
    } catch (err) {
      alert('Error creating task');
    }
  }

  async function handleDelete(taskId) {
    try {
      setTasks((prevTasks) => 
        prevTasks.filter((task) => (task.id || task._id) !== taskId)
      );
      await deleteTask(taskId);
    } catch (err) {
      alert('Error deleting task');
      loadTasks();
    }
  }

  return (
    <div>
      <h2>Task List</h2>

      <form onSubmit={handleCreateTask} style={{ marginBottom: '20px', padding: '10px', border: '1px solid #ccc' }}>
        <h3>Create Task</h3>
        <div style={{ marginBottom: '10px' }}>
          <label>Task Title *</label>
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Enter task title"
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>
        
        <div style={{ marginBottom: '10px' }}>
          <label>Description</label>
          <textarea
            value={newTaskDescription}
            onChange={(e) => setNewTaskDescription(e.target.value)}
            placeholder="Enter task description"
            rows="3"
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
        </div>

        <button 
          type="submit"
          style={{ padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', cursor: 'pointer' }}
        >
          Create Task
        </button>
      </form>

      <div>
        <h3>Tasks ({tasks.length})</h3>
        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: '0' }}>
            {tasks.map((task) => (
              <li key={task.id || task._id} style={{ padding: '10px', marginBottom: '10px', border: '1px solid #ddd', backgroundColor: '#f9f9f9' }}>
                <h4 style={{ margin: '0 0 5px 0' }}>{task.title}</h4>
                {task.description && <p style={{ margin: '5px 0', color: '#666' }}>{task.description}</p>}
                <button 
                  onClick={() => handleDelete(task.id || task._id)}
                  style={{ padding: '8px 15px', backgroundColor: '#f44336', color: 'white', border: 'none', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default QuestionComponent;
