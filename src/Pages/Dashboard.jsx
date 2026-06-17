import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Welcome {username}</h1>

      <h2>Amplitude Quiz Dashboard</h2>

      <button onClick={() => navigate("/quiz")}>
        Start Quiz
      </button>
    </div>
  );
}

export default Dashboard;