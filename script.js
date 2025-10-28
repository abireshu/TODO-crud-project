// --- Configuration ---
const SERVER_URL = "http://localhost:8080";

// --- TODO CRUD FUNCTIONS (Unsecured) ---

// 1. READ ALL TODOS (GET /api/v1/todo)
function loadTodos() {
    // 🚨 IMPORTANT: Removed all JWT-related checks and headers for testing
    
    // Fetch all todos
    fetch(`${SERVER_URL}/api/v1/todo`, {
        method: "GET",
    })
    .then(Response => {
        // Handle non-OK response status (e.g., 404, 500)
        if (!Response.ok) {
            // Use Response.text() as the error response might not be JSON
            return Response.text().then(text => {
                throw new Error(text || "Failed to get todos.");
            });
        }
        return Response.json();
    })
    .then((Todos) => {
        const todoList = document.getElementById("todo-list");
        todoList.innerHTML = ""; // Clear existing list

        if (!Todos || Todos.length === 0) {
            todoList.innerHTML = '<p id="empty-message">No todos yet. Add one</p>';
        } else {
            Todos.forEach(todo => {
                todoList.appendChild(createTodoCard(todo));
            });
        }
    })
    .catch(error => {
        alert("Load Todos Error: " + error.message);
    });
}

// 2. CREATE TODO (POST /api/v1/todo/create)
function addTodo() {
    const input = document.getElementById("new-todo");
    const todotext = input.value.trim();

    if (todotext === "") {
        alert("Todo title cannot be empty.");
        return;
    }

    // Your controller uses /api/v1/todo/create for POST
    fetch(`${SERVER_URL}/api/v1/todo/create`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        // Only sending data required for creation
        body: JSON.stringify({ title: todotext, completed: false })
    })
    .then(Response => {
        if (!Response.ok) {
            return Response.text().then(text => {
                throw new Error(text || "Failed to add todo.");
            });
        }
        return Response.json();
    })
    .then((newTodo) => {
        input.value = ""; // Clear input field
        loadTodos(); // Refresh the list
    })
    .catch(error => {
        alert("Add Todo Error: " + error.message);
    });
}

// 3. UPDATE TODO (PUT /api/v1/todo)
function updateTodoStatus(todo) {
    // The PUT method sends the entire updated object to the base path
    fetch(`${SERVER_URL}/api/v1/todo`, {
        method: "PUT",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify(todo)
    })
    .then(Response => {
        if (!Response.ok) {
            return Response.text().then(text => {
                throw new Error(text || "Failed to update todo.");
            });
        }
        return Response.json();
    })
    .then(() => loadTodos())
    .catch(error => {
        alert("Update Error: " + error.message);
    });
}

// 4. DELETE TODO (DELETE /api/v1/todo/{id})
function deleteTodo(id) {
    // The DELETE method uses the ID as a path variable
    fetch(`${SERVER_URL}/api/v1/todo/${id}`, {
        method: "DELETE",
    })
    .then(Response => {
        if (!Response.ok) {
            // Check for 204 No Content (often returned for successful DELETE)
            if (Response.status === 204) {
                 return; // Successful delete, no data to parse
            }
            return Response.text().then(text => {
                throw new Error(text || "Failed to delete.");
            });
        }
        return Response.text(); // Assuming success returns text/nothing
    })
    .then(() => loadTodos())
    .catch(error => {
        alert("Delete Error: " + error.message);
    });
}

// --- HTML ELEMENT CREATION (Your existing code) ---

function createTodoCard(todo) {
    // This part remains unchanged and uses the data fetched by loadTodos()
    const card = document.createElement("div");
    card.className = "todo-card";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isCompleted;
    checkbox.addEventListener("change", function () {
        const updatedTodo = { id: todo.id, title: todo.title, isCompleted: checkbox.checked };
        updateTodoStatus(updatedTodo);
    });

    const span = document.createElement("span");
    span.textContent = todo.title;
    if (todo.isCompleted) {
        span.style.textDecoration = "line-through";
        span.style.color = "#aaa";
    }
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "x";
    deleteBtn.onclick = function () { deleteTodo(todo.id); };

    card.appendChild(checkbox);
    card.appendChild(span);
    card.appendChild(deleteBtn);
    return card;
}


// --- INITIALIZATION ---
// This function runs when todos.html loads.
document.addEventListener("DOMContentLoaded", function () {
    // This condition ensures loadTodos() is only called on todos.html
    if (document.getElementById("todo-list")) {
        loadTodos();
    }
});

// NOTE: The login() and register() functions are not needed on todos.html
// but if you kept them, ensure the URL uses backticks: `${SERVER_URL}/auth/login`