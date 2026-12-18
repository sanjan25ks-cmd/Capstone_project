
function ProgressCard({ title, value, description }) {
  return (
    <div className="progress-card">
      <h3>{title}</h3>

      <h1>{value}</h1>

      <p>{description}</p>
    </div>
  );
}

export default ProgressCard;
