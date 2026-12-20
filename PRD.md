# Product Requirements Document (PRD)

## To Do List Backend

### 1. Product Overview

**Product Name:** To Do List Backend  
**Version:** 1.0.0  
**Product Type:** Backend API for To-Do List Management System

To Do List Backend is a RESTful API service for managing to-do lists, tasks, and subtasks. Users can create lists, organize tasks and subtasks, add notes, track task completion, and attach files to tasks.

### 2. Core Features

#### 2.1 To-Do List Management

- **List Creation:** Create new to-do lists with name and description
- **List Listing:** View all to-do lists
- **List Details:** Access individual to-do list information
- **List Updates:** Modify list information
- **List Deletion:** Remove to-do lists

#### 2.2 Task Management

- **Task Creation:** Create tasks with title, description, due date, and priority
- **Task Listing:** View all tasks within a to-do list
- **Task Details:** Access individual task information
- **Task Updates:** Modify task information and status
- **Task Deletion:** Remove tasks from to-do lists
- **File Attachments:** Support for multiple file attachments on tasks
- **Status Tracking:** Three-state status system (Todo, In Progress, Done)
- **Priority Tracking:** Set task priority (Low, Medium, High)

#### 2.3 Subtask Management

- **Subtask Creation:** Add subtasks to existing tasks
- **Subtask Updates:** Modify subtask details and completion status
- **Subtask Deletion:** Remove subtasks

#### 2.4 To-Do List Notes

- **Note Creation:** Add notes to to-do lists
- **Note Listing:** View all notes belonging to a to-do list
- **Note Details:** Access individual note content
- **Note Updates:** Modify existing notes
- **Note Deletion:** Remove notes

#### 2.5 System Health

- **Health Check:** API endpoint for system status monitoring

### 3. Technical Specifications

#### 3.1 API Endpoints Structure

**To-Do List Routes** (`/api/v1/lists/`)

- `GET /` - List to-do lists
- `POST /` - Create to-do list
- `GET /:listId` - Get to-do list details
- `PUT /:listId` - Update to-do list
- `DELETE /:listId` - Delete to-do list

**Task Routes** (`/api/v1/tasks/`)

- `GET /:listId` - List tasks in a to-do list
- `POST /:listId` - Create task
- `GET /:listId/t/:taskId` - Get task details
- `PUT /:listId/t/:taskId` - Update task
- `DELETE /:listId/t/:taskId` - Delete task
- `POST /:listId/t/:taskId/subtasks` - Create subtask
- `PUT /:listId/t/:taskId/st/:subTaskId` - Update subtask
- `DELETE /:listId/t/:taskId/st/:subTaskId` - Delete subtask

**Note Routes** (`/api/v1/notes/`)

- `GET /:listId` - List to-do list notes
- `POST /:listId` - Create note
- `GET /:listId/n/:noteId` - Get note details
- `PUT /:listId/n/:noteId` - Update note
- `DELETE /:listId/n/:noteId` - Delete note

**Health Check** (`/api/v1/healthcheck/`)

- `GET /` - System health status

#### 3.2 Data Models

**Task Status:**

- `todo` - Task not started
- `in_progress` - Task currently being worked on
- `done` - Task completed

**Task Priority:**

- `low` - Task with low priority
- `medium` - Task with normal priority
- `high` - Task with high priority

### 4. Security Features

- Input validation on all endpoints
- File upload security with Multer middleware
- CORS configuration for cross-origin requests

### 5. File Management

- Support for multiple file attachments on tasks
- Files stored in public/images directory
- File metadata tracking (URL, MIME type, size)
- Secure file upload handling

### 6. Success Criteria

- Complete to-do list lifecycle management
- Hierarchical task and subtask organization
- File attachment capability for enhanced task management
- Comprehensive API documentation through endpoint structure
