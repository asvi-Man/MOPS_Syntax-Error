import React, { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, db, googleProvider } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import "./Login.css"; // Import CSS file

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const redirectBasedOnRole = async (uid) => {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (!userDoc.exists()) {
      navigate("/select-role");
      return;
    }
    const role = userDoc.data().role;
    if (role === "patient") navigate("/dashboard/patient");
    else if (role === "doctor") navigate("/dashboard/hospital");
    else navigate("/select-role");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      const user = userCredential.user;
      await redirectBasedOnRole(user.uid);
    } catch (err) {
      alert("Login failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;
      await redirectBasedOnRole(user.uid);
    } catch (err) {
      alert("Google login failed: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-left">
        <div className="login-overlay">
          
        </div>
      </div>
      <div className="login-right">
        <div className="login-form-container">
          <h2 className="login-heading">Sign In</h2>
          <form onSubmit={handleLogin}>
            <input
              required
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              className="login-input"
            />
            <input
              required
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="login-input"
            />
            <button type="submit" disabled={loading} className="login-btn">
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
          <div style={{ textAlign: "center", margin: "18px 0" }}>
            <span>or</span>
          </div>
          <button onClick={handleGoogleLogin} disabled={loading} className="login-btn google-btn">
            {loading ? "Please wait..." : "Sign in with Google"}
          </button>
          <p className="login-desc">
            New user? <Link to="/signup">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
