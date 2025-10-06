import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";
import type { ITask } from "../types";


export default function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState<ITask | null>(null);

  useEffect(() => {
    API.get(`/tasks/${id}`)
      .then((res) => setTask(res.data.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!task) return <p>Loading...</p>;

  const isOverdue = new Date(task.due_date) < new Date();

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded-md shadow space-y-3">
      <h2 className={`text-2xl font-bold ${isOverdue ? "text-red-500" : "text-gray-800"}`}>
        {task.title}
      </h2>
      <p className="text-gray-600">Status: <span className="capitalize">{task.status}</span></p>
      <p className="text-gray-600">Due: {task.due_date}</p>
      <p className="text-gray-600">Description: {task.description}</p>
      <p className="text-gray-600">Tags: {task.tags.map((t) => t.name).join(", ")}</p>
    </div>
  );
}
