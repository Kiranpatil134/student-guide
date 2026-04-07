// pages/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login as loginApi } from "../api";
import { useAuth } from "../App";
import "./Auth.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState({ email: "", password: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError("Please fill in all fields."); return; }
    setLoading(true);
    try {
      const res = await loginApi(form);
      login(res.data.token, res.data.user);
      navigate("/form");
    } catch (err) {
      setError(err.response?.data?.error || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <span className="auth-logo">🌱 PathFinder</span>
          <h2>Welcome back, Explorer 👋</h2>
          <p>Your career journey continues here. Log in to access your profile, test, and results.</p>
          <ul className="auth-perks">
            {["Personalized career recommendations", "Psychological health insights", "Academic strength report"].map(p => (
              <li key={p}><span>✓</span> {p}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap animate-fadeUp">
          <h2>Log In</h2>
          <p className="auth-subtitle">Continue your career discovery journey</p>

          {error && <div className="alert alert-error mt-2">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input id="login-email" type="email" name="email" placeholder="you@example.com"
                     value={form.email} onChange={handleChange} autoComplete="email" />
            </div>
            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input id="login-password" type="password" name="password" placeholder="••••••••"
                     value={form.password} onChange={handleChange} autoComplete="current-password" />
            </div>
            <button id="btn-login-submit" type="submit" className="btn btn-primary btn-full btn-lg mt-3" disabled={loading}>
              {loading ? "Logging in…" : "Log In →"}
            </button>
          </form>

          <p className="auth-switch mt-3">
            Don't have an account? <Link to="/signup">Sign up free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
