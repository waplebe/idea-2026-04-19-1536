# Simple Task Manager API

**Description:**

This project provides a simple RESTful API for managing tasks. It allows users to create, read, update, and delete tasks. The frontend provides a basic interface for interacting with the API.

**Why it's useful:**

A task manager is a fundamental tool for productivity. This API provides a foundation for building more complex task management applications or integrating task management functionality into existing systems.

**Installation:**

1.  **Clone the repository:**
    ```bash
    git clone https://github/your-username/simple-task-manager.git
    cd simple-task-manager
    ```

2.  **Set up the backend:**
    ```bash
    python -m venv venv
    source venv/bin/activate  # Linux/macOS
    # venv\Scripts\activate  # Windows
    pip install -r requirements.txt
    ```

3.  **Set up the frontend:**
    ```bash
    npm install
    npm start
    ```

4.  **Set environment variables:**
    Create a `.env` file in the root directory and populate it with the following:
    ```
    DATABASE_URL=sqlite:///tasks.db
    ```

**API Endpoints:**

*   `GET /tasks`: Retrieves all tasks.
*   `POST /tasks`: Creates a new task.  Request body: `{ "title": "Task Title", "description": "Task Description" }`
*   `GET /tasks/{id}`: Retrieves a specific task by ID.
*   `PUT /tasks/{id}`: Updates a specific task by ID. Request body: `{ "title": "New Task Title", "description": "New Task Description" }`
*   `DELETE /tasks/{id}`: Deletes a specific task by ID.

**Frontend:**

The frontend is a simple HTML page that uses JavaScript to interact with the API. It displays a list of tasks and provides forms for creating and updating tasks.

**Examples:**

*   **Create a task:**
    `POST /tasks` with a request body like: `{"title": "Grocery Shopping", "description": "Buy milk, eggs, and bread"}`
*   **Get all tasks:**
    `GET /tasks`
*   **Update a task:**
    `PUT /tasks/1` with a request body like: `{"title": "Grocery Shopping", "description": "Buy organic milk, free-range eggs, and sourdough bread"}`

**Error Handling:**

*   `404 Not Found`:  Returned when a resource (task) is not found.
*   `400 Bad Request`: Returned when the request is invalid (e.g., missing required fields).

**License:**

MIT License