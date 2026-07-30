import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard', roles: ['STUDENT', 'TEACHER', 'ADMIN'] },
  { label: 'Attendance', to: '/attendance', roles: ['STUDENT', 'TEACHER', 'ADMIN'] },
  { label: 'Leave Requests', to: '/leaves', roles: ['STUDENT', 'TEACHER', 'ADMIN'] },
  { label: 'Reports', to: '/reports', roles: ['TEACHER', 'ADMIN'] },
  { label: 'Users', to: '/admin/users', roles: ['ADMIN'] },
  { label: 'Classes', to: '/admin/classes', roles: ['ADMIN'] },
];

export default function Sidebar() {
  const { user } = useAuth();
  const items = NAV_ITEMS.filter((item) => user && item.roles.includes(user.role));

  return (
    <aside className="d-flex flex-column flex-shrink-0 p-3 bg-light border-end" style={{ width: 220, minHeight: '100vh' }}>
      <span className="fs-5 fw-bold mb-3">SAMS</span>
      <ul className="nav nav-pills flex-column mb-auto">
        {items.map((item) => (
          <li className="nav-item" key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : 'text-dark'}`}
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
}
