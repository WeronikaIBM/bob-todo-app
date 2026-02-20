"""
Comprehensive unit tests for the Todo API endpoints
Tests cover all endpoints with various scenarios to achieve 90%+ code coverage
"""
import json
from models import db, Todo


class TestRootEndpoint:
    """Tests for the root endpoint"""
    
    def test_index_returns_api_info(self, client):
        """Test that root endpoint returns API information"""
        response = client.get('/')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['message'] == 'Todo API'
        assert data['version'] == '1.0'
        assert 'endpoints' in data
        assert 'GET /api/todos' in data['endpoints']


class TestGetTodos:
    """Tests for GET /api/todos endpoint"""
    
    def test_get_todos_empty_list(self, client):
        """Test getting todos when database is empty"""
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert isinstance(data, list)
        assert len(data) == 0
    
    def test_get_todos_with_data(self, client, multiple_todos):
        """Test getting todos when database has data"""
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert isinstance(data, list)
        assert len(data) == 3
        # Verify all todos are present (order may vary in test environment)
        titles = [todo['title'] for todo in data]
        assert 'First Todo' in titles
        assert 'Second Todo' in titles
        assert 'Third Todo' in titles
    
    def test_get_todos_returns_correct_structure(self, client, sample_todo):
        """Test that returned todos have correct structure"""
        response = client.get('/api/todos')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert len(data) == 1
        todo = data[0]
        assert 'id' in todo
        assert 'title' in todo
        assert 'description' in todo
        assert 'completed' in todo
        assert 'created_at' in todo
        assert 'updated_at' in todo


class TestGetTodoById:
    """Tests for GET /api/todos/<id> endpoint"""
    
    def test_get_todo_by_id_success(self, client, sample_todo):
        """Test getting a specific todo by ID"""
        response = client.get(f'/api/todos/{sample_todo}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['id'] == sample_todo
        assert data['title'] == 'Test Todo'
        assert data['description'] == 'This is a test todo'
        assert data['completed'] is False
    
    def test_get_todo_by_id_not_found(self, client):
        """Test getting a non-existent todo"""
        response = client.get('/api/todos/9999')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'
    
    def test_get_todo_by_id_correct_structure(self, client, sample_todo):
        """Test that returned todo has correct structure"""
        response = client.get(f'/api/todos/{sample_todo}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert 'id' in data
        assert 'title' in data
        assert 'description' in data
        assert 'completed' in data
        assert 'created_at' in data
        assert 'updated_at' in data


class TestCreateTodo:
    """Tests for POST /api/todos endpoint"""
    
    def test_create_todo_success(self, client):
        """Test creating a new todo with valid data"""
        todo_data = {
            'title': 'New Todo',
            'description': 'New description',
            'completed': False
        }
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['title'] == 'New Todo'
        assert data['description'] == 'New description'
        assert data['completed'] is False
        assert 'id' in data
        assert 'created_at' in data
        assert 'updated_at' in data
    
    def test_create_todo_minimal_data(self, client):
        """Test creating a todo with only required fields"""
        todo_data = {'title': 'Minimal Todo'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['title'] == 'Minimal Todo'
        assert data['description'] == ''
        assert data['completed'] is False
    
    def test_create_todo_with_completed_true(self, client):
        """Test creating a todo with completed=True"""
        todo_data = {
            'title': 'Completed Todo',
            'completed': True
        }
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['completed'] is True
    
    def test_create_todo_missing_title(self, client):
        """Test creating a todo without title"""
        todo_data = {'description': 'No title'}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Title is required'
    
    def test_create_todo_empty_title(self, client):
        """Test creating a todo with empty title"""
        todo_data = {'title': '   '}
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Title cannot be empty'
    
    def test_create_todo_no_data(self, client):
        """Test creating a todo with no JSON data"""
        response = client.post('/api/todos',
                              data='',
                              content_type='application/json')
        # Empty string causes JSON decode error, resulting in 500
        assert response.status_code == 500
        data = json.loads(response.data)
        assert 'error' in data
    
    def test_create_todo_strips_whitespace(self, client):
        """Test that title and description are stripped of whitespace"""
        todo_data = {
            'title': '  Whitespace Todo  ',
            'description': '  Whitespace description  '
        }
        response = client.post('/api/todos',
                              data=json.dumps(todo_data),
                              content_type='application/json')
        assert response.status_code == 201
        data = json.loads(response.data)
        assert data['title'] == 'Whitespace Todo'
        assert data['description'] == 'Whitespace description'


class TestUpdateTodo:
    """Tests for PUT /api/todos/<id> endpoint"""
    
    def test_update_todo_title(self, client, sample_todo):
        """Test updating todo title"""
        update_data = {'title': 'Updated Title'}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Updated Title'
        assert data['description'] == 'This is a test todo'
        assert data['completed'] is False
    
    def test_update_todo_description(self, client, sample_todo):
        """Test updating todo description"""
        update_data = {'description': 'Updated description'}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Test Todo'
        assert data['description'] == 'Updated description'
    
    def test_update_todo_completed(self, client, sample_todo):
        """Test updating todo completed status"""
        update_data = {'completed': True}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['completed'] is True
    
    def test_update_todo_all_fields(self, client, sample_todo):
        """Test updating all todo fields at once"""
        update_data = {
            'title': 'Completely Updated',
            'description': 'New description',
            'completed': True
        }
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Completely Updated'
        assert data['description'] == 'New description'
        assert data['completed'] is True
    
    def test_update_todo_not_found(self, client):
        """Test updating a non-existent todo"""
        update_data = {'title': 'Updated'}
        response = client.put('/api/todos/9999',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'
    
    def test_update_todo_empty_title(self, client, sample_todo):
        """Test updating todo with empty title"""
        update_data = {'title': '   '}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 400
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Title cannot be empty'
    
    def test_update_todo_no_data(self, client, sample_todo):
        """Test updating todo with no data"""
        response = client.put(f'/api/todos/{sample_todo}',
                             data='',
                             content_type='application/json')
        # Empty string causes JSON decode error, resulting in 500
        assert response.status_code == 500
        data = json.loads(response.data)
        assert 'error' in data
    
    def test_update_todo_strips_whitespace(self, client, sample_todo):
        """Test that updated title and description are stripped"""
        update_data = {
            'title': '  Updated Title  ',
            'description': '  Updated description  '
        }
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['title'] == 'Updated Title'
        assert data['description'] == 'Updated description'
    
    def test_update_todo_completed_boolean_conversion(self, client, sample_todo):
        """Test that completed field is converted to boolean"""
        update_data = {'completed': 1}
        response = client.put(f'/api/todos/{sample_todo}',
                             data=json.dumps(update_data),
                             content_type='application/json')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert data['completed'] is True
        assert isinstance(data['completed'], bool)


class TestDeleteTodo:
    """Tests for DELETE /api/todos/<id> endpoint"""
    
    def test_delete_todo_success(self, client, sample_todo):
        """Test deleting an existing todo"""
        response = client.delete(f'/api/todos/{sample_todo}')
        assert response.status_code == 200
        data = json.loads(response.data)
        assert 'message' in data
        assert data['message'] == 'Todo deleted successfully'
        
        # Verify todo is actually deleted
        get_response = client.get(f'/api/todos/{sample_todo}')
        assert get_response.status_code == 404
    
    def test_delete_todo_not_found(self, client):
        """Test deleting a non-existent todo"""
        response = client.delete('/api/todos/9999')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Todo not found'
    
    def test_delete_todo_removes_from_list(self, client, multiple_todos):
        """Test that deleted todo is removed from the list"""
        # Delete the first todo
        response = client.delete(f'/api/todos/{multiple_todos[0]}')
        assert response.status_code == 200
        
        # Verify list has one less item
        get_response = client.get('/api/todos')
        data = json.loads(get_response.data)
        assert len(data) == 2


class TestErrorHandlers:
    """Tests for error handlers"""
    
    def test_404_error_handler(self, client):
        """Test 404 error handler for non-existent route"""
        response = client.get('/nonexistent')
        assert response.status_code == 404
        data = json.loads(response.data)
        assert 'error' in data
        assert data['error'] == 'Resource not found'


class TestDatabaseIntegration:
    """Tests for database integration and edge cases"""
    
    def test_todo_persists_after_creation(self, client):
        """Test that created todo persists in database"""
        todo_data = {'title': 'Persistent Todo'}
        create_response = client.post('/api/todos',
                                     data=json.dumps(todo_data),
                                     content_type='application/json')
        assert create_response.status_code == 201
        created_todo = json.loads(create_response.data)
        
        # Retrieve the todo
        get_response = client.get(f'/api/todos/{created_todo["id"]}')
        assert get_response.status_code == 200
        retrieved_todo = json.loads(get_response.data)
        assert retrieved_todo['title'] == 'Persistent Todo'
    
    def test_multiple_operations_on_same_todo(self, client, sample_todo):
        """Test multiple operations on the same todo"""
        # Update the todo
        update_data = {'title': 'Updated', 'completed': True}
        update_response = client.put(f'/api/todos/{sample_todo}',
                                    data=json.dumps(update_data),
                                    content_type='application/json')
        assert update_response.status_code == 200
        
        # Get the todo
        get_response = client.get(f'/api/todos/{sample_todo}')
        assert get_response.status_code == 200
        data = json.loads(get_response.data)
        assert data['title'] == 'Updated'
        assert data['completed'] is True
        
        # Delete the todo
        delete_response = client.delete(f'/api/todos/{sample_todo}')
        assert delete_response.status_code == 200
        
        # Verify it's gone
        final_get = client.get(f'/api/todos/{sample_todo}')
        assert final_get.status_code == 404


class TestTodoModel:
    """Tests for the Todo model"""
    
    def test_todo_to_dict(self, app):
        """Test Todo model to_dict method"""
        with app.app_context():
            todo = Todo(
                title='Model Test',
                description='Testing to_dict',
                completed=True
            )
            db.session.add(todo)
            db.session.commit()
            
            todo_dict = todo.to_dict()
            assert todo_dict['title'] == 'Model Test'
            assert todo_dict['description'] == 'Testing to_dict'
            assert todo_dict['completed'] is True
            assert 'id' in todo_dict
            assert 'created_at' in todo_dict
            assert 'updated_at' in todo_dict
    
    def test_todo_repr(self, app):
        """Test Todo model __repr__ method"""
        with app.app_context():
            todo = Todo(title='Repr Test')
            db.session.add(todo)
            db.session.commit()
            
            repr_str = repr(todo)
            assert 'Todo' in repr_str
            assert 'Repr Test' in repr_str
            assert str(todo.id) in repr_str

# Made with Bob
