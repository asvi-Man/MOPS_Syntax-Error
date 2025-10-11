import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Login from "./components/Login";
import Signup from "./components/Signup";
import RoleSelection from "./components/RoleSelection";
import DashboardPatient from "./components/DashboardPatient";
import DashboardHospital from "./components/DashboardHospital";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/select-role" element={<RoleSelection />} />
          <Route path="/dashboard/patient" element={<DashboardPatient />} />
          <Route path="/dashboard/hospital" element={<DashboardHospital />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
