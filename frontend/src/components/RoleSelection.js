import { useNavigate } from "react-router-dom";
import { auth } from "../firebase";

export default function RoleSelection() {
  const navigate = useNavigate();

  const handleRole = (role) => {
    if (role === "patient") navigate("/patient-details");
    else navigate("/doctor-details");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Select your role</h2>
      <button onClick={() => handleRole("patient")}>Patient</button>
      <button onClick={() => handleRole("doctor")}>Doctor</button>
    </div>
  );
}
