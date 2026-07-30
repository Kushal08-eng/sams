import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import LeaveRequestForm from '../components/leave/LeaveRequestForm.jsx';
import LeaveList from '../components/leave/LeaveList.jsx';

export default function LeavesPage() {
  const { user } = useAuth();
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div>
      {user.role === 'STUDENT' && (
        <LeaveRequestForm onCreated={() => setRefreshKey((k) => k + 1)} />
      )}
      <LeaveList refreshKey={refreshKey} />
    </div>
  );
}
