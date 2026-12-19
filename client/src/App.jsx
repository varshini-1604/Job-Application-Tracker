import { useState, useEffect, useCallback } from 'react';
import * as api from './api';
import { STATUSES } from './constants';
import StatsBar from './components/StatsBar';
import ApplicationForm from './components/ApplicationForm';
import ApplicationList from './components/ApplicationList';

export default function App() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({ status: '', q: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const [apps, summary] = await Promise.all([api.getApplications(filters), api.getStats()]);
      setApplications(apps);
      setStats(summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    load();
  }, [load]);

  // The form handles its own errors, so this lets them propagate
  const handleSave = async (data) => {
    if (editing) {
      await api.updateApplication(editing._id, data);
    } else {
      await api.createApplication(data);
    }
    setEditing(null);
    await load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this application?')) return;
    try {
      await api.deleteApplication(id);
      if (editing?._id === id) setEditing(null);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.updateApplication(id, { status });
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="container">
      <h1>Job Application Tracker</h1>
      <p className="subtitle">Keep track of every application and its stage in one place.</p>

      <StatsBar stats={stats} />

      <ApplicationForm
        initial={editing}
        onSubmit={handleSave}
        onCancel={() => setEditing(null)}
      />

      <div className="filters">
        <input
          type="text"
          placeholder="Search company or role..."
          value={filters.q}
          onChange={(e) => setFilters({ ...filters, q: e.target.value })}
        />
        <select
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {error && <div className="alert">{error}</div>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ApplicationList
          applications={applications}
          onEdit={setEditing}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
}