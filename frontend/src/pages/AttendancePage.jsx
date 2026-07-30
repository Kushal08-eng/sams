import { useAuth } from '../context/AuthContext.jsx';
import AttendanceMarkForm from '../components/attendance/AttendanceMarkForm.jsx';
import AttendanceHistory from '../components/attendance/AttendanceHistory.jsx';

export default function AttendancePage() {
  const { user } = useAuth();
  const canMark = user.role === 'TEACHER' || user.role === 'ADMIN';

  return (
    <div className="d-flex flex-column gap-4">
      {canMark && <AttendanceMarkForm />}
      <AttendanceHistory />
    </div>
  );
}
