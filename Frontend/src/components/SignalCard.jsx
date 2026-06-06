function SignalCard({ signal }) {
  return (
    <div className={`card ${signal.type}`}>
      <h3>{signal.type.replace("_", " ")}</h3>

      <p><strong>Quote:</strong></p>
      <p>{signal.quote}</p>

      <p><strong>Tip:</strong></p>
      <p>{signal.tip}</p>
    </div>
  );
}

export default SignalCard;