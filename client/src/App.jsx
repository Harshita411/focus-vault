import { Navigate, Route, Routes } from "react-router-dom";
import PageWrapper from "./components/layout/PageWrapper";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import { ThemeProvider } from "./context/ThemeContext";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register"; // 👈 Import the new page
import Dashboard from "./pages/dashboard/Dashboard";

function App() {
  return (
    <ThemeProvider>
      <PageWrapper>
        <Routes>
          {/* Default redirect to Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />{" "}
          {/* 👈 Add this line */}
          {/* Protected Routes (Only logged in users) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </PageWrapper>
    </ThemeProvider>
  );
}

export default App;
