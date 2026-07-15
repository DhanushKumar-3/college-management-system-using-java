import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./routes/PrivateRoute";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Faculty from "./pages/Faculty";
import Departments from "./pages/Departments";
import Courses from "./pages/Courses";
import Enrollment from "./pages/Enrollment";
import Attendance from "./pages/Attendance";
import Examination from "./pages/Examination";
import Fees from "./pages/Fees";
import Reports from "./pages/Reports";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />

          <Route
            path="/students"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "FACULTY"]}>
                <Students />
              </PrivateRoute>
            }
          />
          <Route
            path="/faculty"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <Faculty />
              </PrivateRoute>
            }
          />
          <Route
            path="/departments"
            element={
              <PrivateRoute allowedRoles={["ADMIN"]}>
                <Departments />
              </PrivateRoute>
            }
          />
          <Route path="/courses" element={<PrivateRoute><Courses /></PrivateRoute>} />
          <Route
            path="/enrollment"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "FACULTY"]}>
                <Enrollment />
              </PrivateRoute>
            }
          />
          <Route path="/attendance" element={<PrivateRoute><Attendance /></PrivateRoute>} />
          <Route path="/examination" element={<PrivateRoute><Examination /></PrivateRoute>} />
          <Route
            path="/fees"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "STUDENT"]}>
                <Fees />
              </PrivateRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <PrivateRoute allowedRoles={["ADMIN", "FACULTY"]}>
                <Reports />
              </PrivateRoute>
            }
          />

          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
