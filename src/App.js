import React, { useState } from "react";

function App() {
  const [task, setTask] = useState("");       
  const [todos, setTodos] = useState([]);     

  const handleChange = (e) => {
    setTask(e.target.value);
  };

  const addTask = () => {
    if (task.trim() === "") return;   
    setTodos([...todos, task]);       
    setTask("");                     
  };

 
  const deleteTask = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", backgroundColor: "lightblue", minHeight: "100vh" }}>

      <h1>To-Do App </h1>

      <input
        type="text"
        value={task}
        onChange={handleChange}
        placeholder="Enter a task"
      />
      <button onClick={addTask}>Add</button>

   
      <ul style={{ listStyle: "none", padding: 0 }}>
        {todos.map((item, index) => (
          <li key={index} style={{ margin: "10px 0" }}>
            {item}{" "}
            <button onClick={() => deleteTask(index)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
