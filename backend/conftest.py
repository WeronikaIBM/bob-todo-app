"""
Pytest configuration and fixtures for testing the Todo API
"""
import pytest
from app import app as flask_app
from models import db, Todo
from database import init_db


@pytest.fixture
def app():
    """Create and configure a test Flask application instance"""
    flask_app.config.update({
        'TESTING': True,
        'SQLALCHEMY_DATABASE_URI': 'sqlite:///:memory:',
        'SQLALCHEMY_TRACK_MODIFICATIONS': False,
    })
    
    # Initialize the database
    with flask_app.app_context():
        db.create_all()
        yield flask_app
        db.session.remove()
        db.drop_all()


@pytest.fixture
def client(app):
    """Create a test client for the Flask application"""
    return app.test_client()


@pytest.fixture
def runner(app):
    """Create a test CLI runner for the Flask application"""
    return app.test_cli_runner()


@pytest.fixture
def sample_todo(app):
    """Create a sample todo item in the database"""
    with app.app_context():
        todo = Todo(
            title='Test Todo',
            description='This is a test todo',
            completed=False
        )
        db.session.add(todo)
        db.session.commit()
        # Refresh to get the ID
        db.session.refresh(todo)
        todo_id = todo.id
        return todo_id


@pytest.fixture
def multiple_todos(app):
    """Create multiple todo items in the database"""
    with app.app_context():
        todos = [
            Todo(title='First Todo', description='First description', completed=False),
            Todo(title='Second Todo', description='Second description', completed=True),
            Todo(title='Third Todo', description='Third description', completed=False),
        ]
        for todo in todos:
            db.session.add(todo)
        db.session.commit()
        
        # Get IDs
        todo_ids = [todo.id for todo in todos]
        return todo_ids

# Made with Bob
