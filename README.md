# Bob Todo App

A full-stack todo application with a Flask REST API backend and a modern vanilla JavaScript frontend.

## 🚀 Features

### Frontend
- ✨ Clean, modern, responsive design
- 📱 Mobile-first approach
- 🎯 Full CRUD operations (Create, Read, Update, Delete)
- 🔔 Toast notifications for user feedback
- 🎨 Smooth animations and transitions
- ♿ Accessibility features (keyboard navigation, focus indicators)
- 🔍 Filter todos (All, Active, Completed)
- 🗑️ Bulk delete completed todos

### Backend
- 🔌 RESTful API with Flask
- 💾 SQLite database with SQLAlchemy ORM
- 🌐 CORS enabled for frontend integration
- ✅ Input validation and error handling
- 📝 Comprehensive API documentation

## 📋 Prerequisites

- Python 3.8 or higher
- pip (Python package manager)
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/bob-todo-app.git
cd bob-todo-app
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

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

### 3. Frontend Setup

Open a new terminal in the project root directory:

```bash
# Option 1: Open directly in browser
start index.html  # Windows
open index.html   # macOS
xdg-open index.html  # Linux

# Option 2: Use a local server (recommended)
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

## 📁 Project Structure

```
bob-todo-app/
├── backend/
│   ├── app.py              # Flask application with API endpoints
│   ├── models.py           # SQLAlchemy Todo model
│   ├── database.py         # Database initialization
│   ├── requirements.txt    # Python dependencies
│   ├── conftest.py         # Pytest configuration
│   ├── test_app.py         # API tests
│   └── README.md           # Backend documentation
├── index.html              # Main HTML structure
├── styles.css              # Responsive CSS styling
├── app.js                  # JavaScript for API interactions
├── .gitignore              # Git ignore rules
├── FRONTEND_README.md      # Frontend documentation
├── SETUP_INSTRUCTIONS.md   # Detailed setup guide
└── README.md               # This file
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/todos` | Get all todos |
| GET | `/api/todos/<id>` | Get specific todo |
| POST | `/api/todos` | Create new todo |
| PUT | `/api/todos/<id>` | Update todo |
| DELETE | `/api/todos/<id>` | Delete todo |

### Example API Usage

```bash
# Get all todos
curl http://localhost:5000/api/todos

# Create a todo
curl -X POST http://localhost:5000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}'

# Update a todo
curl -X PUT http://localhost:5000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'

# Delete a todo
curl -X DELETE http://localhost:5000/api/todos/1
```

## 🧪 Testing

The backend includes comprehensive tests:

```bash
cd backend
pytest test_app.py -v
```

## 🎨 Customization

### Change API Endpoint

Edit `app.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Customize Colors

Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --success-color: #10b981;
    --danger-color: #ef4444;
}
```

## 🐛 Troubleshooting

### Backend Issues

**Port already in use:**
```python
# In app.py, change the port:
app.run(debug=True, host='0.0.0.0', port=5001)
```

**Database issues:**
```python
# Reset database in Python shell:
from app import app, db
with app.app_context():
    db.drop_all()
    db.create_all()
```

### Frontend Issues

**Todos not loading:**
- ✅ Verify backend is running on port 5000
- ✅ Check browser console (F12) for errors
- ✅ Ensure CORS is enabled in backend

**Styling issues:**
- ✅ Clear browser cache (Ctrl+Shift+R)
- ✅ Verify styles.css is loaded

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🔒 Security Features

- XSS protection with HTML escaping
- Input validation (max 200 characters)
- Confirmation dialogs for destructive actions
- CORS configuration for API security

## 📚 Documentation

- [Frontend Documentation](FRONTEND_README.md)
- [Backend Documentation](backend/README.md)
- [Setup Instructions](SETUP_INSTRUCTIONS.md)
- [Test Coverage Report](backend/TEST_COVERAGE_REPORT.md)

## 🚀 Future Enhancements

- [ ] User authentication
- [ ] Edit todos inline
- [ ] Drag and drop reordering
- [ ] Due dates and priorities
- [ ] Categories/tags
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Local storage backup

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

Built with ❤️ using Flask and Vanilla JavaScript

---

**Happy Todo-ing! 📝✨**