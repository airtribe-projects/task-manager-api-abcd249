# Task Manager API

A RESTful Task Manager API built with Node.js and Express.js. Tasks are stored in-memory.

## Setup

```bash
git clone <your-repo-url>
cd task-manager-api-abcd249
npm install
```

## Run the server

```bash
node server.js
```

Server runs on `http://localhost:3000`

## Run tests

```bash
npm test
```

## API Endpoints

### POST /tasks
Create a new task.

**Body:**
```json
{
  "title": "Task title",
  "description": "Task description",
  "completed": false
}
```
**Response:** `201 Created`

---

### GET /tasks
Get all tasks.  
**Response:** `200 OK` — array of tasks

---

### GET /tasks/:id
Get a task by ID.  
**Response:** `200 OK` or `404 Not Found`

---

### PUT /tasks/:id
Update a task by ID.

**Body:** Same as POST  
**Response:** `200 OK`, `400 Bad Request`, or `404 Not Found`

---

### DELETE /tasks/:id
Delete a task by ID.  
**Response:** `200 OK` or `404 Not Found`
