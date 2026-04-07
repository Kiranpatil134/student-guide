// pages/Results.jsx — Career results dashboard with charts, AI assistant, and PDF download
import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getResults, askAI, downloadResultsPDF } from "../api";
import "./Results.css";

const CAREER_ICONS = {
  "Science & Technology": "💻",
  "Medicine & Healthcare": "⚕️",
  "Commerce & Finance": "💼",
  "Arts & Humanities": "🎭",
  "Law & Social Sciences": "⚖️",
  "Design & Creative Arts": "🎨",
  "Sports & Fitness": "🏅",
};

function ScoreBar({ label, value, max = 100 }) {
  const pct = Math.round((value / max) * 100);
  const color = pct >= 70 ? "var(--c-light)" : pct >= 45 ? "#f0c060" : "#e07070";
  return (
    <div className="score-row">
      <div className="score-bar-label">
        <span>{label}</span>
        <span style={{ color }}>{value}{max === 100 ? "%" : `/${max}`} — {pct}%</span>
      </div>
      <div className="score-bar">
        <div className="score-bar-inner" style={{ width: `${pct}%`, background: `linear-gradient(90deg, var(--c-mid), ${color})` }} />
      </div>
    </div>
  );
}

// Simple bar chart component (no external library)
function SimpleBarChart({ data, title }) {
  const maxVal = Math.max(...Object.values(data));
  return (
    <div className="chart-container">
      <h3>{title}</h3>
      <div className="simple-chart">
        {Object.entries(data).map(([label, value]) => (
          <div key={label} className="chart-bar-group">
            <div className="chart-bar" style={{ height: `${(value / maxVal) * 200}px`, background: `linear-gradient(180deg, #3b82f6, #1e40af)` }} />
            <div className="chart-label">{label.replace(/_/g, " ")}</div>
            <div className="chart-value">{value.toFixed(1)}%</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// AI Chat component
function AIChat({ topCareer }) {
  const [messages, setMessages] = useState([
    { type: "bot", text: `Hi! I'm your AI career guide. Ask me anything about your results, career path, streams, subjects, or how to improve!` }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { type: "user", text: userMsg }]);
    setLoading(true);

    try {
      const res = await askAI(userMsg);
      const botResponse = res.data.answer;
      setMessages(prev => [...prev, { type: "bot", text: botResponse }]);
    } catch (err) {
      setMessages(prev => [...prev, { type: "bot", text: "Sorry, I couldn't process that. Try asking about your career, scores, or improvement areas!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-chat-container">
      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-message ${msg.type}`}>
            <span className="msg-icon">{msg.type === "bot" ? "🤖" : "👤"}</span>
            <div className="msg-text">{msg.text}</div>
          </div>
        ))}
        {loading && <div className="chat-message bot"><span className="msg-icon">🤖</span><div className="msg-text typing">...</div></div>}
        <div ref={messagesEndRef} />
      </div>
      <div className="chat-input-group">
        <input
          type="text"
          placeholder="Ask me about your career, scores, or tips..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          disabled={loading}
        />
        <button onClick={handleSend} disabled={loading} className="btn btn-primary btn-sm">Send</button>
      </div>
    </div>
  );
}

export default function Results() {
  const navigate = useNavigate();
  const [data,    setData]    = useState(null);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState("");
  const [showChat, setShowChat] = useState(false);
  const [downloadingPDF, setDownloadingPDF] = useState(false);

  useEffect(() => {
    getResults()
      .then(res => {
        if (!res.data || !res.data.careers) {
          setError("No results found. Please complete the test first.");
        } else {
          setData(res.data);
        }
      })
      .catch(() => setError("Failed to load results. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const handleDownloadPDF = async () => {
    setDownloadingPDF(true);
    try {
      const res = await downloadResultsPDF();
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `CareerGuidance_Results.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    } catch (err) {
      alert("Failed to download PDF. Please try again.");
    } finally {
      setDownloadingPDF(false);
    }
  };

  if (loading) return (
    <div className="loading-center">
      <div className="spinner" />
      <p>Loading your personalized results…</p>
    </div>
  );

  if (error) return (
    <div className="results-page container">
      <div className="alert alert-error mt-4">{error}</div>
      <div className="flex-center mt-3 gap-2">
        <Link to="/test" className="btn btn-primary">Take the Test</Link>
        <Link to="/form" className="btn btn-outline">Update Profile</Link>
      </div>
    </div>
  );

  const { careers, scores, strengths, weaknesses, tips } = data;
  const top = careers?.[0];

  return (
    <div className="results-page container">
      {/* Hero banner */}
      <div className="results-hero animate-fadeUp">
        <div>
          <span className="badge badge-success">✨ Results Ready</span>
          <h1 className="mt-2">Your Career <span className="gradient-text">Roadmap</span></h1>
          <p>Based on your marks, personality profile, and test answers — here's what we recommend.</p>
        </div>
        <div className="top-career-pill">
          <span className="top-label">Top Match</span>
          <span className="top-icon">{CAREER_ICONS[top?.career] || "🎯"}</span>
          <span className="top-name">{top?.career}</span>
          <span className="top-conf">{top?.confidence}% match</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="results-actions">
        <button onClick={handleDownloadPDF} disabled={downloadingPDF} className="btn btn-primary">
          📥 {downloadingPDF ? "Generating..." : "Download PDF Report"}
        </button>
        <button onClick={() => setShowChat(!showChat)} className="btn btn-outline">
          🤖 {showChat ? "Close Chat" : "Ask AI Assistant"}
        </button>
      </div>

      {/* AI Chat Section */}
      {showChat && (
        <section className="results-section ai-section">
          <h2>🤖 AI Career Guide</h2>
          <AIChat topCareer={top?.career} />
        </section>
      )}

      {/* Career cards */}
      <section className="results-section">
        <h2>🎯 Top 3 Career Paths for You</h2>
        <div className="careers-grid">
          {careers.map((c, i) => (
            <div key={c.career} id={`career-card-${i}`}
                 className={`card career-card animate-fadeUp delay-${i + 1} ${i === 0 ? "top-career" : ""}`}>
              {i === 0 && <div className="top-badge">⭐ Best Match</div>}
              <div className="career-icon-wrap">{CAREER_ICONS[c.career] || "🎯"}</div>
              <h3>{c.career}</h3>

              {/* Confidence bar */}
              <div className="conf-bar-track mt-2">
                <div className="conf-bar-fill" style={{ width: `${c.confidence}%` }} />
              </div>
              <p className="conf-label">{c.confidence}% compatibility</p>

              <div className="divider" />

              <div className="career-details">
                <p><strong>📚 Stream:</strong> {c.stream}</p>
                <div className="subject-chips">
                  {c.subjects?.map(s => <span key={s} className="chip">{s}</span>)}
                </div>
                <p className="mt-2"><strong>💼 Career Options:</strong></p>
                <ul className="role-list">
                  {c.example_roles?.map(r => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Score Breakdown with Chart */}
      <section className="results-section">
        <h2>📊 Score Analysis</h2>
        <div className="card">
          <SimpleBarChart data={scores} title="Performance Breakdown" />
          <div className="scores-detail mt-3">
            <ScoreBar label="Academic Marks (avg)"  value={scores.academic_marks} max={100} />
            <ScoreBar label="Psychological Health"  value={scores.psychological}  max={100} />
            <ScoreBar label="Academic Quiz Score"   value={scores.academic_quiz}  max={100} />
            <ScoreBar label="Practical Intelligence" value={scores.practical}     max={100} />
          </div>
        </div>
      </section>

      {/* Strengths & Weaknesses */}
      <section className="results-section">
        <div className="sw-grid">
          <div className="card sw-card strengths-card">
            <h2>💪 Strengths</h2>
            <ul className="sw-list">
              {strengths?.length > 0
                ? strengths.map((s, i) => <li key={i}><span className="sw-icon">✓</span>{s}</li>)
                : <li>Complete the full form and test for detailed strengths.</li>
              }
            </ul>
          </div>
          <div className="card sw-card weaknesses-card">
            <h2>🔧 Areas to Improve</h2>
            <ul className="sw-list">
              {weaknesses?.length > 0
                ? weaknesses.map((w, i) => <li key={i}><span className="sw-icon warn">!</span>{w}</li>)
                : <li>No major weaknesses detected. Keep it up!</li>
              }
            </ul>
          </div>
        </div>
      </section>

      {/* Tips */}
      <section className="results-section">
        <h2>🌱 Personalized Improvement Tips</h2>
        <div className="tips-grid">
          {tips?.map((tip, i) => (
            <div key={i} className={`card tip-card animate-fadeUp delay-${(i % 4) + 1}`}>
              <span className="tip-num">{i + 1}</span>
              <p>{tip}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="results-cta">
        <div className="card cta-card" style={{ textAlign:"center" }}>
          <h3>Want to explore more?</h3>
          <p className="mb-3">Check out mental wellness tips and retake the test anytime.</p>
          <div className="flex-center gap-2 flex-wrap">
            <Link to="/wellness" className="btn btn-primary">🌿 Mental Wellness Tips</Link>
            <Link to="/test"     className="btn btn-outline">🔄 Retake the Test</Link>
            <Link to="/form"     className="btn btn-ghost">✏️ Update Profile</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
