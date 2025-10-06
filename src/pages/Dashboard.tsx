import { useEffect, useState } from "react";
import API from "../api/api";
import type { ITask, IUser } from "../types";
import TaskList from "./TaskList";
import TaskForm from "./TaskForm";

export default function Dashboard() {
  const [user, setUser] = useState<IUser | null>(null);
  const [tasksUpdated, setTasksUpdated] = useState(false); // trigger refresh after create/edit

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get("/auth/profile");
        setUser(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-blue-500 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">Task Management</h1>
        <div>Logged in as: {user?.name}</div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-4 space-y-6">
        {/* Add Task Form */}
        <div className="bg-white p-4 rounded-md shadow">
          <h2 className="font-semibold mb-2">Add / Edit Task</h2>
          <TaskForm
            onSuccess={() => setTasksUpdated((prev) => !prev)}
          />
        </div>

        {/* Task List */}
        <div className="bg-white p-4 rounded-md shadow">
          <h2 className="font-semibold mb-2">Tasks</h2>
          <TaskList key={tasksUpdated ? 1 : 0} />
        </div>
      </div>
    </div>
  );
}
