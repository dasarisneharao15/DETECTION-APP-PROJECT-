import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Input() {
  const nav = useNavigate();
  const [input, setInput] = useState("");

  const handleCheck = () => {
    localStorage.setItem("scamInput", input);
    nav("/result");
  };

  return (
    <div className="app">
      <div className="container">
        <h2>Enter Details</h2>
        <input
          placeholder="Enter number, email, message, or link"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={handleCheck}>Check</button>
      </div>
    </div>
  );
}