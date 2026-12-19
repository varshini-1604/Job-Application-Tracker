import { useState, useEffect } from 'react';
import { STATUSES } from '../constants';

const emptyForm = () => ({
  company: '',
  role: '',
  status: 'Applied',
  appliedDate: new Date().toISOString().slice(0, 10),
  location: '',
  jobLink: '',
  notes: '',
});

export default function ApplicationForm({ initial, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm());
  const [errors, setErrors] = useState([]);
  const [saving, setSaving] = useState(false);

  // When "Edit" is clicked, fill the form; when cleared, reset it
  useEffect(() => {
    if (initial) {
      setForm({
        company: initial.company,
        role: initial.role,
        status: initial.status,
        appliedDate: initial.appliedDate ? initial.appliedDate.slice(0, 10) : '',
        location: initial.location || '',
        jobLink: initial.jobLink || '',
        notes: initial.notes || '',
      });
    } else {
      setForm(emptyForm());
    }
    setErrors([]);
  }, [initial]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Quick client-side validation (server validates again)
    if (!form.company.trim() || !form.role.trim()) {
      setErrors(['Company and role are required']);
      return;
    }

    try {
      setSaving(true);
      setErrors([]);
      await onSubmit(form);
    } catch (err) {
      setErrors(err.details?.length ? err.details : [err.message]);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <h2>{initial ? 'Edit application' : 'Add application'}</h2>

      {errors.length > 0 && (
        <ul className="alert">
          {errors.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      )}

      <div className="grid">
        <input name="company" placeholder="Company *" value={form.company} onChange={handleChange} />
        <input name="role" placeholder="Role *" value={form.role} onChange={handleChange} />
        <select name="status" value={form.status} onChange={handleChange}>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
        <input name="location" placeholder="Location" value={form.location} onChange={handleChange} />
        <input name="jobLink" placeholder="Job link (https://...)" value={form.jobLink} onChange={handleChange} />
      </div>

      <textarea name="notes" placeholder="Notes" rows="2" value={form.notes} onChange={handleChange} />

      <div className="actions">
        <button type="submit" disabled={saving}>
          {saving ? 'Saving...' : initial ? 'Update' : 'Add'}
        </button>
        {initial && (
          <button type="button" className="secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}