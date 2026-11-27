# Task Manager Application

A Full Stack Task Manager web application developed using React.js, Spring Boot, and MySQL.

## 1. Project Overview

The Task Manager application helps users manage their daily tasks efficiently.

Users can create, view, update, delete, search, and filter tasks based on status and priority.

## 2. Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML
- CSS

### Backend
- Java
- Spring Boot
- Spring Data JPA
- REST API
- Maven

### Database
- MySQL

### Tools
- Visual Studio Code
- Spring Tool Suite (STS)
- Postman
- MySQL Workbench
- Git and GitHub

## 3. Features

- Create new tasks
- View all tasks
- Update existing tasks
- Delete tasks with confirmation
- Search tasks by title
- Filter tasks by status
- Filter tasks by priority
- Responsive user interface
- Store task data in MySQL database

## 4. Task Fields

Each task contains:

- Title
- Description
- Status (PENDING, IN_PROGRESS, COMPLETED)
- Priority (LOW, MEDIUM, HIGH)
- Due Date

## 5. Project Structure

### Frontend
```text
task_manager_frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── TaskForm.jsx
│   │   └── TaskList.jsx
│   ├── services/
│   │   └── taskService.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

### Backend
```text
task_manager/
└── src/
    └── main/
        ├── java/
        │   └── com/example/demo/
        └── resources/
            └── application.properties
```

## 6. Prerequisites

Install the following software:

- JDK 23
- Node.js and npm
- MySQL Server
- Spring Tool Suite (STS)
- Visual Studio Code
- Postman (for API testing)

## 7. Database Configuration

Create a MySQL database:

```sql
CREATE DATABASE task_manager_db;
```

Configure database credentials in the backend `application.properties` file.

Update the username and password according to your MySQL configuration.

## 8. Run the Backend

1. Open the backend project in Spring Tool Suite.
2. Configure MySQL database credentials.
3. Run the Spring Boot application.
4. Backend server:

```text
http://localhost:8083
```

API endpoint:

```text
http://localhost:8083/api/tasks
```

## 9. Run the Frontend

Open the frontend project in VS Code.

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## 10. API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/{id} | Get task by ID |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/{id} | Update a task |
| DELETE | /api/tasks/{id} | Delete a task |

## 11. Testing

The backend APIs were tested using Postman.

The frontend was tested for:
- Task creation
- Task updating
- Task deletion
- Search functionality
- Status filtering
- Priority filtering
- Mobile responsive layout

## 12. Author

Task Manager Application

Developed using React.js, Spring Boot, and MySQL.
