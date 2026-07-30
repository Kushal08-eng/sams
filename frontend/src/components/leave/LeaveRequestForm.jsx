import { useState } from 'react';
import api from '../../services/api';

export default function LeaveRequestForm({ onCreated }) {
  const [form, setForm] = useState({ startDate: '', endDate: '', reason: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await api.post('/leave', form);
      setForm({ startDate: '', endDate: '', reason: '' });
      onCreated?.();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-3 mb-4">
      <h5>Request Leave</h5>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="row mb-3">
        <div className="col">
          <label className="form-label">Start date</label>
          <input type="date" className="form-control" required
            value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
        </div>
        <div className="col">
          <label className="form-label">End date</label>
          <input type="date" className="form-control" required
            value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} />
        </div>
      </div>
      <div className="mb-3">
        <label className="form-label">Reason</label>
        <textarea className="form-control" required minLength={10} rows={3}
          value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
      </div>
      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Submitting...' : 'Submit Request'}
      </button>
    </form>
  );
}
