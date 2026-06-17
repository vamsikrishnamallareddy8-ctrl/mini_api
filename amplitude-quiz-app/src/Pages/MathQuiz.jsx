import { useState, useEffect } from "react";
import confetti from "canvas-confetti";
import "./mathquiz.css";

const questions = [
  { q: "12 + 8 = ?", ans: "20", level: "Easy", options: ["18", "20", "22", "24"] },
  { q: "15 - 6 = ?", ans: "9", level: "Easy", options: ["7", "8", "9", "10"] },
  { q: "7 × 6 = ?", ans: "42", level: "Medium", options: ["36", "40", "42", "48"] },
];

export default function MathQuiz({ user }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState("");
  const [time, setTime] = useState(10);

  const current = questions[index];

  // TIMER
  useEffect(() => {
    if (time === 0) return next();

    const timer = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(timer);
  }, [time]);

  const handleClick = (opt) => {
    setSelected(opt);

    if (opt === current.ans) {
      setScore((s) => s + 1);

      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  const next = () => {
    setSelected("");
    setTime(10);

    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      alert(`Done 🎉 ${user}, Score: ${score}/${questions.length}`);
      setIndex(0);
      setScore(0);
    }
  };

  return (
    <div className="page">

      {/* PROFILE */}
      <div className="profile">👤 {user}</div>

      {/* TITLE */}
      <h1 className="title">📐 Maths Quiz</h1>
      <p className="subtitle">Test your arithmetic skills</p>

      {/* PROGRESS */}
      <div className="progress">
        Question {index + 1} / {questions.length}
      </div>

      {/* TIMER */}
      <div className="timer">{time}s</div>

      {/* SCORE */}
      <div className="score">Score: {score}</div>

      {/* CARD */}
      <div className="card">

        <h2 className="question">{current.q}</h2>

        <div className="options">
          {current.options.map((opt, i) => (
            <button
              key={i}
              className={`option ${selected === opt ? "active" : ""}`}
              onClick={() => handleClick(opt)}
            >
              {opt}
            </button>
          ))}
        </div>

        <button className="next" onClick={next}>
          Next →
        </button>

      </div>
    </div>
  );
}