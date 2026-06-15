'use client';

import { useState, useEffect } from 'react';
import { Card, Button, Form, Table, Spinner, Alert } from 'react-bootstrap';
import { formatDate, getStatusLabel, getStatusColor } from '@/lib/formatters';

interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  status: string;
  user?: {
    firstName: string;
    lastName: string;
  };
}

interface AttendanceHistoryProps {
  studentId?: string;
}

export function AttendanceHistory({ studentId }: AttendanceHistoryProps) {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [dateFrom, setDateFrom] = useState<string>('');
  const [dateTo, setDateTo] = useState<string>('');

  useEffect(() => {
    fetchAttendance();
  }, [studentId, filterStatus, dateFrom, dateTo]);

  const fetchAttendance = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (studentId) params.append('studentId', studentId);
      if (dateFrom) params.append('dateFrom', dateFrom);
      if (dateTo) params.append('dateTo', dateTo);

      const response = await fetch(`/api/attendance/get?${params}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch attendance');
      }

      const data = await response.json();
      let filtered = data.data || [];

      if (filterStatus !== 'ALL') {
        filtered = filtered.filter((r: AttendanceRecord) => r.status === filterStatus);
      }

      setRecords(filtered);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = () => {
    const headers = ['Date', 'Status', 'Student'];
    const rows = records.map((r) => [
      formatDate(r.date),
      getStatusLabel(r.status),
      r.user ? `${r.user.firstName} ${r.user.lastName}` : 'N/A',
    ]);

    const csv = [headers, ...rows].map((row) => row.join(',')).join('\n');

    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv));
    element.setAttribute('download', 'attendance-history.csv');
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <Card>
      <Card.Header>
        <Card.Title className="mb-0">Attendance History</Card.Title>
      </Card.Header>

      <Card.Body>
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <label className="form-label">Status Filter</label>
            <Form.Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              disabled={loading}
            >
              <option value="ALL">All</option>
              <option value="PRESENT">Present</option>
              <option value="ABSENT">Absent</option>
              <option value="LATE">Late</option>
              <option value="ON_LEAVE">On Leave</option>
            </Form.Select>
          </div>

          <div className="col-md-3">
            <label className="form-label">Date From</label>
            <input
              type="date"
              className="form-control"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Date To</label>
            <input
              type="date"
              className="form-control"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              disabled={loading}
            />
          </div>

          <div className="col-md-3 d-flex align-items-end">
            <Button
              variant="success"
              size="sm"
              onClick={exportToCSV}
              disabled={loading || records.length === 0}
              className="w-100"
            >
              <i className="bi bi-download me-2"></i>Export CSV
            </Button>
          </div>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" />
          </div>
        ) : records.length === 0 ? (
          <Alert variant="info">No attendance records found</Alert>
        ) : (
          <div className="table-responsive">
            <Table striped hover>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Status</th>
                  {!studentId && <th>Student</th>}
                </tr>
              </thead>
              <tbody>
                {records.map((record) => (
                  <tr key={record.id}>
                    <td>{formatDate(record.date)}</td>
                    <td>
                      <span className={`badge ${getStatusColor(record.status)}`}>
                        {getStatusLabel(record.status)}
                      </span>
                    </td>
                    {!studentId && (
                      <td>
                        {record.user
                          ? `${record.user.firstName} ${record.user.lastName}`
                          : 'N/A'}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
