import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

// Note: there is no role selector here on purpose. Public registration
// always creates a STUDENT account server-side (see backend authController)
// - the original Next.js app let the client pass role: 'ADMIN' straight
// through with no restriction, which was a real privilege-escalation bug.
export default function RegisterForm() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function set(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: 420 }}>
      <h3 className="mb-3">Create a student account</h3>
      {error && <div className="alert alert-danger py-2">{error}</div>}
      <div className="row">
        <div className="col mb-3">
          <label className="form-label">First name</label>
          <input className="form-control" required value={form.firstName} onChange={set('firstName')} />
        </div>
        <div className="col mb-3">
          <label className="form-label">Last name</label>
          <input className="form-control" required value={form.lastName} onChange={set('lastName')} />
        </div>
      </div>
      <div className="mb-3">
        <label className="form-label">Email</label>
        <input type="email" className="form-control" required value={form.email} onChange={set('email')} />
      </div>
      <div className="mb-3">
        <label className="form-label">Password</label>
        <input type="password" className="form-control" required value={form.password} onChange={set('password')} />
        <div className="form-text">8+ characters, one uppercase letter, one number.</div>
      </div>
      <div className="mb-3">
        <label className="form-label">Confirm password</label>
        <input type="password" className="form-control" required value={form.confirmPassword} onChange={set('confirmPassword')} />
      </div>
      <button type="submit" className="btn btn-primary w-100" disabled={loading}>
        {loading ? 'Creating account...' : 'Sign Up'}
      </button>
    </form>
  );
}
