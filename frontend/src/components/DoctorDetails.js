import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebase";

export default function DoctorDetails() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [hospitalName, setHospitalName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return;
    await setDoc(doc(db, "users", user.uid), {
      name,
      hospitalName,
      role: "doctor",
    });
    navigate("/dashboard/hospital");
  };

  return (
    <div>
      <h2>Doctor Details</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Full Name" onChange={(e) => setName(e.target.value)} />
        <input placeholder="Hospital Name" onChange={(e) => setHospitalName(e.target.value)} />
        <button type="submit">Continue to Dashboard</button>
      </form>
    </div>
  );
}

