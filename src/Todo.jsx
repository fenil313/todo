import React, { useState, useEffect } from "react"; // 1. Import useEffect
import "./Todo.css";

function Todo() {
  const [txt, settxt] = useState("");
  
  // 2. Initialize state from localStorage
  const [todos, setTodos] = useState(() => {
    // Get saved todos from localStorage
    const savedTodos = localStorage.getItem("todos");
    // If there are saved todos, parse them back into an array
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      // Otherwise, return an empty array
      return [];
    }
  });

  const [editIndex, seteditIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  // 3. Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]); // This effect runs only when the 'todos' state changes

  // Update state when user types
  const handleInputChange = (e) => {
    settxt(e.target.value);
    if (errorMsg) setErrorMsg("");
  };

  const addOrUpdateTask = () => {
    if (txt.trim() === "") {
      setErrorMsg("Task cannot be empty ⚠️");
      return;
    }

    if (editIndex !== null) {
      // UPDATE MODE
      const updatedTodos = [...todos];
      updatedTodos[editIndex] = txt;
      setTodos(updatedTodos);
      seteditIndex(null);
    } else {
      // ADD MODE
      // Using a new array reference ensures the key change triggers the CSS animation
      setTodos([...todos, txt]);
    }
    
    settxt("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addOrUpdateTask();
    }
  };

  const editTodo = (index) => {
    settxt(todos[index]);
    seteditIndex(index);
    document.querySelector('.input-group input').focus();
  };

  const deleteTodo = (index) => {
    const listItems = document.querySelectorAll('.Read li');
    
    if (listItems[index]) {
      listItems[index].style.animation = "fadeOutRight 0.4s ease forwards";
      
      setTimeout(() => {
        const newTodos = todos.filter((_, i) => i !== index);
        setTodos(newTodos);

        if (editIndex === index) {
          seteditIndex(null);
          settxt("");
        }
      }, 400); 
    } else {
      setTodos(todos.filter((_, i) => i !== index));
    }
  };

  return (
    <div className="todo-container">
      <h2>My Tasks</h2>

      <div className="input-group">
        <input
          type="text"
          value={txt}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder={editIndex !== null ? "Update task..." : "Add a new mission..."}
        />
        <button onClick={addOrUpdateTask}>
          {editIndex !== null ? "Save" : "Add"}
        </button>
      </div>

      {/* Custom Error Message */}
      {errorMsg && <div className={`error-msg ${errorMsg ? 'visible' : ''}`}>{errorMsg}</div>}

      <ul className="Read">
        {todos.length === 0 ? (
          <li className="empty-state">
            No tasks found. 
          </li>
        ) : (
          todos.map((task, index) => (
            <li key={index}>
              <span>{task}</span>
              <div className="btn-group">
                <button className="edit-btn" onClick={() => editTodo(index)}>
                  Edit
                </button>
                <button className="delete-btn" onClick={() => deleteTodo(index)}>
                  Delete
                </button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default Todo;
