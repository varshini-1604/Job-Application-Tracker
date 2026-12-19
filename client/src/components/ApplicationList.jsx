import { STATUSES } from '../constants';

export default function ApplicationList({ applications, onEdit, onDelete, onStatusChange }) {
  if (applications.length === 0) {
    return <p className="empty">No applications found. Add your first one above.</p>;
  }

  return (
    <div className="list">
      {applications.map((app) => (
        <div className="card item" key={app._id}>
          <div className="item-main">
            <h3>{app.company}</h3>
            <p className="role">{app.role}</p>
            <p className="meta">
              {new Date(app.appliedDate).toLocaleDateString()}
              {app.location && ` · ${app.location}`}
              {app.jobLink && (
                <>
                  {' · '}
                  <a href={app.jobLink} target="_blank" rel="noreferrer">
                    Job link
                  </a>
                </>
              )}
            </p>
            {app.notes && <p className="notes">{app.notes}</p>}
          </div>

          <div className="item-side">
            <select
              className={`badge ${app.status}`}
              value={app.status}
              onChange={(e) => onStatusChange(app._id, e.target.value)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <div className="actions">
              <button className="secondary" onClick={() => onEdit(app)}>
                Edit
              </button>
              <button className="danger" onClick={() => onDelete(app._id)}>
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}