import { useEffect, useState } from 'react';
import api from '../../services/api';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function ReportViewer() {
  const [classes, setClasses] = useState([]);
  const [classId, setClassId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [summary, setSummary] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/classes').then((d) => setClasses(d.classes)).catch(() => {});
  }, []);

  async function generate(e) {
    e.preventDefault();
    if (!classId) { setError('Select a class first'); return; }
    setError(null);
    setLoading(true);
    try {
      const data = await api.get('/reports/attendance', { classId, startDate, endDate });
      setSummary(data.summary);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function downloadCsv() {
    const params = new URLSearchParams({ classId, startDate, endDate, format: 'csv' });
    // Server generates a properly RFC-4180-escaped CSV (see reportController.js) -
    // the original app built CSVs client-side with a naive comma-join.
    window.open(`${API_URL}/reports/attendance?${params.toString()}`, '_blank');
  }

  return (
    <div className="card p-3">
      <h5>Attendance Report</h5>
      <form onSubmit={generate} className="row g-2 align-items-end mb-3">
        <div className="col-md-4">
          <label className="form-label">Class</label>
          <select className="form-select" value={classId} onChange={(e) => setClassId(e.target.value)}>
            <option value="">Select class</option>
            {classes.map((c) => <option key={c.id} value={c.id}>{c.name} - {c.section}</option>)}
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Start</label>
          <input type="date" className="form-control" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div className="col-md-3">
          <label className="form-label">End</label>
          <input type="date" className="form-control" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
        <div className="col-md-2">
          <button type="submit" className="btn btn-primary w-100" disabled={loading}>Generate</button>
        </div>
      </form>

      {error && <div className="alert alert-danger py-2">{error}</div>}

      {summary.length > 0 && (
        <>
          <div className="d-flex justify-content-end mb-2">
            <button className="btn btn-sm btn-success" onClick={downloadCsv}>Export CSV</button>
          </div>
          <table className="table table-sm table-striped">
            <thead>
              <tr><th>Student</th><th>Total</th><th>Present</th><th>Absent</th><th>Late</th><th>Present %</th></tr>
            </thead>
            <tbody>
              {summary.map((s) => (
                <tr key={s.student.id}>
                  <td>{s.student.firstName} {s.student.lastName}</td>
                  <td>{s.total}</td><td>{s.present}</td><td>{s.absent}</td><td>{s.late}</td>
                  <td>{s.presentPct}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
