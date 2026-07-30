import LoginForm from '../components/auth/LoginForm.jsx';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div>
        <LoginForm />
        <p className="text-center mt-3">
          No account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
