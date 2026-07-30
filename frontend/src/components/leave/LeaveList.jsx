import { useEffect, useState, useCallback } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext.jsx';

export default function LeaveList({ refreshKey }) {
  const { user } = useAuth();
  const [leaves, setLeaves] = useState([]);
  const [error, setError] = useState(null);

  const load = useCallback(() => {
    api.get('/leave').then((d) => setLeaves(d.leaves)).catch((err) => setError(err.message));
  }, []);

  useEffect(load, [load, refreshKey]);

  async function updateStatus(id, status) {
    try {
      await api.patch(`/leave/${id}`, { status });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function cancel(id) {
    try {
      await api.del(`/leave/${id}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="card p-3">
      <h5>Leave Requests</h5>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <table className="table table-sm">
        <thead>
          <tr>
            {user.role !== 'STUDENT' && <th>Student</th>}
            <th>Dates</th><th>Reason</th><th>Status</th><th></th>
          </tr>
        </thead>
        <tbody>
          {leaves.map((l) => (
            <tr key={l.id}>
              {user.role !== 'STUDENT' && <td>{l.first_name} {l.last_name}</td>}
              <td>{l.start_date?.slice(0, 10)} → {l.end_date?.slice(0, 10)}</td>
              <td>{l.reason}</td>
              <td><span className={`badge bg-${badgeColor(l.status)}`}>{l.status}</span></td>
              <td className="text-nowrap">
                {(user.role === 'TEACHER' || user.role === 'ADMIN') && l.status === 'PENDING' && (
                  <>
                    <button className="btn btn-sm btn-success me-1" onClick={() => updateStatus(l.id, 'APPROVED')}>Approve</button>
                    <button className="btn btn-sm btn-danger" onClick={() => updateStatus(l.id, 'REJECTED')}>Reject</button>
                  </>
                )}
                {user.role === 'STUDENT' && l.status === 'PENDING' && (
                  <button className="btn btn-sm btn-outline-secondary" onClick={() => cancel(l.id)}>Cancel</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {leaves.length === 0 && <p className="text-muted">No leave requests.</p>}
    </div>
  );
}

function badgeColor(status) {
  return { PENDING: 'warning', APPROVED: 'success', REJECTED: 'danger' }[status] || 'secondary';
}
