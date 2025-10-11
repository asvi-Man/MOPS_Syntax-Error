import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import RoleSelection from "./components/RoleSelection";
import PatientDetails from "./components/PatientDetails";
import DoctorDetails from "./components/DoctorDetails";
import DashboardPatient from "./components/DashboardPatient";
import DashboardHospital from "./components/DashboardHospital";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/select-role" element={<RoleSelection />} />
          <Route path="/patient-details" element={<PatientDetails />} />
          <Route path="/doctor-details" element={<DoctorDetails />} />
          <Route path="/dashboard/patient" element={<DashboardPatient />} />
          <Route path="/dashboard/hospital" element={<DashboardHospital />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
