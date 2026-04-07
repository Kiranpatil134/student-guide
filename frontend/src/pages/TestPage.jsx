// pages/TestPage.jsx — 50-question MCQ test with pagination
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getQuestions, submitTest } from "../api";
import "./TestPage.css";

const PER_PAGE = 10;

const CATEGORY_LABELS = {
  psychological: { label: "🧠 Psychological", color: "var(--c-mid)" },
  academic:      { label: "📐 Academic",      color: "#3a6b8a" },
  reallife:      { label: "🌍 Real-Life",     color: "#5a4a7a" },
  interest:      { label: "⭐ Interests",      color: "#5a7a3a" },
};

export default function TestPage() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [answers,   setAnswers]   = useState({});
  const [page,      setPage]      = useState(0);
  const [loading,   setLoading]   = useState(true);
  const [submitting,setSubmitting]= useState(false);
  const [error,     setError]     = useState("");

  useEffect(() => {
    getQuestions()
      .then(res => setQuestions(res.data.questions))
      .catch(() => setError("Failed to load questions. Please refresh."))
      .finally(() => setLoading(false));
  }, []);

  const totalPages = Math.ceil(questions.length / PER_PAGE);
  const pageQs     = questions.slice(page * PER_PAGE, (page + 1) * PER_PAGE);
  const answered   = Object.keys(answers).length;
  const progress   = questions.length > 0 ? (answered / questions.length) * 100 : 0;

  const handleAnswer = (qId, optIdx) => {
    setAnswers(prev => ({ ...prev, [qId]: optIdx }));
  };

  const allPageAnswered = pageQs.every(q => answers[q.id] !== undefined);
  const allAnswered     = questions.every(q => answers[q.id] !== undefined);

  const handleSubmit = async () => {
    if (!allAnswered) { setError(`Please answer all questions. You have ${questions.length - answered} remaining.`); return; }
    setSubmitting(true);
    setError("");
    try {
      // Convert answer keys to strings for API
      const stringAnswers = {};
      Object.entries(answers).forEach(([k,v]) => { stringAnswers[String(k)] = v; });

      await submitTest(stringAnswers);
      navigate("/results");
    } catch (err) {
      setError(err.response?.data?.error || "Submission failed. Please try again.");
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="loading-center">
      <div className="spinner" />
      <p>Loading your test questions…</p>
    </div>
  );

  return (
    <div className="test-page container">
      {/* Header */}
      <div className="test-header animate-fadeUp">
        <div>
          <h1>Career Assessment Test</h1>
          <p>Answer honestly — there are no right or wrong answers for most questions.</p>
        </div>
        <div className="test-progress-block">
          <div className="flex-between mb-1">
            <span style={{ fontSize:"0.85rem", color:"var(--c-text-muted)" }}>
              {answered} / {questions.length} answered
            </span>
            <span style={{ fontSize:"0.85rem", color:"var(--c-light)" }}>
              Page {page + 1} of {totalPages}
            </span>
          </div>
          <div className="progress-bar-track">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </div>

      {error && <div className="alert alert-error mt-2">{error}</div>}

      {/* Questions */}
      <div className="questions-list">
        {pageQs.map((q, idx) => {
          const globalIdx = page * PER_PAGE + idx;
          const cat = CATEGORY_LABELS[q.category] || { label: q.category, color: "var(--c-mid)" };
          const selected = answers[q.id];

          return (
            <div key={q.id}
                 id={`question-${q.id}`}
                 className={`card question-card animate-fadeUp ${selected !== undefined ? "answered" : ""}`}
                 style={{ animationDelay: `${idx * 0.05}s` }}>
              <div className="q-top">
                <span className="num-pill">{globalIdx + 1}</span>
                <span className="q-category" style={{ background: `${cat.color}33`, color: cat.color, border: `1px solid ${cat.color}44` }}>
                  {cat.label}
                </span>
              </div>
              <p className="q-text">{q.text}</p>
              <div className="options-list">
                {q.options.map((opt, oIdx) => (
                  <button
                    key={oIdx}
                    id={`q${q.id}-opt${oIdx}`}
                    className={`option-btn ${selected === oIdx ? "selected" : ""}`}
                    onClick={() => handleAnswer(q.id, oIdx)}>
                    <span className="opt-letter">{String.fromCharCode(65 + oIdx)}</span>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination nav */}
      <div className="test-nav">
        <button className="btn btn-outline"
                onClick={() => { setPage(p => p - 1); window.scrollTo(0,0); }}
                disabled={page === 0}>
          ← Previous
        </button>

        <div className="page-dots">
          {Array.from({ length: totalPages }, (_, i) => {
            const startI  = i * PER_PAGE;
            const endI    = Math.min(startI + PER_PAGE, questions.length);
            const pageDone = questions.slice(startI, endI).every(q => answers[q.id] !== undefined);
            return (
              <button key={i}
                      id={`page-dot-${i}`}
                      className={`page-dot ${i === page ? "active" : ""} ${pageDone ? "done" : ""}`}
                      onClick={() => { setPage(i); window.scrollTo(0,0); }}>
                {pageDone ? "✓" : i + 1}
              </button>
            );
          })}
        </div>

        {page < totalPages - 1 ? (
          <button className="btn btn-primary"
                  onClick={() => { setPage(p => p + 1); window.scrollTo(0,0); }}>
            Next →
          </button>
        ) : (
          <button id="btn-submit-test"
                  className="btn btn-primary"
                  onClick={handleSubmit}
                  disabled={submitting || !allAnswered}>
            {submitting ? "Analysing…" : "Submit Test 🎯"}
          </button>
        )}
      </div>

      {!allAnswered && page === totalPages - 1 && (
        <p className="text-center text-muted mt-2" style={{ fontSize:"0.85rem" }}>
          {questions.length - answered} question(s) still unanswered. Go back and complete them.
        </p>
      )}
    </div>
  );
}
