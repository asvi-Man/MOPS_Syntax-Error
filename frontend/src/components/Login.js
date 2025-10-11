import React, { useState } from "react";
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import { auth, db, googleProvider } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { doc, getDoc, setDoc } from "firebase/firestore";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function redirectBasedOnRole(uid) {
    try {
      const userDoc = await getDoc(doc(db, "users", uid));
      if (!userDoc.exists()) {
        navigate("/select-role");
        return;
      }
      const role = userDoc.data().role;
      if (role === "patient") navigate("/dashboard/patient");
      else if (role === "doctor") navigate("/dashboard/hospital");
      else navigate("/select-role");
    } catch {
      navigate("/select-role");
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
      await redirectBasedOnRole(userCredential.user.uid);
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        await setDoc(doc(db, "users", user.uid), {
          email: user.email,
          role: null,
          createdAt: new Date().toISOString(),
        });
      }

      await redirectBasedOnRole(user.uid);
    } catch (err) {
      setError(err.message || "Google login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-root">
      <div className="login-left"></div>
      <div className="login-right">
        <div className="login-form-container">
          <h2 className="login-heading">Login</h2>
          {error && <p className="login-error">{error}</p>}
          <form onSubmit={handleLogin} className="login-form">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="login-input"
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="login-input"
              required
            />
            <button type="submit" className="login-btn-1" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </button>
          </form>
          <div className="login-or">or</div>
          <button onClick={handleGoogleLogin} className="login-btn google-btn" disabled={loading}>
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
