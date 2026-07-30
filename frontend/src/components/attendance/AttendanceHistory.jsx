import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext.jsx';

export default function AttendanceHistory() {
  const { user } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/attendance')
      .then((d) => setRecords(d.records))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  // CSV export moved server-side (see /api/reports/attendance?format=csv) for
  // properly escaped fields; this button covers the simple "just my history"
  // case using the same RFC-4180-safe helper logic pattern client-side.
  function exportCsv() {
    const headers = ['Date', 'Subject', 'Status', ...(user.role !== 'STUDENT' ? ['Student'] : [])];
    const escape = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    const rows = records.map((r) => [
      r.date?.slice(0, 10), r.subject_name, r.status,
      ...(user.role !== 'STUDENT' ? [`${r.first_name} ${r.last_name}`] : []),
    ]);
    const csv = [headers, ...rows].map((row) => row.map(escape).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'attendance-history.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  if (loading) return <p>Loading...</p>;
  if (error) return <div className="alert alert-danger">{error}</div>;

  return (
    <div className="card p-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <h5 className="mb-0">Attendance History</h5>
        <button className="btn btn-sm btn-success" onClick={exportCsv} disabled={!records.length}>
          Export CSV
        </button>
      </div>
      <table className="table table-striped table-sm">
        <thead>
          <tr>
            <th>Date</th><th>Subject</th><th>Status</th>
            {user.role !== 'STUDENT' && <th>Student</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.date?.slice(0, 10)}</td>
              <td>{r.subject_name}</td>
              <td><span className={`badge bg-${badgeColor(r.status)}`}>{r.status}</span></td>
              {user.role !== 'STUDENT' && <td>{r.first_name} {r.last_name}</td>}
            </tr>
          ))}
        </tbody>
      </table>
      {records.length === 0 && <p className="text-muted">No records yet.</p>}
    </div>
  );
}

function badgeColor(status) {
  return { PRESENT: 'success', ABSENT: 'danger', LATE: 'warning', ON_LEAVE: 'secondary' }[status] || 'secondary';
}
