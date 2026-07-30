import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <header className="d-flex justify-content-between align-items-center p-3 border-bottom bg-white">
      <div>
        {user && (
          <span>
            {user.firstName} {user.lastName} <span className="badge bg-secondary ms-1">{user.role}</span>
          </span>
        )}
      </div>
      <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
        Logout
      </button>
    </header>
  );
}
