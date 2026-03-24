import { useNavigate } from "react-router-dom";

export default function Home() {
  const nav = useNavigate();
  return (
    <div className="app">
      <div className="container">
        <h1>⚠ Scam Detection App</h1>
        <p>Stay safe from scams! 🔒</p>
        <button onClick={() => nav("/login")}>Start</button>
      </div>
    </div>
  );
}