import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";
import { db, auth } from "../firebase";
import "./PatientDetails.css";

export default function PatientDetails() {
  const navigate = useNavigate();

  // State for all fields from the medical health profile
  const [formData, setFormData] = useState({
    name: "",
    weight: "",
    age: "",
    respiratoryRate: "",
    gender: "",
    visionRightEye: "",
    dateOfBirth: "",
    visionLeftEye: "",
    alcoholIntake: "",
    colourVision: "",
    height: "",
    bloodGroup: "",
    identificationMark: "",
    allergies: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const user = auth.currentUser;
    if (!user) {
      alert("No logged in user, please login again.");
      return;
    }

    // Add role: patient to identify role explicitly
    try {
      await setDoc(doc(db, "users", user.uid), {
        ...formData,
        role: "patient",
      });
      // Navigate to patient dashboard after saving
      navigate("/dashboard/patient");
    } catch (err) {
      alert("Failed to save details: " + err.message);
    }
  };

  return (
    <div className="patient-details-container" style={{ maxWidth: "600px", margin: "auto", padding: "20px" }}>
      <h2>Medical Health Profile</h2>
      <form onSubmit={handleSubmit} style={{ display: "grid", gap: "16px", gridTemplateColumns: "1fr 1fr" }}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="weight" placeholder="Weight" value={formData.weight} onChange={handleChange} />
        <input name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
        <input name="respiratoryRate" placeholder="Respiratory Rate (per min)" value={formData.respiratoryRate} onChange={handleChange} />
        <input name="gender" placeholder="Gender" value={formData.gender} onChange={handleChange} />
        <input name="visionRightEye" placeholder="Vision Right Eye" value={formData.visionRightEye} onChange={handleChange} />
        <input name="dateOfBirth" placeholder="Date of Birth" value={formData.dateOfBirth} onChange={handleChange} />
        <input name="visionLeftEye" placeholder="Vision Left Eye" value={formData.visionLeftEye} onChange={handleChange} />
        <input name="alcoholIntake" placeholder="Alcohol Intake" value={formData.alcoholIntake} onChange={handleChange} />
        <input name="colourVision" placeholder="Colour Vision" value={formData.colourVision} onChange={handleChange} />
        <input name="height" placeholder="Height" value={formData.height} onChange={handleChange} />
        <input name="bloodGroup" placeholder="Blood Group" value={formData.bloodGroup} onChange={handleChange} />
        <input name="identificationMark" placeholder="Identification Mark" value={formData.identificationMark} onChange={handleChange} />
        <input name="allergies" placeholder="Allergies" value={formData.allergies} onChange={handleChange} />
        <div style={{ gridColumn: "span 2", textAlign: "center", marginTop: "15px" }}>
          <button type="submit" style={{ padding: "12px 32px", cursor: "pointer" }}>
            Save and Continue
          </button>
        </div>
      </form>
    </div>
  );
}
