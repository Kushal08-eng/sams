'use client';

import { useState, useEffect } from 'react';
import { Card, Table, Spinner, Alert, Form } from 'react-bootstrap';
import { formatDateRange, getStatusColor, getStatusLabel } from '@/lib/formatters';

interface LeaveRequest {
  id: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: string;
  createdAt: string;
  user?: {
    firstName: string;
    lastName: string;
  };
}

interface LeaveHistoryProps {
  studentId?: string;
}

export function LeaveHistory({ studentId }: LeaveHistoryProps) {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  useEffect(() => {
    fetchLeaveRequests();
  }, [studentId, filterStatus]);

  const fetchLeaveRequests = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      if (studentId) params.append('studentId', studentId);
      if (filterStatus !== 'ALL') params.append('status', filterStatus);

      const response = await fetch(`/api/leave/get?${params}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch leave requests');
      }

      const data = await response.json();
      setRequests(data.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <Card.Header>
        <Card.Title className="mb-0">Leave Request History</Card.Title>
      </Card.Header>

      <Card.Body>
        <div className="mb-3">
          <Form.Group>
            <Form.Label>Filter by Status</Form.Label>
            <Form.Select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              disabled={loading}
            >
              <option value="ALL">All</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </Form.Select>
          </Form.Group>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" />
          </div>
        ) : requests.length === 0 ? (
          <Alert variant="info">No leave requests found</Alert>
        ) : (
          <div className="table-responsive">
            <Table striped hover>
              <thead>
                <tr>
                  <th>Date Range</th>
                  <th>Reason</th>
                  <th>Status</th>
                  <th>Applied Date</th>
                  {!studentId && <th>Student</th>}
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>{formatDateRange(request.startDate, request.endDate)}</td>
                    <td>{request.reason}</td>
                    <td>
                      <span className={`badge ${getStatusColor(request.status)}`}>
                        {getStatusLabel(request.status)}
                      </span>
                    </td>
                    <td>{new Date(request.createdAt).toLocaleDateString()}</td>
                    {!studentId && (
                      <td>
                        {request.user
                          ? `${request.user.firstName} ${request.user.lastName}`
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
