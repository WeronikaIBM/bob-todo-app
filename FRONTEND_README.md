# Todo App Frontend

A modern, responsive frontend for the Todo application built with vanilla HTML, CSS, and JavaScript.

## Features

✨ **Clean & Modern Design**
- Beautiful gradient header
- Smooth animations and transitions
- Professional UI with rounded corners and shadows

📱 **Fully Responsive**
- Mobile-first design
- Adapts seamlessly to all screen sizes
- Touch-friendly interface

🎯 **Core Functionality**
- Add new todos with input validation
- Mark todos as complete/incomplete
- Delete individual todos
- Filter todos (All, Active, Completed)
- Clear all completed todos at once
- Real-time todo counts

🔔 **User Feedback**
- Toast notifications for actions
- Loading states
- Empty state messages
- Confirmation dialogs for destructive actions

♿ **Accessibility**
- Keyboard navigation support
- Focus indicators
- Reduced motion support for accessibility
- Semantic HTML structure

## Files Structure

```
todo-app/
├── index.html      # Main HTML structure
├── styles.css      # Responsive CSS styling
├── app.js          # JavaScript for API interactions
└── backend/        # Flask backend (separate)
```

## Getting Started

### Prerequisites

1. **Backend must be running** on `http://localhost:5000`
   - Navigate to the `backend/` directory
   - Follow the backend setup instructions
   - Start the Flask server: `python app.py`

### Running the Frontend

1. **Option 1: Open directly in browser**
   ```bash
   # Simply open index.html in your browser
   start index.html  # Windows
   open index.html   # macOS
   xdg-open index.html  # Linux
   ```

2. **Option 2: Use a local server (recommended)**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server -p 8000
   
   # Then open http://localhost:8000 in your browser
   ```

## Usage Guide

### Adding a Todo
1. Type your todo in the input field
2. Click the "Add Todo" button or press Enter
3. The todo will appear at the top of the list

### Managing Todos
- **Complete**: Click the circle checkbox to mark as complete
- **Delete**: Click the trash icon (🗑️) to delete
- **Filter**: Use the tabs (All, Active, Completed) to filter todos

### Bulk Actions
- **Clear Completed**: Click the "Clear Completed" button to remove all completed todos

## API Integration

The frontend communicates with the Flask backend API:

- `GET /api/todos` - Fetch all todos
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

### API Configuration

The API base URL is configured in `app.js`:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

If your backend runs on a different port, update this constant.

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- **Desktop**: > 640px
- **Mobile**: ≤ 640px
- **Small Mobile**: ≤ 400px

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... more variables */
}
```

### API Endpoint
Change the API URL in `app.js`:
```javascript
const API_BASE_URL = 'http://your-api-url.com/api';
```

## Troubleshooting

### Todos not loading?
- ✅ Check if the backend is running on port 5000
- ✅ Open browser console (F12) to check for errors
- ✅ Verify CORS is enabled in the backend

### Styling issues?
- ✅ Clear browser cache (Ctrl+Shift+R / Cmd+Shift+R)
- ✅ Check if `styles.css` is loaded in the Network tab

### API errors?
- ✅ Check backend logs for errors
- ✅ Verify the API endpoint URL is correct
- ✅ Ensure the backend database is initialized

## Performance

- **Lightweight**: No external dependencies
- **Fast**: Vanilla JavaScript for optimal performance
- **Efficient**: Minimal DOM manipulation
- **Optimized**: CSS animations use GPU acceleration

## Security

- ✅ XSS protection with HTML escaping
- ✅ Input validation (max 200 characters)
- ✅ Confirmation dialogs for destructive actions

## Future Enhancements

Potential features to add:
- [ ] Edit todo inline
- [ ] Drag and drop reordering
- [ ] Due dates and priorities
- [ ] Categories/tags
- [ ] Search functionality
- [ ] Dark mode toggle
- [ ] Local storage backup
- [ ] Keyboard shortcuts

## License

This project is part of the Todo App and follows the same license.

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify backend is running correctly
3. Review the API documentation in `backend/README.md`

---

**Built with ❤️ using Vanilla JavaScript**