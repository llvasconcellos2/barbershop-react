import { CheckIcon } from "lucide-react";
import { Trash2Icon, ChevronRightIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";
import ClassComponent from "./ClassComponent";

export default function Tasks({ tasks, onTaskToggle, onTaskDelete }) {
  const navigate = useNavigate();
  function onNavigate(task) {
    const queryParams = new URLSearchParams({
      title: task.title,
      description: task.description,
    }).toString();
    navigate(`task?${queryParams}`);
  }
  return (
    <>
      <ClassComponent />
      <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">
        {tasks.map((task) => (
          <li key={task.id} className="flex gap-2">
            <Button
              style={{
                textDecorationLine: task.isDone && "line-through",
                width: "100%",
                textAlign: "start",
              }}
              onClick={() => onTaskToggle(task.id)}
            >
              {task.isDone && <CheckIcon className="inline-block mr-2" />}
              {task.title}
            </Button>
            <Button onClick={() => onNavigate(task)}>
              <ChevronRightIcon />
            </Button>
            <Button onClick={() => onTaskDelete(task.id)}>
              <Trash2Icon />
            </Button>
          </li>
        ))}
      </ul>
    </>
  );
}
