# Product Requirements Document (PRD)

## To Do List Backend

### 1. Product Overview

**Product Name:** To Do List Backend  
**Version:** 1.0.0  
**Product Type:** Backend API for To-Do List Management System

To Do List Backend is a RESTful API service designed to support personal and collaborative task management. The system enables users to create and manage to-do lists, organize tasks with subtasks, add notes, assign tasks to list members, track task completion, and manage user authentication with role-based access control.

### 2. Target Users

- **System Administrators:** Manage the system and oversee user and list activities
- **List Owners:** Create and manage their to-do lists, manage list members, assign tasks, and oversee list activities
- **List Members:** View shared lists, access task information, and update task and subtask completion status

### 3. Core Features

#### 3.1 User Authentication & Authorization

- **User Registration:** Account creation with email verification
- **User Login:** Secure authentication with JWT tokens
- **Password Management:** Change password, forgot/reset password functionality
- **Email Verification:** Account verification via email tokens
- **Token Management:** Access token refresh mechanism
- **Role-Based Access Control:** Three-tier permission system (Admin, List Owner, Member)

#### 3.2 To-Do List Management

- **List Creation:** Create new to-do lists with name and description
- **List Listing:** View all to-do lists the user has access to with member count
- **List Details:** Access individual to-do list information
- **List Updates:** Modify list information (Admin/List Owner only)
- **List Deletion:** Remove to-do lists (Admin/List Owner only)

#### 3.3 List Member Management

- **Member Addition:** Invite users to to-do lists via email
- **Member Listing:** View all members of a to-do list
- **Role Management:** Update member roles within a list (Admin/List Owner only)
- **Member Removal:** Remove members from to-do lists (Admin/List Owner only)

#### 3.4 Task Management

- **Task Creation:** Create tasks with title, description, due date, priority, and assignee
- **Task Listing:** View all tasks within a to-do list
- **Task Details:** Access individual task information
- **Task Updates:** Modify task information and status
- **Task Deletion:** Remove tasks from to-do lists
- **File Attachments:** Support for multiple file attachments on tasks
- **Task Assignment:** Assign tasks to specific list members
- **Status Tracking:** Three-state status system (Todo, In Progress, Done)
- **Priority Tracking:** Set task priority (Low, Medium, High)

#### 3.5 Subtask Management

- **Subtask Creation:** Add subtasks to existing tasks
- **Subtask Updates:** Modify subtask details and completion status
- **Subtask Deletion:** Remove subtasks (Admin/List Owner only)
- **Member Completion:** Allow list members to mark subtasks as complete

#### 3.6 To-Do List Notes

- **Note Creation:** Add notes to to-do lists (Admin/List Owner only)
- **Note Listing:** View all notes belonging to a to-do list
- **Note Details:** Access individual note content
- **Note Updates:** Modify existing notes (Admin/List Owner only)
- **Note Deletion:** Remove notes (Admin/List Owner only)

#### 3.7 System Health

- **Health Check:** API endpoint for system status monitoring

### 4. Technical Specifications

#### 4.1 API Endpoints Structure

**Authentication Routes** (`/api/v1/auth/`)

- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /logout` - User logout (secured)
- `GET /current-user` - Get current user info (secured)
- `POST /change-password` - Change user password (secured)
- `POST /refresh-token` - Refresh access token
- `GET /verify-email/:verificationToken` - Email verification
- `POST /forgot-password` - Request password reset
- `POST /reset-password/:resetToken` - Reset forgotten password
- `POST /resend-email-verification` - Resend verification email (secured)

**To-Do List Routes** (`/api/v1/lists/`)

- `GET /` - List to-do lists user has access to (secured)
- `POST /` - Create to-do list (secured)
- `GET /:listId` - Get to-do list details (secured, role-based)
- `PUT /:listId` - Update to-do list (secured, Admin/List Owner only)
- `DELETE /:listId` - Delete to-do list (secured, Admin/List Owner only)
- `GET /:listId/members` - List to-do list members (secured)
- `POST /:listId/members` - Add to-do list member (secured, Admin/List Owner only)
- `PUT /:listId/members/:userId` - Update member role (secured, Admin/List Owner only)
- `DELETE /:listId/members/:userId` - Remove member (secured, Admin/List Owner only)

**Task Routes** (`/api/v1/tasks/`)

- `GET /:listId` - List tasks in a to-do list (secured, role-based)
- `POST /:listId` - Create task (secured, Admin/List Owner)
- `GET /:listId/t/:taskId` - Get task details (secured, role-based)
- `PUT /:listId/t/:taskId` - Update task (secured, Admin/List Owner)
- `DELETE /:listId/t/:taskId` - Delete task (secured, Admin/List Owner)
- `POST /:listId/t/:taskId/subtasks` - Create subtask (secured, Admin/List Owner)
- `PUT /:listId/st/:subTaskId` - Update subtask (secured, role-based)
- `DELETE /:listId/st/:subTaskId` - Delete subtask (secured, Admin/List Owner)

**Note Routes** (`/api/v1/notes/`)

- `GET /:listId` - List to-do list notes (secured, role-based)
- `POST /:listId` - Create note (secured, Admin/List Owner only)
- `GET /:listId/n/:noteId` - Get note details (secured, role-based)
- `PUT /:listId/n/:noteId` - Update note (secured, Admin/List Owner only)
- `DELETE /:listId/n/:noteId` - Delete note (secured, Admin/List Owner only)

**Health Check** (`/api/v1/healthcheck/`)

- `GET /` - System health status

#### 4.2 Permission Matrix

| Feature | Admin | List Owner | Member |
| ------------------------------ | ----- | ---------- | ------ |
| Create To-Do List | ✓ | ✓ | ✗ |
| Update/Delete To-Do List | ✓ | ✓ | ✗ |
| Manage List Members | ✓ | ✓ | ✗ |
| Create/Update/Delete Tasks | ✓ | ✓ | ✗ |
| View Tasks | ✓ | ✓ | ✓ |
| Update Task Status | ✓ | ✓ | ✓ |
| Update Subtask Status | ✓ | ✓ | ✓ |
| Create/Delete Subtasks | ✓ | ✓ | ✗ |
| Create/Update/Delete Notes | ✓ | ✓ | ✗ |
| View Notes | ✓ | ✓ | ✓ |

#### 4.3 Data Models

**User Roles:**

- `admin` - Full system access
- `list_owner` - To-do list-level administrative access
- `member` - Basic to-do list member access

**Task Status:**

- `todo` - Task not started
- `in_progress` - Task currently being worked on
- `done` - Task completed

**Task Priority:**

- `low` - Task with low priority
- `medium` - Task with normal priority
- `high` - Task with high priority

### 5. Security Features

- JWT-based authentication with refresh tokens
- Role-based authorization middleware
- Input validation on all endpoints
- Email verification for account security
- Secure password reset functionality
- File upload security with Multer middleware
- CORS configuration for cross-origin requests

### 6. File Management

- Support for multiple file attachments on tasks
- Files stored in public/images directory
- File metadata tracking (URL, MIME type, size)
- Secure file upload handling

### 7. Success Criteria

- Secure user authentication and authorization system
- Complete to-do list lifecycle management
- Hierarchical task and subtask organization
- Role-based access control implementation
- File attachment capability for enhanced task management
- Email notification system for user verification and password reset
- Comprehensive API documentation through endpoint structure
