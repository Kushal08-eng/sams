'use client';

import { useState, useEffect } from 'react';
import { Card, Spinner, Alert } from 'react-bootstrap';
import { LeaveRequestCard } from './LeaveRequestCard';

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

export function ApprovalPanel() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [approving, setApproving] = useState<string | null>(null);

  useEffect(() => {
    fetchPendingRequests();
  }, []);

  const fetchPendingRequests = async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams({ status: 'PENDING' });
      const response = await fetch(`/api/leave/get?${params}`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch pending requests');
      }

      const data = await response.json();
      // Sort by date, earlier dates first (urgent)
      const sorted = (data.data || []).sort((a: LeaveRequest, b: LeaveRequest) => {
        return new Date(a.startDate).getTime() - new Date(b.startDate).getTime();
      });
      setRequests(sorted);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId: string, approved: boolean) => {
    setApproving(requestId);
    try {
      const response = await fetch('/api/leave/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestId,
          approved,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${approved ? 'approve' : 'reject'} request`);
      }

      // Remove from list
      setRequests((prev) => prev.filter((r) => r.id !== requestId));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setApproving(null);
    }
  };

  return (
    <Card>
      <Card.Header>
        <Card.Title className="mb-0">
          Leave Requests Pending Approval ({requests.length})
        </Card.Title>
      </Card.Header>

      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}

        {loading ? (
          <div className="text-center py-4">
            <Spinner animation="border" />
          </div>
        ) : requests.length === 0 ? (
          <Alert variant="success">No pending leave requests</Alert>
        ) : (
          <div>
            {requests.map((request) => (
              <LeaveRequestCard
                key={request.id}
                request={request}
                canApprove={true}
                onApprove={handleApprove}
                loading={approving === request.id}
              />
            ))}
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
