import { useState } from "react";
import Login from "./pages/Login";
import MathQuiz from "./pages/MathQuiz";

function App() {
  const [user, setUser] = useState(null);

  return (
    <>
      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <MathQuiz user={user} />
      )}
    </>
  );
}

export default App;