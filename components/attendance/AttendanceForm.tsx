'use client';

import { useState } from 'react';
import { Button, Form, Spinner, Alert } from 'react-bootstrap';
import { useSocketEmit } from '@/hooks/useSocket';

interface Student {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

interface AttendanceRecord {
  studentId: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'ON_LEAVE';
}

interface AttendanceFormProps {
  classId: string;
  students: Student[];
  onSuccess?: () => void;
}

export function AttendanceForm({ classId, students, onSuccess }: AttendanceFormProps) {
  const [records, setRecords] = useState<Record<string, AttendanceRecord['status']>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const emit = useSocketEmit();

  const handleStatusChange = (studentId: string, status: AttendanceRecord['status']) => {
    setRecords((prev) => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const markAllPresent = () => {
    const newRecords: Record<string, AttendanceRecord['status']> = {};
    students.forEach((student) => {
      newRecords[student.id] = 'PRESENT';
    });
    setRecords(newRecords);
  };

  const markAllAbsent = () => {
    const newRecords: Record<string, AttendanceRecord['status']> = {};
    students.forEach((student) => {
      newRecords[student.id] = 'ABSENT';
    });
    setRecords(newRecords);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      const attendanceRecords: AttendanceRecord[] = Object.entries(records).map(
        ([studentId, status]) => ({
          studentId,
          status,
        })
      );

      if (attendanceRecords.length === 0) {
        setError('Please mark attendance for at least one student');
        setLoading(false);
        return;
      }

      const response = await fetch('/api/attendance/mark', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          classId,
          date: new Date().toISOString(),
          attendanceRecords,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to mark attendance');
      }

      const data = await response.json();

      // Emit socket event
      emit('attendanceMarked', {
        classId,
        recordCount: data.data.recordCount,
        timestamp: data.data.timestamp,
      });

      setSuccess(true);
      setRecords({});
      setTimeout(() => {
        setSuccess(false);
        onSuccess?.();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit} className="p-4">
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">Attendance marked successfully!</Alert>}

      <div className="d-flex gap-2 mb-3">
        <Button
          variant="success"
          size="sm"
          onClick={markAllPresent}
          disabled={loading}
        >
          Mark All Present
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={markAllAbsent}
          disabled={loading}
        >
          Mark All Absent
        </Button>
      </div>

      <div className="table-responsive">
        <table className="table table-hover">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>
                  <strong>
                    {student.firstName} {student.lastName}
                  </strong>
                </td>
                <td>{student.email}</td>
                <td>
                  <div className="btn-group btn-group-sm" role="group">
                    {['PRESENT', 'ABSENT', 'LATE', 'ON_LEAVE'].map((status) => (
                      <input
                        key={status}
                        type="radio"
                        className="btn-check"
                        name={`attendance-${student.id}`}
                        id={`attendance-${student.id}-${status}`}
                        value={status}
                        checked={records[student.id] === status}
                        onChange={() =>
                          handleStatusChange(student.id, status as any)
                        }
                        disabled={loading}
                      />
                    ))}
                    <label
                      className="btn btn-outline-success"
                      htmlFor={`attendance-${student.id}-PRESENT`}
                    >
                      Present
                    </label>
                    <label
                      className="btn btn-outline-danger"
                      htmlFor={`attendance-${student.id}-ABSENT`}
                    >
                      Absent
                    </label>
                    <label
                      className="btn btn-outline-warning"
                      htmlFor={`attendance-${student.id}-LATE`}
                    >
                      Late
                    </label>
                    <label
                      className="btn btn-outline-info"
                      htmlFor={`attendance-${student.id}-ON_LEAVE`}
                    >
                      Leave
                    </label>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Button
        variant="primary"
        type="submit"
        disabled={loading || Object.keys(records).length === 0}
      >
        {loading && <Spinner size="sm" className="me-2" />}
        Submit Attendance
      </Button>
    </Form>
  );
}
