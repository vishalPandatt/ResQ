
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import DisasterDetails from "./pages/DisasterDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import UserDashboard from "./pages/UserDashboard";
import ReportDisaster from "./pages/ReportDisaster";
import AdminDashboard from "./pages/AdminDashboard";
import ManageDisasters from "./pages/ManageDisasters";
import VolunteerDashboard from "./pages/VolunteerDashboard";
import ManageAssignments from "./pages/ManageAssignments";
import SafetyGuides from "./pages/SafetyGuides";
import EmergencyContacts from "./pages/EmergencyContacts";

import ProtectedRoute from "./routes/ProtectedRoute";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* PUBLIC ROUTES */}
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/disasters/:id" element={<DisasterDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/safety-guides" element={<SafetyGuides />} />
            <Route path="/emergency-contacts" element={<EmergencyContacts />} />
          </Route>

          {/* USER, ADMIN AND VOLUNTEER ROUTES */}
          <Route
            element={
              <ProtectedRoute
                allowedRoles={["user", "admin", "volunteer"]}
              />
            }
          >
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/report-disaster" element={<ReportDisaster />} />
          </Route>

          {/* VOLUNTEER ONLY */}
          <Route
            element={<ProtectedRoute allowedRoles={["volunteer"]} />}
          >
            <Route
              path="/volunteer/dashboard"
              element={<VolunteerDashboard />}
            />
          </Route>

          {/* ADMIN ONLY */}
          <Route
            element={<ProtectedRoute allowedRoles={["admin"]} />}
          >
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/disasters" element={<ManageDisasters />} />
            <Route
              path="/admin/assignments"
              element={<ManageAssignments />}
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
