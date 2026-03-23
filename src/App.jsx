import { useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";
import { useEffect } from "react";

export default function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem("tasks")) || [],
  );

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    console.log("Tasks Changed!");
  }, [tasks]);

  useEffect(() => {
    async function fetchTasks() {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=10",
      );
      const data = await response.json();
      setTasks(
        data.map((task) => {
          return { ...task, description: "", isDone: task.completed };
        }),
      );
    }
    fetchTasks();
  }, []);

  function onTaskToggle(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, isDone: !task.isDone } : task,
      ),
    );
  }

  function onTaskDelete(taskId) {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  }

  function onTaskAdd(title, description) {
    const newTask = {
      id: crypto.randomUUID() || Math.random().toString(36).substring(2, 9), // Fallback for older browsers
      title,
      description,
      isDone: false,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
    console.log("New task added:", newTask);
  }

  return (
    <div className="w-[500px] space-y-4">
      <h1 className="text-3xl text-slate-100 font-bold">Task Manager</h1>
      <AddTask onTaskAdd={onTaskAdd} />
      <Tasks
        tasks={tasks}
        onTaskToggle={onTaskToggle}
        onTaskDelete={onTaskDelete}
      />
    </div>
  );
}
