# 🚀 Stack Track Lab - Quick Start Guide

**Student ID:** 24WH5A0502  
**Lab ID:** 6

## Prerequisites

Before you start, make sure you have Node.js installed. Download from [nodejs.org](https://nodejs.org)

## 📦 Installation

1. **Install all dependencies:**
   ```bash
   npm install
   ```

## 🎯 Running the Application

You have **two options** to run this application:

### Option 1: Run Frontend and Backend Separately (Recommended for Development)

**Terminal 1 - Start the API Server:**
```bash
npm run server
```
You should see:
```
✅ API Server is running on http://localhost:4000
```

**Terminal 2 - Start the React App:**
```bash
npm start
```
This opens the app at [http://localhost:3000](http://localhost:3000)

---

### Option 2: Run Both Together (Requires concurrently)

First, install concurrently:
```bash
npm install -D concurrently
```

Then run:
```bash
npm run dev
```

This will start both the API server (port 4000) and React app (port 3000) simultaneously.

---

## ✅ What You Can Do

Once the app is running, you can:

✨ **View existing tasks** - 3 sample tasks are loaded by default
✨ **Create new tasks** - Click "✚ Add Task" and fill in the form
✨ **Delete tasks** - Use the "Delete" button on each task
✨ **Navigate pages** - Use the menu to go between Home, Tasks, and Questions pages

## 🧪 Test the Features

1. Open [http://localhost:3000](http://localhost:3000)
2. Click **"View All Tasks"** to see the task list
3. Click **"✚ Add Task"** to create a new task
4. Try deleting a task

## 📁 Project Structure

```
stacktrack-lab-FSDLAB2-24WH5A0502/
├── api-server.js          ← Backend API (run with: npm run server)
├── src/
│   ├── App.js            ← Main app component
│   ├── pages/
│   │   ├── Home.js
│   │   ├── TasksPage.js
│   │   └── QuestionPage.js
│   ├── components/
│   │   └── question/
│   │       └── QuestionComponent.js
│   ├── api/
│   │   └── client.js     ← API client functions
│   └── index.js
└── package.json
```

## 🔧 API Endpoints

The backend server provides these endpoints:

```
GET    /api/tasks           - Get all tasks
GET    /api/tasks/:id       - Get task by ID
POST   /api/tasks           - Create new task
PUT    /api/tasks/:id       - Update task
DELETE /api/tasks/:id       - Delete task
```

## 📋 Sample Task Data

When you start the API server, it comes with 3 sample tasks:

| ID | Title | Description |
|---|---|---|
| 1 | Complete Lab Setup | Set up the initial React project structure |
| 2 | API Integration | Connect frontend to backend API |
| 3 | Task Management | Implement create, read, update, delete functionality |

## 🐛 Troubleshooting

### "Port 4000 already in use"
Change the port in `api-server.js`:
```javascript
const PORT = process.env.PORT || 5000; // Change from 4000 to 5000
```

Then set the API URL in React:
```bash
set REACT_APP_API_URL=http://localhost:5000
npm start
```

### "Cannot find module 'express'"
Run:
```bash
npm install
```

### Tasks not showing up
1. Check that API server is running on port 4000
2. Open browser console (F12) to see error messages
3. Verify REACT_APP_API_URL matches your API server port

## 📝 Environment Variables

Create a `.env` file to customize:

```env
REACT_APP_API_URL=http://localhost:4000
```

(Default is already set to localhost:4000)

## 🎨 Features Implemented

✅ **Homepage** - Landing page with navigation  
✅ **Tasks Page** - View and manage all tasks  
✅ **Task Creation** - Add new tasks via form  
✅ **Task Deletion** - Remove tasks from the list  
✅ **API Integration** - Full CRUD operations  
✅ **Error Handling** - User-friendly error messages  
✅ **Loading States** - Visual feedback during API calls  
✅ **Responsive Design** - Works on mobile and desktop  

## 📚 Learn More

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [REST API Best Practices](https://restfulapi.net)

---

**Happy coding! 🚀**
