# Stack Track Lab - Setup Guide

## Overview
This is a full-stack web application for Stack Track Lab (Lab ID: 6) built with React and modern web technologies.

**Student ID:** 24WH5A0502

## ✅ Completed Sections

### 1. **Initial Setup**
- ✅ React project initialized with `create-react-app`
- ✅ Project dependencies installed (React, React Router DOM, Testing libraries)
- ✅ Project structure organized with separate components, pages, and API integration
- ✅ Git ready for version control

### 2. **Homepage Development**
- ✅ Professional homepage with student/lab information
- ✅ Navigation cards to access Tasks and Questions pages
- ✅ Lab overview section with feature cards
- ✅ Responsive design with gradient background
- ✅ Footer with copyright information

### 3. **API Integration**
- ✅ API client module (`src/api/client.js`) with full CRUD operations:
  - `getTasks()` - Fetch all tasks
  - `getTaskById(taskId)` - Fetch a specific task
  - `createTask(taskData)` - Create new task
  - `updateTask(taskId, taskData)` - Update task
  - `deleteTask(taskId)` - Delete task
- ✅ Automatic API URL configuration via environment variables
- ✅ Error handling with meaningful error messages
- ✅ Support for both JSON responses and error codes

### 4. **UI Development**
- ✅ **Home Page** - Beautiful landing page with navigation
- ✅ **Tasks Page** - Display all tasks with management capabilities
- ✅ **Question Page** - Dedicated page for question-related tasks
- ✅ **Question Component** - Reusable component for task management
- ✅ Professional CSS styling with gradient themes
- ✅ Responsive design for mobile and desktop
- ✅ Loading states and error handling
- ✅ Empty states with helpful messages

### 5. **Core Functionality**
- ✅ Load and display tasks from API
- ✅ Delete tasks with optimistic updates
- ✅ Create new tasks with form validation
- ✅ Error handling with user-friendly messages
- ✅ Loading indicators during API calls
- ✅ Navigation between pages with React Router
- ✅ Task filtering and display options

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Backend API server running (see Configuration section)

### Installation

1. **Navigate to project directory:**
   ```bash
   cd stacktrack-lab-FSDLAB2-24WH5A0502
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure API endpoint:**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:4000
   ```
   
   Or set it via environment variables before running:
   ```bash
   export REACT_APP_API_URL=http://localhost:4000
   npm start
   ```

### Running the Application

**Development mode:**
```bash
npm start
```
Opens [http://localhost:3000](http://localhost:3000)

**Production build:**
```bash
npm run build
```

**Run tests:**
```bash
npm test
```

## 📁 Project Structure

```
src/
├── App.js                          # Main app component with routing
├── App.css                         # Global app styles
├── index.css                       # Global index styles
├── index.js                        # Entry point
├── api/
│   └── client.js                   # API client with all endpoints
├── components/
│   └── question/
│       ├── QuestionComponent.js    # Task list component with CRUD
│       └── QuestionComponent.css   # Component styles
├── pages/
│   ├── Home.js                     # Homepage
│   ├── QuestionPage.js             # Question page wrapper
│   └── TasksPage.js                # Tasks list page
└── styles/
    ├── Home.css                    # Homepage styles
    ├── QuestionPage.css            # Question page styles
    └── TasksPage.css               # Tasks page styles
```

## 🔧 Configuration

### API Base URL
Set the backend API URL using environment variable:
```bash
REACT_APP_API_URL=http://your-api-domain.com
```

Default: `http://localhost:4000`

### Supported API Endpoints
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/:id` - Get task by ID
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task

## 🎨 Features

### Homepage
- Student and lab information display
- Navigation cards for different sections
- Feature overview cards
- Responsive gradient background

### Tasks Management
- Display all tasks in a list
- Task statistics (total count)
- Delete functionality with optimistic updates
- Error handling with retry options
- Empty state message

### Questions
- Task creation with form validation
- Task description support
- Task listing with metadata
- Delete functionality
- Error messages and loading states

### UI/UX Features
- Loading spinners during API calls
- Error banners with dismiss option
- Responsive design for all screen sizes
- Smooth transitions and animations
- Accessibility-friendly (focus styles, ARIA ready)
- Icon-rich interface for better UX
- Color-coded buttons (red for delete, blue for primary)

## 📝 API Request/Response Examples

### Get All Tasks
```
GET /api/tasks
Response: [
  {
    id: "1",
    title: "Task Title",
    description: "Task description",
    status: "pending",
    priority: "high"
  }
]
```

### Create Task
```
POST /api/tasks
Body: {
  title: "New Task",
  description: "Task description"
}
```

### Delete Task
```
DELETE /api/tasks/:id
Response: { success: true }
```

## 🐛 Troubleshooting

### "Unable to load tasks" error
1. Check that backend API is running
2. Verify `REACT_APP_API_URL` environment variable is set correctly
3. Check browser console for detailed error messages
4. Ensure backend API endpoint is `/api/tasks`

### CORS errors
Backend server should have CORS enabled. Example for Express.js:
```javascript
const cors = require('cors');
app.use(cors());
```

### Port already in use
If port 3000 is busy, the app will ask if you want to use another port. Type `Y` to confirm.

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run with coverage:
```bash
npm test -- --coverage
```

## 📱 Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🔒 Security Notes
- API URLs should be configured via environment variables
- Never commit sensitive data (API keys, tokens) to version control
- Use HTTPS in production
- Validate all user inputs on both client and server

## 📚 Dependencies
- **react** ^19.2.5 - UI library
- **react-dom** ^19.2.5 - React DOM rendering
- **react-router-dom** ^7.14.0 - Client-side routing
- **react-scripts** 5.0.1 - Build and test scripts
- **@testing-library/react** ^16.3.2 - Testing utilities

## 🚢 Deployment

### Build for production
```bash
npm run build
```

### Deploy to hosting
The `build/` folder contains static files ready for deployment to:
- Vercel
- Netlify
- AWS S3 + CloudFront
- Azure Static Web Apps
- GitHub Pages
- Any static hosting service

## 📞 Support
For issues or questions about the lab:
- Check the README.md in the project root
- Review API error messages in browser console
- Verify backend API is accessible

## 📄 License
Copyright © 2024 Stack Track Lab. All rights reserved.

---

**Last Updated:** April 10, 2026
**Lab Status:** ✅ Complete
