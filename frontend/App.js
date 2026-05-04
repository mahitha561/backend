import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    const res = await axios.get("http://BACKEND_URL:5000/list");
    setTodos(res.data);
  };

  const addTodo = async () => {
    await axios.post("http://BACKEND_URL:5000/add", { task });
    fetchTodos();
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div>
      <h2>Todo App</h2>
      <input onChange={e => setTask(e.target.value)} />
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map(t => <li key={t.id}>{t.task}</li>)}
      </ul>
    </div>
  );
}

export default App;
