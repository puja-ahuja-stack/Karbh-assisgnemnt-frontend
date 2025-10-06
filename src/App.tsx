import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import TaskList from "./pages/TaskList"; // user dashboard / task list
import { AdminRoute } from "./components/AdminRoute";

// Optional: AuthRoute for protecting user pages
import { AuthRoute } from "./components/AuthRoute"; // we'll create this

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Admin route */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />

        {/* Protected user dashboard / task list */}
        <Route
          path="/dashboard"
          element={
            <AuthRoute>
              <TaskList />
            </AuthRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
