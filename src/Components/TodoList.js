import React, { useState} from "react";

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const addTodo = () => {
    if (!title || !description) {
      alert("Please fill all fields to add a list");
      return;
    }

    setTodos([
      ...todos,
      { title: title, description: description, completed: false },
    ]);
    setTitle("");
    setDescription("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="gap">
        <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title"/>
        <input type="text" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description"/>
        <button onClick={addTodo} className="add">Add</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li key={index}>
            <input type="checkbox" checked={todo.completed} onChange={() => toggleComplete(index)} className="checkbox"/>
            <span style={{textDecoration: todo.completed ? "line-through" : "none",}}>{todo.title}: {todo.description}</span>
            <button onClick={() => deleteTodo(index)} className="btn">Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
