
# PowerShell script to test all API endpoints
# Make sure the Flask app is running on http://localhost:5000

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "Testing Todo API Endpoints" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Test 1: Root endpoint
Write-Host "1. Testing GET / (Root endpoint)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/ -H "Content-Type: application/json"
Write-Host "`n"

# Test 2: Get all todos (empty)
Write-Host "2. Testing GET /api/todos (Get all todos - should be empty)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/api/todos -H "Content-Type: application/json"
Write-Host "`n"

# Test 3: Create a new todo
Write-Host "3. Testing POST /api/todos (Create new todo)" -ForegroundColor Yellow
$createResponse = curl.exe -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d '{\"title\":\"Buy groceries\",\"description\":\"Milk, eggs, bread\",\"completed\":false}'
Write-Host $createResponse
$todoId = ($createResponse | ConvertFrom-Json).id
Write-Host "`nCreated todo with ID: $todoId`n" -ForegroundColor Green

# Test 4: Get all todos (should have 1 item)
Write-Host "4. Testing GET /api/todos (Get all todos - should have 1 item)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/api/todos -H "Content-Type: application/json"
Write-Host "`n"

# Test 5: Get specific todo by ID
Write-Host "5. Testing GET /api/todos/$todoId (Get specific todo)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/api/todos/$todoId -H "Content-Type: application/json"
Write-Host "`n"

# Test 6: Update the todo
Write-Host "6. Testing PUT /api/todos/$todoId (Update todo)" -ForegroundColor Yellow
curl.exe -X PUT http://localhost:5000/api/todos/$todoId -H "Content-Type: application/json" -d '{\"title\":\"Buy groceries\",\"description\":\"Milk, eggs, bread, cheese\",\"completed\":true}'
Write-Host "`n"

# Test 7: Create another todo
Write-Host "7. Testing POST /api/todos (Create another todo)" -ForegroundColor Yellow
$createResponse2 = curl.exe -X POST http://localhost:5000/api/todos -H "Content-Type: application/json" -d '{\"title\":\"Finish project\",\"description\":\"Complete the todo app\",\"completed\":false}'
Write-Host $createResponse2
$todoId2 = ($createResponse2 | ConvertFrom-Json).id
Write-Host "`nCreated second todo with ID: $todoId2`n" -ForegroundColor Green

# Test 8: Get all todos (should have 2 items)
Write-Host "8. Testing GET /api/todos (Get all todos - should have 2 items)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/api/todos -H "Content-Type: application/json"
Write-Host "`n"

# Test 9: Delete the first todo
Write-Host "9. Testing DELETE /api/todos/$todoId (Delete first todo)" -ForegroundColor Yellow
curl.exe -X DELETE http://localhost:5000/api/todos/$todoId -H "Content-Type: application/json"
Write-Host "`n"

# Test 10: Get all todos (should have 1 item)
Write-Host "10. Testing GET /api/todos (Get all todos - should have 1 item)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/api/todos -H "Content-Type: application/json"
Write-Host "`n"

# Test 11: Try to get deleted todo (should return 404)
Write-Host "11. Testing GET /api/todos/$todoId (Get deleted todo - should return 404)" -ForegroundColor Yellow
curl.exe -X GET http://localhost:5000/api/todos/$todoId -H "Content-Type: application/json"
Write-Host "`n"

