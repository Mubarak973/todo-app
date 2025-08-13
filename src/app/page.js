"use client";
import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addTask = () => {
    if (task.trim() === "") return;
    const newTask = {
      text: task,
      date: new Date().toLocaleString(),
    };
    setTasks([...tasks, newTask]);
    setTask("");
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className={darkMode ? "bg-gray-900 text-white min-h-screen p-8" : "bg-white text-black min-h-screen p-8"}>
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-4">📝 To-Do List</h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mb-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Change Theme
        </button>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            placeholder="Enter a task"
            className="flex-1 border p-2 rounded text-black"
          />
          <button
            onClick={addTask}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        </div>

        <ul>
          {tasks.map((t, i) => (
            <li
              key={i}
              className="flex justify-between items-center p-2 border-b"
            >
              <span>
                {t.text} <br />
                <small className="text-gray-500">{t.date}</small>
              </span>
              <button
                onClick={() => removeTask(i)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
