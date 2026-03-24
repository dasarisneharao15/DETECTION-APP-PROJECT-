import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  return (
    <div className="app">
      <div className="container">
        <h2>Login</h2>
        <input placeholder="Username" />
        <input placeholder="Phone Number" />
        <button onClick={() => nav("/select")}>Proceed</button>
      </div>
    </div>
  );
}