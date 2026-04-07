// pages/Home.jsx — Landing page
import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../App";
import "./Home.css";

const features = [
  { icon: "🎯", title: "Career Mapping", desc: "Get 3 personalized career paths based on your unique strengths and interests." },
  { icon: "🧠", title: "Psychology Test", desc: "20 questions that reveal your personality, stress patterns, and decision style." },
  { icon: "📊", title: "Academic Analysis", desc: "We evaluate your marks + logical thinking to gauge your academic potential." },
  { icon: "💪", title: "Strength Report", desc: "Detailed breakdown of your strengths, weaknesses, and how to improve." },
  { icon: "🌿", title: "Mental Wellness", desc: "Stress relief techniques, study tips, and motivational support built-in." },
  { icon: "🛣️", title: "Stream Guidance", desc: "Clear advice on whether Science, Commerce, or Arts is right for you." },
];

const steps = [
  { num: "01", title: "Create Account", desc: "Sign up in 30 seconds — no credit card needed." },
  { num: "02", title: "Fill Your Profile", desc: "Enter your marks and interests from 9th & 10th class." },
  { num: "03", title: "Take the Test", desc: "Answer 50 questions across personality, logic, and real-life scenarios." },
  { num: "04", title: "Get Your Results", desc: "Receive your personalized career roadmap instantly." },
];

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <main className="home-page">
      {/* Hero */}
      <section className="hero container">
        <div className="hero-content animate-fadeUp">
          <span className="hero-eyebrow">🇮🇳 Made for Indian Students · Class 10 Guidance</span>
          <h1>
            Discover Your <span className="gradient-text">Perfect Career</span> Path
          </h1>
          <p className="hero-desc">
            Stop guessing. Let data, psychology, and AI help you find the career you were meant for —
            reducing the pressure from parents, peers, and society.
          </p>
          <div className="hero-cta">
            {isAuthenticated ? (
              <>
                <Link to="/form"    className="btn btn-primary btn-lg">Start Your Assessment</Link>
                <Link to="/results" className="btn btn-outline btn-lg">View My Results</Link>
              </>
            ) : (
              <>
                <Link to="/signup" className="btn btn-primary btn-lg">Get Started Free</Link>
                <Link to="/login"  className="btn btn-outline btn-lg">I Have an Account</Link>
              </>
            )}
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {[["50+", "Questions Analyzed"], ["7", "Career Fields"], ["3", "Minutes to Complete"]].map(([val, lbl]) => (
              <div key={lbl} className="stat-item">
                <span className="stat-val">{val}</span>
                <span className="stat-lbl">{lbl}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-img animate-float">
          <div className="hero-img-blob">
            <div className="hero-emoji-cluster">
              <span className="em em-1">🌱</span>
              <span className="em em-2">📚</span>
              <span className="em em-3">💡</span>
              <span className="em em-4">🔭</span>
              <span className="em em-5">🎨</span>
              <span className="em em-6">⚕️</span>
              <div className="center-circle">
                <span>🎓</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section container">
        <div className="section-title animate-fadeUp">
          <h2>Everything You Need to Choose Wisely</h2>
          <p>A holistic system that looks beyond marks to understand the real you.</p>
        </div>
        <div className="grid-3">
          {features.map((f, i) => (
            <div key={f.title} className={`card feature-card animate-fadeUp delay-${(i % 4) + 1}`}>
              <span className="feature-icon">{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="steps-section container">
        <div className="section-title">
          <h2>How It Works</h2>
          <p>Four simple steps to your personalized career roadmap.</p>
        </div>
        <div className="steps-grid">
          {steps.map((s, i) => (
            <div key={s.num} className="step-item animate-fadeUp" style={{ animationDelay: `${i * 0.15}s` }}>
              <div className="step-num">{s.num}</div>
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
              {i < steps.length - 1 && <div className="step-arrow">→</div>}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner container">
        <div className="card cta-card animate-glow">
          <div>
            <h2>Ready to Find Your Path?</h2>
            <p>Join thousands of students who have found clarity with PathFinder.</p>
          </div>
          <div className="cta-buttons">
            <Link to={isAuthenticated ? "/form" : "/signup"} className="btn btn-primary btn-lg">
              {isAuthenticated ? "Continue My Assessment" : "Start for Free →"}
            </Link>
            <Link to="/wellness" className="btn btn-outline">Mental Wellness Tips</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
