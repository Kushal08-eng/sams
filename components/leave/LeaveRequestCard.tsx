'use client';

import { Card, Button, Badge } from 'react-bootstrap';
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

interface LeaveRequestCardProps {
  request: LeaveRequest;
  canApprove?: boolean;
  onApprove?: (id: string, approved: boolean) => void;
  loading?: boolean;
}

export function LeaveRequestCard({
  request,
  canApprove = false,
  onApprove,
  loading = false,
}: LeaveRequestCardProps) {
  return (
    <Card className="mb-3">
      <Card.Body>
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <Card.Title className="mb-1">
              {request.user
                ? `${request.user.firstName} ${request.user.lastName}`
                : 'Your Leave Request'}
            </Card.Title>
            <small className="text-muted">
              Applied on {new Date(request.createdAt).toLocaleDateString()}
            </small>
          </div>
          <Badge className={getStatusColor(request.status)}>
            {getStatusLabel(request.status)}
          </Badge>
        </div>

        <div className="mb-3">
          <p className="mb-2">
            <strong>Duration:</strong> {formatDateRange(request.startDate, request.endDate)}
          </p>
          <p className="mb-0">
            <strong>Reason:</strong> {request.reason}
          </p>
        </div>

        {canApprove && request.status === 'PENDING' && (
          <div className="d-flex gap-2">
            <Button
              variant="success"
              size="sm"
              onClick={() => onApprove?.(request.id, true)}
              disabled={loading}
            >
              <i className="bi bi-check-lg me-1"></i>Approve
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => onApprove?.(request.id, false)}
              disabled={loading}
            >
              <i className="bi bi-x-lg me-1"></i>Reject
            </Button>
          </div>
        )}
      </Card.Body>
    </Card>
  );
}
