import { STATUSES } from '../constants';

export default function StatsBar({ stats }) {
  return (
    <div className="stats">
      <div className="stat">
        <span className="stat-number">{stats.total ?? 0}</span>
        <span className="stat-label">Total</span>
      </div>
      {STATUSES.map((status) => (
        <div className="stat" key={status}>
          <span className="stat-number">{stats[status] ?? 0}</span>
          <span className="stat-label">{status}</span>
        </div>
      ))}
    </div>
  );
}