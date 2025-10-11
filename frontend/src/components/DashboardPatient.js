import React from "react";
import "./DashboardPatient.css";
import MOPSLogo from "../assets/logo.png"; // your logo in src/assets
import { Link } from "react-router-dom";

const DashboardPatient = () => {
  return (
    <div className="mops-container">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src={MOPSLogo} alt="MOPS Logo" className="logo-1" />
          <h2 className="logo-text-1">
            MOPS <span>Medical Onchain Patient System</span>
          </h2>
        </div>

        <ul className="sidebar-menu">
          <li className="active">Medical Health Profile</li>
          <li>
            <Link to="/medication" className="link-item">
              Medication & Prescription
            </Link>
          </li>
          <li>
            <Link to="/insurance" className="link-item">
              Insurance Details
            </Link>
          </li>
          <li>
            <Link to="/immunization" className="link-item">
              Immunization Records
            </Link>
          </li>
          <li>
            <Link to="/labreports" className="link-item">
              Lab Reports and Records
            </Link>
          </li>
          <li>
            <Link to="/surgical" className="link-item">
              Surgical History
            </Link>
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="content">
        <div className="profile-box">
          <h2>MEDICAL HEALTH PROFILE -</h2>
          <h3>PERSONAL DETAILS</h3>

          <div className="form-grid">
            <div className="form-item">
              <label>Name</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Weight</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Age</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Respiratory Rate (per min)</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Gender</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Vision Right Eye</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Date of Birth</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Vision Left Eye</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Alcohol Intake</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Colour Vision</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Height</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Blood Group</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Identification Mark</label>
              <input type="text" />
            </div>
            <div className="form-item">
              <label>Allergies</label>
              <input type="text" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPatient;