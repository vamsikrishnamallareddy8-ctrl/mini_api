import { useState } from "react";

export default function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (name.trim() === "") return alert("Enter name");

    setUser(name);
  };

  return (
    <div className="login-page">
      <h1>📐 Maths Quiz</h1>
      <p>Login to start</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={handleLogin}>Start Quiz 🚀</button>
    </div>
  );
}