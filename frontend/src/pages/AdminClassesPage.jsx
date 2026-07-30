import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminClassesPage() {
  const [departments, setDepartments] = useState([]);
  const [classes, setClasses] = useState([]);
  const [deptForm, setDeptForm] = useState({ name: '', code: '' });
  const [classForm, setClassForm] = useState({ departmentId: '', name: '', section: '' });
  const [error, setError] = useState(null);

  function load() {
    api.get('/departments').then((d) => setDepartments(d.departments)).catch(() => {});
    api.get('/classes').then((d) => setClasses(d.classes)).catch(() => {});
  }
  useEffect(load, []);

  async function createDept(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/departments', deptForm);
      setDeptForm({ name: '', code: '' });
      load();
    } catch (err) { setError(err.message); }
  }

  async function createClass(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/classes', classForm);
      setClassForm({ departmentId: '', name: '', section: '' });
      load();
    } catch (err) { setError(err.message); }
  }

  return (
    <div className="d-flex flex-column gap-4">
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={createDept} className="card p-3">
        <h5>Add Department</h5>
        <div className="row g-2">
          <div className="col"><input className="form-control" placeholder="Name" required
            value={deptForm.name} onChange={(e) => setDeptForm({ ...deptForm, name: e.target.value })} /></div>
          <div className="col"><input className="form-control" placeholder="Code" required
            value={deptForm.code} onChange={(e) => setDeptForm({ ...deptForm, code: e.target.value })} /></div>
          <div className="col-auto"><button className="btn btn-primary">Add</button></div>
        </div>
      </form>

      <form onSubmit={createClass} className="card p-3">
        <h5>Add Class</h5>
        <div className="row g-2">
          <div className="col-md-4">
            <select className="form-select" required value={classForm.departmentId}
              onChange={(e) => setClassForm({ ...classForm, departmentId: e.target.value })}>
              <option value="">Select department</option>
              {departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
          </div>
          <div className="col"><input className="form-control" placeholder="Class name" required
            value={classForm.name} onChange={(e) => setClassForm({ ...classForm, name: e.target.value })} /></div>
          <div className="col"><input className="form-control" placeholder="Section" required
            value={classForm.section} onChange={(e) => setClassForm({ ...classForm, section: e.target.value })} /></div>
          <div className="col-auto"><button className="btn btn-primary">Add</button></div>
        </div>
      </form>

      <div className="card p-3">
        <h5>Classes</h5>
        <table className="table table-sm table-striped">
          <thead><tr><th>Department</th><th>Class</th><th>Section</th></tr></thead>
          <tbody>
            {classes.map((c) => (
              <tr key={c.id}><td>{c.department_name}</td><td>{c.name}</td><td>{c.section}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
