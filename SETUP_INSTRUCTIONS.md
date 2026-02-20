# Todo App - Setup and Testing Instructions

## What Has Been Created

### Backend (Flask API) ✅
The following files have been created in the `backend/` directory:

1. **app.py** - Main Flask application with:
   - CORS enabled for frontend communication
   - 5 RESTful API endpoints (GET all, GET one, POST, PUT, DELETE)
   - Error handling and input validation
   - SQLite database integration

2. **models.py** - SQLAlchemy Todo model with:
   - id, title, description, completed, created_at, updated_at fields
   - `to_dict()` method for JSON serialization

3. **database.py** - Database initialization utilities

4. **requirements.txt** - Python dependencies:
   - Flask 3.0.0
   - Flask-SQLAlchemy 3.1.1
   - Flask-CORS 4.0.0
   - python-dotenv 1.0.0

5. **README.md** - Complete backend documentation with API examples

## Quick Start Guide

### Step 1: Set Up Backend

Open a terminal in the `todo-app/backend` directory and run:

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend will start on `http://localhost:5000`

### Step 2: Test the Backend

You can test the API using curl, Postman, or your browser:

#### Test 1: Check if server is running
Open browser: `http://localhost:5000`

You should see:
```json
{
  "message": "Todo API",
  "version": "1.0",
  "endpoints": { ... }
}
```

#### Test 2: Create a todo (using curl)
```bash
curl -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d "{\"title\":\"My First Todo\",\"description\":\"Testing the API\"}"
```

#### Test 3: Get all todos
```bash
curl http://localhost:5000/api/todos
```

#### Test 4: Update a todo (mark as completed)
```bash
curl -X PUT http://localhost:5000/api/todos/1 -H "Content-Type: application/json" -d "{\"completed\":true}"
```

#### Test 5: Delete a todo
```bash
curl -X DELETE http://localhost:5000/api/todos/1
```

## Next Steps

### Frontend Development (Not Yet Created)
To complete the application, you'll need to create:

1. **frontend/index.html** - Main HTML structure
2. **frontend/js/app.js** - JavaScript for API calls and DOM manipulation
3. **frontend/css/style.css** - Styling for the interface

The frontend will:
- Display all todos in a list
- Allow creating new todos via a form
- Toggle todo completion status
- Edit todo titles/descriptions
- Delete todos
- Communicate with the Flask backend via fetch API

### Running the Complete Application

Once the frontend is created:

1. **Terminal 1**: Run Flask backend
   ```bash
   cd todo-app/backend
   python app.py
   ```

2. **Terminal 2**: Serve frontend (or open index.html directly)
   ```bash
   cd todo-app/frontend
   # Option 1: Open index.html in browser
   # Option 2: Use Python's built-in server
   python -m http.server 8000
   ```

3. Access the app at `http://localhost:8000` (if using Python server) or by opening `index.html`

## Project Structure

```
todo-app/
├── backend/                    ✅ COMPLETED
│   ├── app.py                 # Flask application with API endpoints
│   ├── models.py              # SQLAlchemy Todo model
│   ├── database.py            # Database initialization
│   ├── requirements.txt       # Python dependencies
│   ├── README.md             # Backend documentation
│   └── todos.db              # SQLite database (auto-generated)
│
├── frontend/                   ⏳ TO BE CREATED
│   ├── index.html            # Main HTML file
│   ├── css/
│   │   └── style.css         # Styling
│   └── js/
│       └── app.js            # Frontend JavaScript
│
└── SETUP_INSTRUCTIONS.md      # This file
```

## API Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/<id>` | Get specific todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/<id>` | Update todo |
| DELETE | `/api/todos/<id>` | Delete todo |

## Troubleshooting

### Port Already in Use
If port 5000 is already in use, modify `app.py`:
```python
app.run(debug=True, host='0.0.0.0', port=5001)  # Change port
```

### CORS Issues
CORS is already enabled in the backend. Make sure:
- Backend is running on `http://localhost:5000`
- Frontend makes requests to the correct URL

### Database Issues
If you need to reset the database:
```python
# In Python shell
from app import app, db
with app.app_context():
    db.drop_all()
    db.create_all()
```

## Status

✅ **Backend Complete** - Fully functional Flask API with all CRUD operations
⏳ **Frontend Pending** - HTML, CSS, and JavaScript files need to be created
⏳ **Integration Testing** - End-to-end testing after frontend completion