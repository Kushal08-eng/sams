import { useEffect, useState } from 'react';
import api from '../services/api';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ email: '', password: '', firstName: '', lastName: '', role: 'STUDENT' });
  const [error, setError] = useState(null);

  function load() {
    api.get('/users').then((d) => setUsers(d.users)).catch((err) => setError(err.message));
  }
  useEffect(load, []);

  async function handleCreate(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.post('/users', form);
      setForm({ email: '', password: '', firstName: '', lastName: '', role: 'STUDENT' });
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm('Delete this user?')) return;
    await api.del(`/users/${id}`);
    load();
  }

  return (
    <div className="d-flex flex-column gap-4">
      <form onSubmit={handleCreate} className="card p-3">
        <h5>Create Teacher / Student Account</h5>
        <p className="text-muted small">
          This is the only place TEACHER/ADMIN accounts can be created — public
          signup always creates a STUDENT.
        </p>
        {error && <div className="alert alert-danger py-2">{error}</div>}
        <div className="row g-2 mb-2">
          <div className="col"><input className="form-control" placeholder="First name" required
            value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} /></div>
          <div className="col"><input className="form-control" placeholder="Last name" required
            value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} /></div>
        </div>
        <div className="row g-2 mb-2">
          <div className="col"><input type="email" className="form-control" placeholder="Email" required
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></div>
          <div className="col"><input type="password" className="form-control" placeholder="Password" required
            value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></div>
          <div className="col-auto">
            <select className="form-select" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="STUDENT">Student</option>
              <option value="TEACHER">Teacher</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn btn-primary">Create</button>
      </form>

      <div className="card p-3">
        <h5>All Users</h5>
        <table className="table table-sm table-striped">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.firstName} {u.lastName}</td>
                <td>{u.email}</td>
                <td><span className="badge bg-secondary">{u.role}</span></td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id)}>Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
