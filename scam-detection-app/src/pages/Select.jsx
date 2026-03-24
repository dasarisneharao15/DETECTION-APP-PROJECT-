import { useNavigate } from "react-router-dom";

export default function Select() {
  const nav = useNavigate();
  return (
    <div className="app">
      <div className="container">
        <h2>Select Scam Type</h2>
        <select>
          <option>Phone Number</option>
          <option>Email</option>
          <option>Message</option>
          <option>Link</option>
        </select>
        <button onClick={() => nav("/input")}>Next</button>
      </div>
    </div>
  );
}