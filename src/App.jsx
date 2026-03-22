import "./App.css";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";

export default function App() {
  return (
    <div>
      <h1>Task Manager</h1>
      <AddTask />
      <Tasks />
    </div>
  );
}
