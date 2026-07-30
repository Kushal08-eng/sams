import RegisterForm from '../components/auth/RegisterForm.jsx';
import { Link } from 'react-router-dom';

export default function RegisterPage() {
  return (
    <div className="d-flex align-items-center justify-content-center vh-100">
      <div>
        <RegisterForm />
        <p className="text-center mt-3">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
