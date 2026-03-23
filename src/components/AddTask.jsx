import { useState } from "react";
import Input from "./Input";

export default function AddTask({ onTaskAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        placeholder="Add a task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        placeholder="Add a task description..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button
        className="bg-slate-500 text-white py-2 px-4 rounded-md font-medium"
        onClick={() => {
          if (!title.trim() || !description.trim()) {
            alert("Please fill in both title and description.");
            return;
          }
          onTaskAdd(title, description);
          setTitle("");
          setDescription("");
        }}
      >
        Add
      </button>
    </div>
  );
}
