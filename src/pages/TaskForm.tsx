import { useState } from "react";
import API from "../api/api";
import type { ITask } from "../types";

interface TaskFormProps {
  task?: ITask;
  onSuccess: () => void;
}

export default function TaskForm({ task, onSuccess }: TaskFormProps) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [status, setStatus] = useState(task?.status || "pending");
  const [dueDate, setDueDate] = useState(task?.due_date || "");
  const [tags, setTags] = useState<string>(task?.tags.map((t) => t.name).join(", ") || "");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    try {
      const data = {
        title,
        description,
        status,
        due_date: dueDate,
        tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
      };
      if (task) {
        await API.put(`/tasks/${task.id}`, data);
        alert("Task updated successfully");
      } else {
        await API.post("/tasks", data);
        alert("Task created successfully");
      }
      onSuccess();
      // Reset form if new task
      if (!task) {
        setTitle("");
        setDescription("");
        setStatus("pending");
        setDueDate("");
        setTags("");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {error && <p className="text-red-500">{error}</p>}
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
        className="w-full px-3 py-2 border rounded-md"
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3 py-2 border rounded-md"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="w-full px-3 py-2 border rounded-md"
      >
        <option value="pending">Pending</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="w-full px-3 py-2 border rounded-md"
      />
      <input
        type="text"
        placeholder="Tags (comma separated)"
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        className="w-full px-3 py-2 border rounded-md"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors"
      >
        {task ? "Update" : "Create"} Task
      </button>
    </form>
  );
}
