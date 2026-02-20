/*
 * ============================================================================
 * TODO APP - FRONTEND APPLICATION
 * ============================================================================
 * This is a single-page application (SPA) that manages a todo list.
 * It communicates with a backend API to persist data and provides a
 * responsive user interface for managing tasks.
 *
 * Key Concepts Covered:
 * - Asynchronous JavaScript (async/await)
 * - RESTful API communication
 * - Error handling with try-catch
 * - DOM manipulation
 * - Event-driven programming
 * ============================================================================
 */

// ============================================================================
// CONFIGURATION & STATE MANAGEMENT
// ============================================================================

/**
 * API_BASE_URL: The base URL for our backend API
 *
 * This constant defines where our backend server is running. All API requests
 * will be made to endpoints that start with this URL. For example:
 * - GET http://localhost:5000/api/todos (fetch all todos)
 * - POST http://localhost:5000/api/todos (create a new todo)
 *
 * In production, this would be changed to your actual server URL.
 */
const API_BASE_URL = 'http://localhost:5000/api';

/**
 * Application State Variables
 *
 * These variables hold the current state of our application in memory.
 * They act as a "single source of truth" for what the UI should display.
 */

// todos: Array that stores all todo items fetched from the API
// Each todo object has properties like: { id, title, completed, created_at }
let todos = [];

// currentFilter: Tracks which filter is active ('all', 'active', or 'completed')
// This determines which todos are visible to the user
let currentFilter = 'all';

/**
 * DOM Element References
 *
 * We cache references to frequently-used DOM elements for better performance.
 * Instead of searching the DOM every time we need an element, we store the
 * reference once and reuse it. This is more efficient than calling
 * document.getElementById() repeatedly.
 */
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const emptyState = document.getElementById('emptyState');
const loadingState = document.getElementById('loadingState');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');
const toast = document.getElementById('toast');

// ============================================================================
// APPLICATION INITIALIZATION
// ============================================================================

/**
 * DOMContentLoaded Event Listener
 *
 * This event fires when the HTML document has been completely loaded and parsed,
 * but before all images and stylesheets have finished loading. It's the perfect
 * time to initialize our app because:
 * 1. All DOM elements are available to access
 * 2. We can start loading data from the API
 * 3. We can set up event listeners
 *
 * Think of this as the "entry point" or "main()" function of our application.
 */
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();           // Fetch todos from the API and display them
    setupEventListeners(); // Set up all button clicks and keyboard events
});

// ============================================================================
// EVENT LISTENER SETUP
// ============================================================================

/**
 * setupEventListeners()
 *
 * PURPOSE: Attaches event listeners to interactive elements in the UI
 *
 * This function sets up all the ways users can interact with our app:
 * - Clicking buttons
 * - Pressing keyboard keys
 * - Filtering todos
 *
 * We separate this into its own function to keep our code organized and
 * make it easy to see all user interactions in one place.
 */
function setupEventListeners() {
    // Add todo on button click
    // When the user clicks the "Add Todo" button, call handleAddTodo()
    addBtn.addEventListener('click', handleAddTodo);
    
    // Add todo on Enter key
    // This provides a better user experience - users can press Enter
    // instead of clicking the button (keyboard accessibility)
    todoInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleAddTodo();
        }
    });
    
    // Filter buttons (All, Active, Completed)
    // Loop through each filter button and set up click handlers
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Get the filter type from the button's data-filter attribute
            currentFilter = btn.dataset.filter;
            
            // Update button styling to show which filter is active
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Re-render the todo list with the new filter applied
            renderTodos();
        });
    });
    
    // Clear completed button
    // Removes all completed todos when clicked
    clearCompletedBtn.addEventListener('click', handleClearCompleted);
}

// ============================================================================
// API FUNCTIONS - COMMUNICATING WITH THE BACKEND
// ============================================================================

/**
 * loadTodos()
 *
 * PURPOSE: Fetches all todos from the backend API and displays them
 *
 * WHY ASYNC/AWAIT?
 * - API calls take time (network latency, server processing)
 * - We don't want to freeze the browser while waiting for the response
 * - async/await lets us write asynchronous code that looks synchronous
 * - It's easier to read than callbacks or raw Promises
 *
 * HOW IT WORKS:
 * 1. The 'async' keyword makes this function return a Promise
 * 2. The 'await' keyword pauses execution until the Promise resolves
 * 3. While waiting, the browser can do other things (stay responsive)
 * 4. When the data arrives, execution continues from where it paused
 *
 * ERROR HANDLING:
 * - try-catch block catches any errors that occur during the API call
 * - This includes network errors, server errors, or parsing errors
 * - We show user-friendly error messages instead of crashing
 * - The loading state is hidden even if an error occurs (finally behavior)
 */
async function loadTodos() {
    try {
        // Show loading spinner to give user feedback
        showLoading(true);
        
        // FETCH API CALL:
        // fetch() returns a Promise that resolves to a Response object
        // await pauses here until the server responds
        const response = await fetch(`${API_BASE_URL}/todos`);
        
        // Check if the request was successful (status code 200-299)
        // response.ok is false for 4xx and 5xx status codes
        if (!response.ok) {
            throw new Error('Failed to load todos');
        }
        
        // Parse the JSON response body
        // response.json() also returns a Promise, so we await it
        // This converts the JSON string into a JavaScript array
        todos = await response.json();
        
        // Update the UI with the fetched todos
        renderTodos();
        
        // Hide loading spinner
        showLoading(false);
    } catch (error) {
        // ERROR HANDLING:
        // If anything goes wrong (network error, server error, etc.),
        // we catch it here and handle it gracefully
        
        // Log the error for debugging purposes
        console.error('Error loading todos:', error);
        
        // Show a user-friendly error message
        showToast('Failed to load todos', 'error');
        
        // Make sure to hide the loading spinner even if there was an error
        showLoading(false);
    }
}

/**
 * createTodo(title)
 *
 * PURPOSE: Creates a new todo item by sending a POST request to the API
 *
 * PARAMETERS:
 * @param {string} title - The text content of the new todo
 *
 * HOW POST REQUESTS WORK:
 * - POST is used to create new resources on the server
 * - We send data in the request body (the todo title)
 * - The server processes it, saves to database, and returns the created todo
 * - The returned todo includes server-generated fields (id, created_at)
 *
 * HTTP HEADERS:
 * - 'Content-Type: application/json' tells the server we're sending JSON
 * - This is required so the server knows how to parse the request body
 *
 * ERROR HANDLING:
 * - We check response.ok to see if the request succeeded
 * - If it failed, we parse the error message from the response
 * - We re-throw the error so the calling function can handle it
 * - This allows for centralized error handling in handleAddTodo()
 */
async function createTodo(title) {
    try {
        // Make a POST request to create a new todo
        const response = await fetch(`${API_BASE_URL}/todos`, {
            method: 'POST',  // POST = create new resource
            
            // Headers provide metadata about the request
            headers: {
                'Content-Type': 'application/json',  // We're sending JSON data
            },
            
            // Convert JavaScript object to JSON string for the request body
            // The server will receive: {"title": "Buy groceries"}
            body: JSON.stringify({ title }),
        });
        
        // Check if the request failed (4xx or 5xx status code)
        if (!response.ok) {
            // Try to get the error message from the server's response
            const error = await response.json();
            throw new Error(error.error || 'Failed to create todo');
        }
        
        // Parse the newly created todo from the response
        // The server returns the complete todo object with id, created_at, etc.
        const newTodo = await response.json();
        
        // Add the new todo to the BEGINNING of our local array
        // unshift() adds to the start, so new todos appear at the top
        todos.unshift(newTodo);
        
        // Update the UI to show the new todo
        renderTodos();
        
        // Show success message to the user
        showToast('Todo added successfully', 'success');
        
        // Return the new todo in case the caller needs it
        return newTodo;
    } catch (error) {
        // Log error for debugging
        console.error('Error creating todo:', error);
        
        // Show error message to user
        showToast(error.message, 'error');
        
        // Re-throw the error so the calling function knows it failed
        // This allows handleAddTodo() to handle the error appropriately
        throw error;
    }
}

/**
 * updateTodo(id, updates)
 *
 * PURPOSE: Updates an existing todo by sending a PUT request to the API
 *
 * PARAMETERS:
 * @param {number} id - The unique identifier of the todo to update
 * @param {object} updates - Object containing fields to update (e.g., {completed: true})
 *
 * HOW PUT REQUESTS WORK:
 * - PUT is used to update existing resources
 * - We include the resource ID in the URL: /api/todos/123
 * - We send only the fields that need to be updated
 * - The server merges the updates with the existing todo
 *
 * UPDATING LOCAL STATE:
 * - After the server confirms the update, we update our local todos array
 * - findIndex() locates the todo in our array by its id
 * - We replace the old todo with the updated one from the server
 * - This keeps our UI in sync with the database
 */
async function updateTodo(id, updates) {
    try {
        // Make a PUT request to update the todo
        // The URL includes the todo's ID: /api/todos/123
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'PUT',  // PUT = update existing resource
            
            headers: {
                'Content-Type': 'application/json',
            },
            
            // Send only the fields that need to be updated
            // Example: {completed: true} or {title: "New title"}
            body: JSON.stringify(updates),
        });
        
        // Check for errors
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to update todo');
        }
        
        // Get the updated todo from the server
        const updatedTodo = await response.json();
        
        // Find the todo in our local array and update it
        // findIndex() returns the position of the todo with matching id
        const index = todos.findIndex(t => t.id === id);
        if (index !== -1) {
            // Replace the old todo with the updated one
            todos[index] = updatedTodo;
        }
        
        // Re-render the UI to show the changes
        renderTodos();
        
        return updatedTodo;
    } catch (error) {
        console.error('Error updating todo:', error);
        showToast(error.message, 'error');
        throw error;
    }
}

/**
 * deleteTodo(id)
 *
 * PURPOSE: Deletes a todo by sending a DELETE request to the API
 *
 * PARAMETERS:
 * @param {number} id - The unique identifier of the todo to delete
 *
 * HOW DELETE REQUESTS WORK:
 * - DELETE is used to remove resources from the server
 * - We include the resource ID in the URL: /api/todos/123
 * - No request body is needed (we're not sending data, just deleting)
 * - The server removes the todo from the database
 *
 * UPDATING LOCAL STATE:
 * - After successful deletion, we remove the todo from our local array
 * - filter() creates a new array excluding the deleted todo
 * - This immediately updates the UI without needing to reload all todos
 */
async function deleteTodo(id) {
    try {
        // Make a DELETE request to remove the todo
        const response = await fetch(`${API_BASE_URL}/todos/${id}`, {
            method: 'DELETE',  // DELETE = remove resource
        });
        
        // Check for errors
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || 'Failed to delete todo');
        }
        
        // Remove the todo from our local array
        // filter() keeps all todos EXCEPT the one with the matching id
        // This creates a new array without the deleted todo
        todos = todos.filter(t => t.id !== id);
        
        // Update the UI to reflect the deletion
        renderTodos();
        
        // Show success message
        showToast('Todo deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting todo:', error);
        showToast(error.message, 'error');
        throw error;
    }
}

// ============================================================================
// EVENT HANDLERS - RESPONDING TO USER ACTIONS
// ============================================================================

/**
 * handleAddTodo()
 *
 * PURPOSE: Handles the user's request to add a new todo
 *
 * VALIDATION:
 * - We validate user input BEFORE making the API call
 * - This provides immediate feedback and prevents unnecessary API requests
 * - trim() removes whitespace from the beginning and end
 *
 * USER FEEDBACK:
 * - We disable the button and change its text while processing
 * - This prevents duplicate submissions (double-clicking)
 * - It also gives visual feedback that something is happening
 *
 * TRY-CATCH-FINALLY:
 * - try: Attempt to create the todo
 * - catch: Handle any errors (already handled in createTodo, so we just catch)
 * - finally: Always runs, even if there's an error - perfect for cleanup
 */
async function handleAddTodo() {
    // Get the input value and remove leading/trailing whitespace
    const title = todoInput.value.trim();
    
    // VALIDATION: Check if the input is empty
    if (!title) {
        showToast('Please enter a todo', 'error');
        return;  // Exit early if validation fails
    }
    
    // VALIDATION: Check if the input is too long
    if (title.length > 200) {
        showToast('Todo is too long (max 200 characters)', 'error');
        return;
    }
    
    try {
        // Disable the button to prevent duplicate submissions
        addBtn.disabled = true;
        addBtn.textContent = 'Adding...';
        
        // Call the API to create the todo (this is async, so we await it)
        await createTodo(title);
        
        // If successful, clear the input field
        todoInput.value = '';
        
        // Return focus to the input for better UX (user can add another todo)
        todoInput.focus();
    } catch (error) {
        // Error is already handled in createTodo() with showToast()
        // We just catch it here to prevent it from propagating further
    } finally {
        // FINALLY BLOCK: This runs whether the try succeeded or failed
        // It's perfect for cleanup code that should always execute
        
        // Re-enable the button
        addBtn.disabled = false;
        
        // Restore the button's original content
        addBtn.innerHTML = '<span class="btn-icon">+</span><span class="btn-text">Add Todo</span>';
    }
}

/**
 * handleToggleTodo(id)
 *
 * PURPOSE: Toggles a todo between completed and active states
 *
 * PARAMETERS:
 * @param {number} id - The ID of the todo to toggle
 *
 * HOW IT WORKS:
 * - Find the todo in our local array
 * - Toggle its completed status (true becomes false, false becomes true)
 * - Send the update to the API
 * - Show a celebration message when completing a todo
 */
async function handleToggleTodo(id) {
    // Find the todo in our local array
    const todo = todos.find(t => t.id === id);
    
    // Safety check: if todo doesn't exist, exit early
    if (!todo) return;
    
    try {
        // Toggle the completed status
        // !todo.completed flips the boolean: true -> false, false -> true
        await updateTodo(id, { completed: !todo.completed });
        
        // Show a celebration message when marking a todo as complete
        // (but not when marking it as incomplete)
        if (!todo.completed) {
            showToast('Todo completed! 🎉', 'success');
        }
    } catch (error) {
        // Error already handled in updateTodo
    }
}

/**
 * handleDeleteTodo(id)
 *
 * PURPOSE: Handles the deletion of a todo with user confirmation
 *
 * PARAMETERS:
 * @param {number} id - The ID of the todo to delete
 *
 * USER CONFIRMATION:
 * - We use confirm() to ask the user to confirm the deletion
 * - This prevents accidental deletions
 * - confirm() returns true if user clicks OK, false if they click Cancel
 */
async function handleDeleteTodo(id) {
    // Ask for confirmation before deleting
    // confirm() shows a browser dialog with OK and Cancel buttons
    if (!confirm('Are you sure you want to delete this todo?')) {
        return;  // User clicked Cancel, so exit without deleting
    }
    
    try {
        // User confirmed, so proceed with deletion
        await deleteTodo(id);
    } catch (error) {
        // Error already handled in deleteTodo
    }
}

/**
 * handleClearCompleted()
 *
 * PURPOSE: Deletes all completed todos at once
 *
 * PROMISE.ALL():
 * - We need to delete multiple todos (each requires an API call)
 * - Promise.all() runs multiple async operations in parallel
 * - It waits for ALL of them to complete before continuing
 * - This is much faster than deleting them one by one
 *
 * HOW PROMISE.ALL() WORKS:
 * 1. map() creates an array of Promises (one deleteTodo() call per completed todo)
 * 2. Promise.all() runs all these deletions simultaneously
 * 3. await pauses until ALL deletions are complete
 * 4. If ANY deletion fails, the whole operation fails (all-or-nothing)
 */
async function handleClearCompleted() {
    // Filter to get only completed todos
    const completedTodos = todos.filter(t => t.completed);
    
    // Check if there are any completed todos to clear
    if (completedTodos.length === 0) {
        showToast('No completed todos to clear', 'error');
        return;
    }
    
    // Ask for confirmation, showing how many todos will be deleted
    if (!confirm(`Delete ${completedTodos.length} completed todo(s)?`)) {
        return;
    }
    
    try {
        // Disable button and show loading state
        clearCompletedBtn.disabled = true;
        clearCompletedBtn.textContent = 'Clearing...';
        
        // Delete all completed todos IN PARALLEL using Promise.all()
        // map() creates an array of delete operations
        // Promise.all() waits for all of them to complete
        await Promise.all(completedTodos.map(todo => deleteTodo(todo.id)));
        
        showToast('Completed todos cleared', 'success');
    } catch (error) {
        // If any deletion fails, show an error
        showToast('Failed to clear some todos', 'error');
    } finally {
        // Re-enable button and restore text
        clearCompletedBtn.disabled = false;
        clearCompletedBtn.textContent = 'Clear Completed';
    }
}

// ============================================================================
// RENDER FUNCTIONS - UPDATING THE USER INTERFACE
// ============================================================================

/**
 * renderTodos()
 *
 * PURPOSE: Updates the UI to display the current list of todos
 *
 * This is the main rendering function that:
 * 1. Filters todos based on the current filter (all/active/completed)
 * 2. Updates the todo counts
 * 3. Shows/hides the empty state message
 * 4. Generates HTML for each todo and inserts it into the DOM
 * 5. Shows/hides the "Clear Completed" button
 *
 * FILTERING:
 * - We create a filtered copy of the todos array
 * - The original todos array is never modified
 * - This allows us to switch between filters without losing data
 *
 * DOM MANIPULATION:
 * - We use innerHTML to efficiently update the entire list at once
 * - map() transforms each todo object into an HTML string
 * - join('') combines all HTML strings into one
 */
function renderTodos() {
    // Start with all todos
    let filteredTodos = todos;
    
    // Apply the current filter
    if (currentFilter === 'active') {
        // Show only incomplete todos
        filteredTodos = todos.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        // Show only completed todos
        filteredTodos = todos.filter(t => t.completed);
    }
    // If currentFilter is 'all', we don't filter (show everything)
    
    // Update the todo counts in the filter buttons
    updateCounts();
    
    // Show/hide empty state based on whether there are todos to display
    if (filteredTodos.length === 0) {
        // No todos to show - hide the list and show empty state
        todoList.style.display = 'none';
        emptyState.style.display = 'block';
        
        // Customize the empty state message based on the current filter
        const emptyMessage = emptyState.querySelector('p');
        if (currentFilter === 'active') {
            emptyMessage.textContent = 'No active todos. Great job! 🎉';
        } else if (currentFilter === 'completed') {
            emptyMessage.textContent = 'No completed todos yet.';
        } else {
            emptyMessage.textContent = 'No todos yet. Add one to get started!';
        }
    } else {
        // We have todos to show - hide empty state and show the list
        todoList.style.display = 'block';
        emptyState.style.display = 'none';
    }
    
    // Generate HTML for all filtered todos and insert into the DOM
    // map() transforms each todo object into an HTML string
    // join('') combines all strings into one big HTML string
    todoList.innerHTML = filteredTodos.map(todo => createTodoElement(todo)).join('');
    
    // Show the "Clear Completed" button only if there are completed todos
    // some() returns true if at least one todo is completed
    const hasCompleted = todos.some(t => t.completed);
    clearCompletedBtn.style.display = hasCompleted ? 'inline-flex' : 'none';
}

/**
 * createTodoElement(todo)
 *
 * PURPOSE: Generates the HTML for a single todo item
 *
 * PARAMETERS:
 * @param {object} todo - The todo object containing id, title, completed, etc.
 * @returns {string} HTML string representing the todo item
 *
 * TEMPLATE LITERALS:
 * - We use backticks (`) to create multi-line strings
 * - ${} allows us to embed JavaScript expressions in the string
 * - This is cleaner than concatenating strings with +
 *
 * SECURITY:
 * - We use escapeHtml() to prevent XSS (Cross-Site Scripting) attacks
 * - This converts special characters like < > & into safe HTML entities
 * - Never insert user input directly into HTML without escaping!
 *
 * INLINE EVENT HANDLERS:
 * - onclick="handleToggleTodo(${todo.id})" attaches click handlers
 * - These functions are made global (see bottom of file)
 * - Alternative: addEventListener() is more modern but requires more code
 */
function createTodoElement(todo) {
    // Determine CSS classes based on todo state
    const completedClass = todo.completed ? 'completed' : '';
    const checkedClass = todo.completed ? 'checked' : '';
    
    // Return HTML string using template literal
    // Note: We escape the todo title to prevent XSS attacks
    return `
        <li class="todo-item ${completedClass}" data-id="${todo.id}">
            <div class="todo-checkbox ${checkedClass}" onclick="handleToggleTodo(${todo.id})"></div>
            <div class="todo-content">${escapeHtml(todo.title)}</div>
            <div class="todo-actions">
                <button class="icon-btn delete-btn" onclick="handleDeleteTodo(${todo.id})" title="Delete">
                    🗑️
                </button>
            </div>
        </li>
    `;
}

/**
 * updateCounts()
 *
 * PURPOSE: Updates the todo counts displayed in the filter buttons
 *
 * This function calculates and displays:
 * - Total number of todos (all)
 * - Number of active (incomplete) todos
 * - Number of completed todos
 *
 * These counts help users understand their todo list at a glance.
 */
function updateCounts() {
    // Calculate counts using array methods
    const allCount = todos.length;  // Total todos
    const activeCount = todos.filter(t => !t.completed).length;  // Incomplete todos
    const completedCount = todos.filter(t => t.completed).length;  // Completed todos
    
    // Update the DOM elements that display these counts
    document.getElementById('allCount').textContent = allCount;
    document.getElementById('activeCount').textContent = activeCount;
    document.getElementById('completedCount').textContent = completedCount;
}

// ============================================================================
// UI HELPER FUNCTIONS - SMALL UTILITIES FOR USER INTERFACE
// ============================================================================

/**
 * showLoading(show)
 *
 * PURPOSE: Shows or hides the loading spinner
 *
 * PARAMETERS:
 * @param {boolean} show - true to show loading, false to hide it
 *
 * USER FEEDBACK:
 * - Loading indicators are important for user experience
 * - They let users know the app is working, not frozen
 * - Without them, users might think the app is broken during API calls
 */
function showLoading(show) {
    if (show) {
        // Show loading spinner, hide everything else
        loadingState.style.display = 'block';
        emptyState.style.display = 'none';
        todoList.style.display = 'none';
    } else {
        // Hide loading spinner (other elements will be shown by renderTodos)
        loadingState.style.display = 'none';
    }
}

/**
 * showToast(message, type)
 *
 * PURPOSE: Displays a temporary notification message to the user
 *
 * PARAMETERS:
 * @param {string} message - The message to display
 * @param {string} type - The type of message ('success' or 'error')
 *
 * HOW IT WORKS:
 * - Sets the message text and CSS classes
 * - Adds 'show' class to make it visible (CSS handles the animation)
 * - Uses setTimeout() to automatically hide it after 3 seconds
 *
 * SETTIMEOUT():
 * - setTimeout() schedules a function to run after a delay
 * - The delay is in milliseconds (3000ms = 3 seconds)
 * - This is asynchronous - the code continues running immediately
 * - After 3 seconds, the callback function removes the 'show' class
 */
function showToast(message, type = 'success') {
    // Set the message text
    toast.textContent = message;
    
    // Set CSS classes for styling (success = green, error = red)
    toast.className = `toast ${type}`;
    
    // Add 'show' class to make it visible (triggers CSS animation)
    toast.classList.add('show');
    
    // Schedule the toast to hide after 3 seconds
    setTimeout(() => {
        toast.classList.remove('show');  // Remove 'show' class (triggers fade-out)
    }, 3000);  // 3000 milliseconds = 3 seconds
}

/**
 * escapeHtml(text)
 *
 * PURPOSE: Prevents XSS (Cross-Site Scripting) attacks by escaping HTML
 *
 * PARAMETERS:
 * @param {string} text - The user input to escape
 * @returns {string} The escaped HTML-safe string
 *
 * SECURITY CONCERN:
 * If a user enters: <script>alert('hacked!')</script>
 * Without escaping, this would execute as JavaScript!
 *
 * HOW IT WORKS:
 * - Create a temporary div element
 * - Set its textContent (this automatically escapes HTML)
 * - Read back the innerHTML (which contains the escaped version)
 *
 * EXAMPLE:
 * Input:  <script>alert('hi')</script>
 * Output: <script>alert('hi')</script>
 *
 * The browser will display the text literally instead of executing it.
 */
function escapeHtml(text) {
    // Create a temporary div element
    const div = document.createElement('div');
    
    // Setting textContent automatically escapes HTML special characters
    div.textContent = text;
    
    // innerHTML returns the escaped version
    return div.innerHTML;
}

// ============================================================================
// GLOBAL FUNCTION EXPOSURE
// ============================================================================

/**
 * Make functions globally accessible for inline event handlers
 *
 * WHY THIS IS NEEDED:
 * - Our functions are defined in this file's scope
 * - Inline onclick handlers (in HTML strings) run in the global scope
 * - Without this, onclick="handleToggleTodo(1)" would fail with "not defined"
 *
 * ALTERNATIVE APPROACH:
 * - Use addEventListener() instead of inline onclick
 * - This is more modern but requires event delegation for dynamic elements
 * - For simplicity, we use inline handlers and expose functions globally
 */
window.handleToggleTodo = handleToggleTodo;
window.handleDeleteTodo = handleDeleteTodo;

// Made with Bob
