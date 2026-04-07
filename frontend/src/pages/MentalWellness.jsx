// pages/MentalWellness.jsx — Mental health support page
import React, { useState } from "react";
import "./MentalWellness.css";

const stressTips = [
  { icon: "🌬️", title: "4-7-8 Breathing", desc: "Breathe in for 4 sec, hold for 7 sec, breathe out for 8 sec. Repeat 4 times. Instantly calms anxiety." },
  { icon: "🚶", title: "Take a Walk", desc: "A 10-minute walk outside reduces cortisol (stress hormone) by up to 15%. Even inside the house helps." },
  { icon: "🎵", title: "Listen to Calm Music", desc: "Classical or lo-fi music at 60 BPM syncs to your heartbeat and puts your brain in a relaxed state." },
  { icon: "📓", title: "Journaling", desc: "Write 3 things you're grateful for every morning. This rewires your brain toward positivity over time." },
  { icon: "🧘", title: "5-Minute Meditation", desc: "Close your eyes, focus only on your breathing. When thoughts come, gently return focus. Just 5 minutes helps." },
  { icon: "📵", title: "Digital Detox", desc: "Turn off all notifications for 2 hours before sleep. Blue light and news feed cause anxiety and poor sleep." },
];

const studyTips = [
  { icon: "🍅", title: "Pomodoro Technique", desc: "Study for 25 minutes, take a 5-minute break. After 4 cycles, take a 30-minute break. Zero burnout." },
  { icon: "🗓️", title: "Weekly Study Plan", desc: "Assign specific subjects to specific days. Predictable schedules reduce decision fatigue and procrastination." },
  { icon: "✍️", title: "Active Recall", desc: "After reading a topic, close the book and write what you remember. 80% better retention than re-reading." },
  { icon: "🧩", title: "Mind Mapping", desc: "Draw your topic as a visual tree. Great for Social Studies, Biology, and English. Helps connect ideas." },
  { icon: "🌙", title: "Sleep First", desc: "Your brain consolidates memory during deep sleep. Studying tired is 3x less effective. Sleep 7–8 hours." },
  { icon: "👥", title: "Teach Someone", desc: "Explain a topic to a friend or even a mirror. If you can't explain it simply, you don't understand it yet." },
];

const motivations = [
  { quote: "You do not have to be perfect. You just have to start.", author: "— APJ Abdul Kalam" },
  { quote: "Education is the most powerful weapon which you can use to change the world.", author: "— Nelson Mandela" },
  { quote: "Success is not the key to happiness. Happiness is the key to success.", author: "— Albert Schweitzer" },
  { quote: "The secret of getting ahead is getting started.", author: "— Mark Twain" },
  { quote: "Believe you can and you're halfway there.", author: "— Theodore Roosevelt" },
  { quote: "Hard work beats talent when talent doesn't work hard.", author: "— Tim Notke" },
];

// Breathing exercise component
function BreathingExercise() {
  const [phase, setPhase] = useState("idle"); // idle | inhale | hold | exhale
  const [count, setCount] = useState(0);
  const [running, setRunning] = useState(false);

  const phases = [
    { name: "inhale", label: "Breathe In 🌬️", duration: 4000, color: "var(--c-light)" },
    { name: "hold",   label: "Hold 🛑",        duration: 7000, color: "#8EB6D0" },
    { name: "exhale", label: "Breathe Out 💨", duration: 8000, color: "#B69B8E" },
  ];

  const start = () => {
    setRunning(true);
    let phaseIdx = 0;
    let cycleCount = 0;
    const run = () => {
      const p = phases[phaseIdx];
      setPhase(p.name);
      setCount(Math.round(p.duration / 1000));
      let elapsed = 0;
      const tick = setInterval(() => {
        elapsed += 1000;
        setCount(Math.round((p.duration - elapsed) / 1000));
        if (elapsed >= p.duration) {
          clearInterval(tick);
          phaseIdx++;
          if (phaseIdx >= phases.length) {
            phaseIdx = 0;
            cycleCount++;
          }
          if (cycleCount < 4) {
            run();
          } else {
            setPhase("done");
            setRunning(false);
          }
        }
      }, 1000);
    };
    run();
  };

  const phaseColors = { inhale: "var(--c-light)", hold: "#8EB6D0", exhale: "#B69B8E", done: "var(--c-light)", idle: "var(--c-mid)" };
  const phaseLabels = { inhale: "Breathe In 🌬️", hold: "Hold 🛑", exhale: "Breathe Out 💨", done: "Done! ✅", idle: "Ready" };

  return (
    <div className="breathing-widget card">
      <h3>🫁 Interactive Breathing Exercise</h3>
      <p className="mb-3">The 4-7-8 technique — 4 cycles. Takes about 1.5 minutes.</p>
      <div className="breath-circle-wrap">
        <div className="breath-circle" style={{
          borderColor: phaseColors[phase] || "var(--c-mid)",
          boxShadow: phase !== "idle" ? `0 0 60px ${phaseColors[phase]}44` : "none",
          transform: phase === "inhale" ? "scale(1.2)" : phase === "exhale" ? "scale(0.85)" : "scale(1)",
        }}>
          <span className="breath-label">{phaseLabels[phase] || "Ready"}</span>
          {running && phase !== "done" && <span className="breath-count">{count}s</span>}
        </div>
      </div>
      {!running && phase !== "done" && (
        <button id="btn-start-breathing" className="btn btn-primary btn-lg" onClick={start}>
          Start Exercise
        </button>
      )}
      {phase === "done" && (
        <button className="btn btn-outline" onClick={() => { setPhase("idle"); setCount(0); }}>
          Do it Again
        </button>
      )}
    </div>
  );
}

export default function MentalWellness() {
  const [quoteIdx, setQuoteIdx] = useState(0);

  return (
    <main className="wellness-page container">
      <div className="wellness-hero animate-fadeUp">
        <div className="wellness-hero-text">
          <span className="hero-eyebrow">🌿 Mental Wellness Hub</span>
          <h1>Your Mind Matters <span className="gradient-text">as Much</span> as Your Marks</h1>
          <p>
            Stress, pressure, and anxiety are real — but manageable. Here are science-backed
            techniques to help you study better, sleep well, and stay calm.
          </p>
        </div>
      </div>

      {/* Breathing exercise */}
      <section className="wellness-section">
        <BreathingExercise />
      </section>

      {/* Stress Relief */}
      <section className="wellness-section">
        <div className="section-title" style={{ textAlign:"left" }}>
          <h2>😌 Stress Relief Techniques</h2>
          <p>Simple daily practices that keep anxiety at bay.</p>
        </div>
        <div className="grid-3">
          {stressTips.map((t, i) => (
            <div key={t.title} className={`card tip-w-card animate-fadeUp delay-${(i % 4) + 1}`}>
              <span className="tw-icon">{t.icon}</span>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Study Tips */}
      <section className="wellness-section">
        <div className="section-title" style={{ textAlign:"left" }}>
          <h2>📚 Smart Study Tips</h2>
          <p>Learn efficiently — not longer, but smarter.</p>
        </div>
        <div className="grid-3">
          {studyTips.map((t, i) => (
            <div key={t.title} className={`card tip-w-card study animate-fadeUp delay-${(i % 4) + 1}`}>
              <span className="tw-icon">{t.icon}</span>
              <h3>{t.title}</h3>
              <p>{t.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Motivation */}
      <section className="wellness-section">
        <h2 className="mb-3">✨ Daily Motivation</h2>
        <div className="motivation-card card animate-glow">
          <div className="quote-mark">"</div>
          <blockquote>{motivations[quoteIdx].quote}</blockquote>
          <cite>{motivations[quoteIdx].author}</cite>
          <div className="quote-nav mt-3">
            <button id="btn-prev-quote" className="btn btn-outline btn-sm"
                    onClick={() => setQuoteIdx(i => (i - 1 + motivations.length) % motivations.length)}>
              ← Previous
            </button>
            <div className="quote-dots">
              {motivations.map((_, i) => (
                <button key={i} className={`q-dot ${i === quoteIdx ? "active" : ""}`}
                        onClick={() => setQuoteIdx(i)} />
              ))}
            </div>
            <button id="btn-next-quote" className="btn btn-outline btn-sm"
                    onClick={() => setQuoteIdx(i => (i + 1) % motivations.length)}>
              Next →
            </button>
          </div>
        </div>
      </section>

      {/* Self-check */}
      <section className="wellness-section">
        <div className="card self-check">
          <h2>🧠 Quick Self-Check</h2>
          <p className="mb-3">Answer honestly. If most of these apply, speak to a trusted adult or counselor.</p>
          {[
            "I have been feeling very anxious or worried for more than 2 weeks",
            "I struggle to sleep because of thoughts about studies or future",
            "I feel hopeless about my abilities or future",
            "I've lost interest in things I used to enjoy",
            "I feel pressure from family expectations is overwhelming",
          ].map((item, i) => (
            <div key={i} className="check-item">
              <span className="check-num">{i + 1}</span>
              <p>{item}</p>
            </div>
          ))}
          <div className="alert alert-success mt-3">
            💙 If you said yes to 3 or more — please talk to a school counselor, teacher, or parent.
            You deserve support. <strong>iCall helpline: 9152987821</strong>
          </div>
        </div>
      </section>
    </main>
  );
}
