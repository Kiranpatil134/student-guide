// pages/Signup.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signup as signupApi } from "../api";
import { useAuth } from "../App";
import "./Auth.css";

export default function Signup() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm]     = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError]   = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError("Please fill in all fields."); return; }
    if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
    if (form.password !== form.confirm) { setError("Passwords do not match."); return; }

    setLoading(true);
    try {
      const res = await signupApi({ name: form.name, email: form.email, password: form.password });
      login(res.data.token, res.data.user);
      navigate("/form");
    } catch (err) {
      setError(err.response?.data?.error || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <div className="auth-left-content">
          <span className="auth-logo">🌱 PathFinder</span>
          <h2>Your Journey Starts Here ✨</h2>
          <p>Create a free account and discover the career path that truly fits your personality and strengths.</p>
          <ul className="auth-perks">
            {["Free forever — no hidden costs", "Takes only 5 minutes", "Based on science & ML", "Made for Indian students"].map(p => (
              <li key={p}><span>✓</span> {p}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-wrap animate-fadeUp">
          <h2>Create Account</h2>
          <p className="auth-subtitle">Join thousands of students finding clarity</p>

          {error && <div className="alert alert-error mt-2">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label htmlFor="signup-name">Full Name</label>
              <input id="signup-name" type="text" name="name" placeholder="Rahul Sharma"
                     value={form.name} onChange={handleChange} autoComplete="name" />
            </div>
            <div className="form-group">
              <label htmlFor="signup-email">Email Address</label>
              <input id="signup-email" type="email" name="email" placeholder="rahul@example.com"
                     value={form.email} onChange={handleChange} autoComplete="email" />
            </div>
            <div className="form-group">
              <label htmlFor="signup-password">Password</label>
              <input id="signup-password" type="password" name="password" placeholder="Min. 6 characters"
                     value={form.password} onChange={handleChange} autoComplete="new-password" />
            </div>
            <div className="form-group">
              <label htmlFor="signup-confirm">Confirm Password</label>
              <input id="signup-confirm" type="password" name="confirm" placeholder="Re-enter password"
                     value={form.confirm} onChange={handleChange} autoComplete="new-password" />
            </div>
            <button id="btn-signup-submit" type="submit" className="btn btn-primary btn-full btn-lg mt-3" disabled={loading}>
              {loading ? "Creating account…" : "Create Account →"}
            </button>
          </form>

          <p className="auth-switch mt-3">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
