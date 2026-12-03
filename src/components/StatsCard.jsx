
import { ClipboardCheck } from 'lucide-react';

function StatsCard({ title, count, color }) {
  return (
    <div
      className="stats-card"
      style={{ backgroundColor: color }}
    >
      <div className="stats-decoration"></div>

      <ClipboardCheck size={25} />

      <div className="stats-details">
        <h2>{count}</h2>
        <p>{title}</p>
      </div>
    </div>
  );
}

export default StatsCard;
