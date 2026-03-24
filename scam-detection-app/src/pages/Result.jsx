export default function Result() {
  const input = (localStorage.getItem("scamInput") || "").toLowerCase();

  let result = "";
  let reason = "";

  if (input.length < 5) {
    result = "⚠ Suspicious";
    reason = "Input is too short / unclear";
  } else if (/win|free|urgent|prize/i.test(input)) {
    result = "❌ Likely Scam";
    reason = "Contains common scam keywords";
  } else if (/http/i.test(input) && !/https/i.test(input)) {
    result = "⚠ Suspicious";
    reason = "Link is not secure (no HTTPS)";
  } else {
    result = "✅ Looks Safe";
    reason = "No obvious scam detected";
  }

  return (
    <div className="app">
      <div className="container">
        <h2>{result}</h2>
        <p>{reason}</p>
        <p>Input: {input}</p>
      </div>
    </div>
  );
}