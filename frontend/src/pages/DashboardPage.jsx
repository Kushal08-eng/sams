import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../services/api';
import StatCard from '../components/dashboard/StatCard.jsx';

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      api.get('/admin/stats').then(setStats).catch(() => {});
    }
  }, [user]);

  return (
    <div>
      <h3 className="mb-4">Welcome, {user.firstName}</h3>

      {user.role === 'ADMIN' && stats && (
        <div className="row g-3">
          <div className="col-md-3"><StatCard label="Students" value={stats.totalStudents} /></div>
          <div className="col-md-3"><StatCard label="Teachers" value={stats.totalTeachers} /></div>
          <div className="col-md-3"><StatCard label="Classes" value={stats.totalClasses} /></div>
          <div className="col-md-3">
            <StatCard label="Today's Attendance" value={stats.todayPct !== null ? `${stats.todayPct}%` : 'No data yet'} />
          </div>
        </div>
      )}

      {user.role !== 'ADMIN' && (
        <p className="text-muted">
          Use the sidebar to mark/view attendance, manage leave requests, and (for teachers) view reports.
        </p>
      )}
    </div>
  );
}
