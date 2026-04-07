// pages/StudentForm.jsx — Multi-step academic profile form
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { saveProfile, getProfile } from "../api";
import "./StudentForm.css";

const INTERESTS = [
  "Mathematics","Physics","Chemistry","Biology","Computer Science",
  "Economics","History","Geography","Political Science","English Literature",
  "Art & Design","Music","Sports","Entrepreneurship","Social Work",
  "Psychology","Law","Medicine","Engineering","Architecture",
];

const HABITS = [
  { key: "study_hours", label: "Daily Study Hours", options: ["< 1 hr","1–2 hrs","2–4 hrs","4+ hrs"] },
  { key: "sleep_hours", label: "Sleep per Night",   options: ["< 5 hrs","5–6 hrs","7–8 hrs","8+ hrs"] },
  { key: "social_media", label: "Social Media Use", options: ["Rarely","1–2 hrs/day","2–4 hrs/day","4+ hrs/day"] },
  { key: "reading",     label: "Reading Habit",    options: ["Never","Occasionally","Weekly","Daily"] },
  { key: "extracurricular", label: "Extra-curricular Activity", options: ["None","Sports","Arts","Multiple activities"] },
];

const SUBJECTS = ["math","science","english","social","lang"];
const SUBJECT_LABELS = {
  math: "Mathematics", science: "Science", english: "English",
  social: "Social Studies", lang: "Second Language",
};

const emptyMarks = () => ({ math:"", science:"", english:"", social:"", lang:"" });

export default function StudentForm() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const TOTAL_STEPS = 3;

  const [marks9,  setMarks9]  = useState(emptyMarks());
  const [marks10, setMarks10] = useState(emptyMarks());
  const [interests, setInterests] = useState([]);
  const [habits,    setHabits]    = useState({});
  const [comm,      setComm]      = useState(3);
  const [behaviour, setBehaviour] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving,  setSaving]  = useState(false);
  const [error,   setError]   = useState("");
  const [success, setSuccess] = useState(false);

  // Load existing profile
  useEffect(() => {
    setLoading(true);
    getProfile()
      .then(res => {
        const p = res.data.profile;
        if (p) {
          if (p.marks_9th)  setMarks9(prev  => ({ ...prev,  ...p.marks_9th  }));
          if (p.marks_10th) setMarks10(prev => ({ ...prev,  ...p.marks_10th }));
          if (p.interests)  setInterests(p.interests);
          if (p.habits)     setHabits(p.habits);
          if (p.communication_skill) setComm(p.communication_skill);
          if (p.behaviour)  setBehaviour(p.behaviour);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const toggleInterest = (item) => {
    setInterests(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
  };

  const validateStep = () => {
    if (step === 1) {
      for (const s of SUBJECTS) {
        const v9  = Number(marks9[s]);
        const v10 = Number(marks10[s]);
        if (!marks9[s] || !marks10[s]) { setError("Please enter all marks."); return false; }
        if (v9 < 0 || v9 > 100 || v10 < 0 || v10 > 100) { setError("Marks must be between 0 and 100."); return false; }
      }
    }
    if (step === 2 && interests.length < 2) { setError("Please select at least 2 interests."); return false; }
    setError("");
    return true;
  };

  const nextStep = () => { if (validateStep()) setStep(s => s + 1); };
  const prevStep = () => { setStep(s => s - 1); setError(""); };

  const handleSubmit = async () => {
    if (!validateStep()) return;
    setSaving(true);
    try {
      await saveProfile({
        marks_9th:  marks9,
        marks_10th: marks10,
        interests,
        habits,
        communication_skill: comm,
        behaviour,
      });
      setSuccess(true);
      setTimeout(() => navigate("/test"), 1500);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to save. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="loading-center">
      <div className="spinner" />
      <p>Loading your profile…</p>
    </div>
  );

  const pct = ((step - 1) / TOTAL_STEPS) * 100;

  return (
    <div className="form-page container">
      {/* Header */}
      <div className="form-header animate-fadeUp">
        <h1>Your Academic Profile</h1>
        <p>Help us understand your background so we can personalize your results.</p>
        <div className="step-indicator">
          {[1,2,3].map(n => (
            <div key={n} className={`step-dot ${step >= n ? "active" : ""} ${step === n ? "current" : ""}`}>
              {step > n ? "✓" : n}
            </div>
          ))}
        </div>
        <div className="progress-bar-track mt-2">
          <div className="progress-bar-fill" style={{ width: `${(step / TOTAL_STEPS) * 100}%` }} />
        </div>
        <p className="step-label text-muted">Step {step} of {TOTAL_STEPS}</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">✅ Profile saved! Taking you to the test…</div>}

      <div className="card form-card animate-fadeUp">
        {/* ── STEP 1: Marks ── */}
        {step === 1 && (
          <div>
            <h2>Academic Marks</h2>
            <p className="mb-3">Enter your marks out of 100 for each subject.</p>

            <div className="marks-grid">
              <div className="marks-col">
                <h3 className="marks-class-label">📘 Class 9th Marks</h3>
                {SUBJECTS.map(s => (
                  <div key={s} className="form-group">
                    <label>{SUBJECT_LABELS[s]}</label>
                    <input id={`marks9-${s}`} type="number" min="0" max="100" placeholder="0–100"
                           value={marks9[s]}
                           onChange={e => setMarks9({ ...marks9, [s]: e.target.value })} />
                  </div>
                ))}
              </div>
              <div className="marks-col">
                <h3 className="marks-class-label">📗 Class 10th Marks</h3>
                {SUBJECTS.map(s => (
                  <div key={s} className="form-group">
                    <label>{SUBJECT_LABELS[s]}</label>
                    <input id={`marks10-${s}`} type="number" min="0" max="100" placeholder="0–100"
                           value={marks10[s]}
                           onChange={e => setMarks10({ ...marks10, [s]: e.target.value })} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 2: Interests ── */}
        {step === 2 && (
          <div>
            <h2>Interests & Habits</h2>
            <p className="mb-3">Select all your interests (minimum 2) and answer the habit questions.</p>

            <h3 className="mb-2">🎯 My Interests</h3>
            <div className="chips-grid">
              {INTERESTS.map(item => (
                <span key={item} id={`interest-${item.replace(/\s/g,"-")}`}
                      className={`chip ${interests.includes(item) ? "active" : ""}`}
                      onClick={() => toggleInterest(item)}>
                  {interests.includes(item) ? "✓ " : ""}{item}
                </span>
              ))}
            </div>

            <div className="divider" />
            <h3 className="mb-3">📋 Daily Habits</h3>
            <div className="habits-grid">
              {HABITS.map(h => (
                <div key={h.key} className="form-group">
                  <label>{h.label}</label>
                  <select id={`habit-${h.key}`} value={habits[h.key] || ""}
                          onChange={e => setHabits({ ...habits, [h.key]: e.target.value })}>
                    <option value="">Select…</option>
                    {h.options.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── STEP 3: Soft Skills ── */}
        {step === 3 && (
          <div>
            <h2>Communication & Behaviour</h2>
            <p className="mb-4">Help us understand your soft skills.</p>

            <div className="form-group mb-3">
              <label>Communication Skills (1 = Poor ↔ 5 = Excellent)</label>
              <div className="comm-slider">
                {[1,2,3,4,5].map(n => (
                  <button key={n} id={`comm-${n}`} type="button"
                          className={`comm-btn ${comm === n ? "active" : ""}`}
                          onClick={() => setComm(n)}>
                    {n}
                  </button>
                ))}
              </div>
              <p className="text-muted" style={{ fontSize:"0.82rem" }}>
                {["", "Needs a lot of improvement", "Below average", "Average — room to grow",
                  "Good communicator", "Excellent — confident speaker"][comm]}
              </p>
            </div>

            <div className="form-group">
              <label htmlFor="behaviour-select">How would you describe your behaviour in school?</label>
              <select id="behaviour-select" value={behaviour} onChange={e => setBehaviour(e.target.value)}>
                <option value="">Select…</option>
                <option>Disciplined and focused</option>
                <option>Friendly and social</option>
                <option>Creative and curious</option>
                <option>Quiet and reserved</option>
                <option>Leadership oriented</option>
                <option>Mixed / depends on the situation</option>
              </select>
            </div>

            <div className="summary-preview card-sm mt-4" style={{ background: "rgba(35,83,71,0.2)", borderRadius: "var(--radius-sm)", padding:"1.25rem" }}>
              <h3 className="mb-2" style={{ fontSize:"1rem" }}>📋 Profile Summary</h3>
              <p style={{ fontSize:"0.85rem" }}>
                <strong>Selected interests:</strong> {interests.join(", ") || "(none)"}
              </p>
              <p style={{ fontSize:"0.85rem", marginTop:"0.5rem" }}>
                <strong>Communication:</strong> {comm}/5 · <strong>Behaviour:</strong> {behaviour || "(not set)"}
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="form-nav">
          {step > 1
            ? <button className="btn btn-outline" onClick={prevStep}>← Back</button>
            : <div />
          }
          {step < TOTAL_STEPS
            ? <button id="btn-next-step" className="btn btn-primary" onClick={nextStep}>Next Step →</button>
            : <button id="btn-save-profile" className="btn btn-primary" onClick={handleSubmit} disabled={saving}>
                {saving ? "Saving…" : "Save & Continue to Test →"}
              </button>
          }
        </div>
      </div>
    </div>
  );
}
