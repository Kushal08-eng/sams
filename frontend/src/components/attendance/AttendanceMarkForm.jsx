import { useEffect, useState } from 'react';
import api from '../../services/api';

// Bulk-marks attendance for every enrolled student in one class/subject/day
// in a single request - mirrors the backend's INSERT ... ON CONFLICT upsert,
// so re-submitting a day updates instead of erroring.
export default function AttendanceMarkForm() {
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [roster, setRoster] = useState([]);
  const [classId, setClassId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [statuses, setStatuses] = useState({});
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get('/classes').then((d) => setClasses(d.classes)).catch(() => {});
  }, []);

  useEffect(() => {
    if (!classId) { setSubjects([]); setRoster([]); return; }
    api.get('/subjects', { classId }).then((d) => setSubjects(d.subjects)).catch(() => {});
    api.get(`/classes/${classId}/roster`).then((d) => {
      setRoster(d.students);
      setStatuses(Object.fromEntries(d.students.map((s) => [s.id, 'PRESENT'])));
    }).catch(() => setRoster([]));
  }, [classId]);

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage(null);
    setError(null);
    if (!classId || !subjectId) { setError('Select a class and subject first'); return; }

    const records = roster.map((s) => ({
      userId: s.id, classId, subjectId, date, status: statuses[s.id] || 'PRESENT',
    }));

    try {
      const result = await api.post('/attendance/mark', { records });
      setMessage(`Saved attendance for ${result.count} student(s).`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-3">
      <h5>Mark Attendance</h5>
      {message && <div className="alert alert-success py-2">{message}</div>}
      {error && <div className="alert alert-danger py-2">{error}</div>}

      <div className="row mb-3">
        <div className="col-md-4">
          <label className="form-label">Class</label>
          <select className="form-select" value={classId} onChange={(e) => setClassId(e.target.value)}>
            <option value="">Select class</option>
            {classes.map((c) => (
              <option key={c.id} value={c.id}>{c.name} - {c.section}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label">Subject</label>
          <select className="form-select" value={subjectId} onChange={(e) => setSubjectId(e.target.value)} disabled={!classId}>
            <option value="">Select subject</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <label className="form-label">Date</label>
          <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
      </div>

      {roster.length > 0 && (
        <table className="table table-sm">
          <thead>
            <tr><th>Student</th><th>Status</th></tr>
          </thead>
          <tbody>
            {roster.map((s) => (
              <tr key={s.id}>
                <td>{s.first_name} {s.last_name}</td>
                <td>
                  <select
                    className="form-select form-select-sm"
                    value={statuses[s.id] || 'PRESENT'}
                    onChange={(e) => setStatuses({ ...statuses, [s.id]: e.target.value })}
                  >
                    <option value="PRESENT">Present</option>
                    <option value="ABSENT">Absent</option>
                    <option value="LATE">Late</option>
                    <option value="ON_LEAVE">On Leave</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <button type="submit" className="btn btn-primary" disabled={!roster.length}>Save Attendance</button>
    </form>
  );
}
