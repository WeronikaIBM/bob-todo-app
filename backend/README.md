# Todo App Backend

Flask REST API for the Todo application.

## Features

- RESTful API endpoints for CRUD operations
- SQLite database with SQLAlchemy ORM
- CORS enabled for frontend integration
- Input validation and error handling

## Setup Instructions

### 1. Create Virtual Environment

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Linux/Mac
python3 -m venv venv
source venv/bin/activate
```

### 2. Install Dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the Application

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Endpoints

### Get All Todos
```
GET /api/todos
Response: 200 OK
[
  {
    "id": 1,
    "title": "Sample Todo",
    "description": "Description here",
    "completed": false,
    "created_at": "2026-02-20T18:30:00",
    "updated_at": "2026-02-20T18:30:00"
  }
]
```

### Get Single Todo
```
GET /api/todos/<id>
Response: 200 OK
{
  "id": 1,
  "title": "Sample Todo",
  "description": "Description here",
  "completed": false,
  "created_at": "2026-02-20T18:30:00",
  "updated_at": "2026-02-20T18:30:00"
}
```

### Create Todo
```
POST /api/todos
Content-Type: application/json

{
  "title": "New Todo",
  "description": "Optional description"
}

Response: 201 Created
{
  "id": 2,
  "title": "New Todo",
  "description": "Optional description",
  "completed": false,
  "created_at": "2026-02-20T18:30:00",
  "updated_at": "2026-02-20T18:30:00"
}
```

### Update Todo
```
PUT /api/todos/<id>
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true
}

Response: 200 OK
{
  "id": 1,
  "title": "Updated Title",
  "description": "Updated description",
  "completed": true,
  "created_at": "2026-02-20T18:30:00",
  "updated_at": "2026-02-20T18:35:00"
}
```

### Delete Todo
```
DELETE /api/todos/<id>
Response: 200 OK
{
  "message": "Todo deleted successfully"
}
```

## Database

The application uses SQLite database (`todos.db`) which is automatically created when you first run the application.

### Database Schema

**Table: todos**
- `id` (INTEGER, PRIMARY KEY)
- `title` (VARCHAR(200), NOT NULL)
- `description` (TEXT)
- `completed` (BOOLEAN, DEFAULT FALSE)
- `created_at` (DATETIME)
- `updated_at` (DATETIME)

## Testing the API

You can test the API using:
- **curl** commands
- **Postman**
- **Thunder Client** (VS Code extension)
- The frontend application

### Example curl commands:

```bash
# Get all todos
curl http://localhost:5000/api/todos

# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Test Todo","description":"Testing the API"}'

# Update a todo
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a todo
curl -X DELETE http://localhost:5000/api/todos/1
```

## Project Structure

```
backend/
├── app.py              # Main Flask application
├── models.py           # SQLAlchemy models
├── database.py         # Database initialization
├── requirements.txt    # Python dependencies
├── README.md          # This file
└── todos.db           # SQLite database (auto-generated)
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200 OK` - Successful GET, PUT, DELETE
- `201 Created` - Successful POST
- `400 Bad Request` - Invalid input
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error