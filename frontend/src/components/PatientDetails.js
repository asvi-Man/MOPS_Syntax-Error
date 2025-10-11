import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function PatientDetails() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [aadhar, setAadhar] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;
    await setDoc(doc(db, "users", user.uid), {
      name,
      aadhar,
      role: "patient",
    });
    navigate("/dashboard/patient");
  };

  return (
    <div>
      <h2>Patient Details</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Aadhaar Number" onChange={(e) => setAadhar(e.target.value)} />
        <button type="submit">Continue to Dashboard</button>
      </form>
    </div>
  );
}
