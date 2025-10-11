import React from "react";
import { useNavigate } from "react-router-dom";
import "./RoleSelection.css";
import MOPSLogo from "../assets/logo-full.png";
import DoctorImg from "../assets/DoctorImg.png";
import PatientImg from "../assets/PatientImg.png";

export default function RoleSelection() {
  const navigate = useNavigate();

  const handleSelect = (role) => {
    // update these routes later as you specify pages
    if (role === "doctor") navigate("/doctor-details");
    if (role === "patient") navigate("/patient-details");
  };

  return (
    <div className="role-page">
      <header className="role-header">
        <img src={MOPSLogo} alt="MOPS Logo" className="role-logo" />
      </header>

      <div className="role-card-outer">
        <div className="role-card">
          <h1 className="role-title">Who are you ?</h1>

          <div className="role-cards">
            <div className="role-item">
              <div className="role-illustration">
                <img src={DoctorImg} alt="Doctor" />
              </div>

              <div className="role-info">
                <h2 className="role-name">DOCTOR</h2>
                <p className="role-sub">I provide care</p>
                <button
                  className="role-btn"
                  onClick={() => handleSelect("doctor")}
                >
                  Select
                </button>
              </div>
            </div>

            <div className="role-item">
              <div className="role-illustration">
                <img src={PatientImg} alt="Patient" />
              </div>

              <div className="role-info">
                <h2 className="role-name">PATIENT</h2>
                <p className="role-sub">I receive care</p>
                <button
                  className="role-btn"
                  onClick={() => handleSelect("patient")}
                >
                  Select
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}