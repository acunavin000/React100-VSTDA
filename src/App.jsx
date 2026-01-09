import './App.css'
import React, { useState } from "react";

const App = () => {
  const [todos, setTodos] = useState([]);

  // Create form state
  const [newText, setNewText] = useState("");
  const [newPriority, setNewPriority] = useState("1");

  // Edit form state
  const [editTodoId, setEditTodoId] = useState(null);
  const [editText, setEditText] = useState("");
  const [editPriority, setEditPriority] = useState("1");

  // Add new todo
  const handleCreateTodo = (e) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newTodo = {
      id: Date.now(),
      text: newText.trim(),
      priority: newPriority, // store as string, coerce when using
      completed: false,
    };

    setTodos((prev) => [...prev, newTodo]);
    setNewText("");
    setNewPriority("1");
  };

  // Start editing
  const handleStartEdit = (todo) => (e) => {
    e.preventDefault();
    setEditTodoId(todo.id);
    setEditText(todo.text);
    setEditPriority(String(todo.priority));
  };

  // Save edited todo
  const handleUpdateTodo = (e) => {
    e.preventDefault();
    if (!editText.trim()) return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === editTodoId
          ? {
              ...todo,
              text: editText.trim(),
              priority: editPriority, // still string, we coerce when rendering
            }
          : todo
      )
    );

    setEditTodoId(null);
    setEditText("");
    setEditPriority("1");
  };

  // Delete todo
  const handleDeleteTodo = (id) => (e) => {
    e.preventDefault();
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  // Toggle completed
  const handleToggleCompleted = (id) => (e) => {
    const checked = e.target.checked;
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: checked } : todo
      )
    );
  };

  return (
    <div className="app-background">
    <div className="container my-4">
      <h1 className="mb-4">Very Simple Todo App</h1>

      {/* Add New Todo Card */}
      <div className="card mb-4">
        <div className="card-header">Add New Todo</div>
        <div className="card-body">
          <form onSubmit={handleCreateTodo}>
            <div className="mb-3">
              <label className="form-label">I want to...</label>
              <textarea
                data-testid="create-todo-text"
                className="form-control"
                rows="3"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                How much of a priority is this?
              </label>
              <select
                data-testid="create-todo-priority"
                className="form-select"
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value)}
              >
                {/* NOTE: tests expect 1 = HIGH, 3 = LOW */}
                <option value="1">High Priority (1)</option>
                <option value="2">Medium Priority (2)</option>
                <option value="3">Low Priority (3)</option>
              </select>
            </div>

            <button
              type="submit"
              data-testid="create-todo"
              className="btn btn-primary"
            >
              Add Todo
            </button>
          </form>
        </div>
      </div>

      {/* View Todos Card */}
      <div className="card">
        <div className="card-header">View Todos</div>
        <div className="card-body">
          {todos.length === 0 ? (
            <p>No todos yet. Add one above!</p>
          ) : (
            <ul className="list-group">
              {todos.map((todo) => {
                const priorityValue = Number(todo.priority);

                // 🔽 KEY PART: 1 = high, 2 = medium, 3 = low
                let priorityClass = "priority-low";
                if (priorityValue === 1) {
                  priorityClass = "priority-high";
                } else if (priorityValue === 2) {
                  priorityClass = "priority-medium";
                } else {
                  priorityClass = "priority-low";
                }

                return (
                  <li
                    key={todo.id}
                    data-testid="todo-item"
                    className={`list-group-item ${priorityClass}`}
                  >
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="form-check mb-2">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            checked={todo.completed}
                            onChange={handleToggleCompleted(todo.id)}
                            id={`todo-completed-${todo.id}`}
                          />
                          <label
                            className="form-check-label"
                            htmlFor={`todo-completed-${todo.id}`}
                          >
                            Completed
                          </label>
                        </div>

                        {editTodoId === todo.id ? (
                          <form onSubmit={handleUpdateTodo}>
                            <div className="mb-2">
                              <label>Description</label>
                              <textarea
                                data-testid="update-todo-text"
                                className="form-control"
                                rows="2"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                              />
                            </div>

                            <div className="mb-2">
                              <label>Priority</label>
                              <select
                                data-testid="update-todo-priority"
                                className="form-select"
                                value={editPriority}
                                onChange={(e) =>
                                  setEditPriority(e.target.value)
                                }
                              >
                                <option value="1">High Priority (1)</option>
                                <option value="2">Medium Priority (2)</option>
                                <option value="3">Low Priority (3)</option>
                              </select>
                            </div>

                            <button
                              type="submit"
                              data-testid="update-todo"
                              className="btn btn-success btn-sm"
                            >
                              Save
                            </button>
                          </form>
                        ) : (
                          <>
                            <p
                              style={{
                                textDecoration: todo.completed
                                  ? "line-through"
                                  : "none",
                                marginBottom: "0.25rem",
                              }}
                            >
                              {todo.text}
                            </p>
                            <small className="text-muted">
                              Priority: {priorityValue}
                            </small>
                          </>
                        )}
                      </div>

                      <div className="ms-3">
                        {editTodoId !== todo.id && (
                          <a
                            href="#"
                            data-testid="edit-todo"
                            onClick={handleStartEdit(todo)}
                            className="me-2"
                          >
                            Edit
                          </a>
                        )}
                        <a
                          href="#"
                          data-testid="delete-todo"
                          onClick={handleDeleteTodo(todo.id)}
                          className="text-danger"
                        >
                          Delete
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
    </div>
  );
};

export default App;
