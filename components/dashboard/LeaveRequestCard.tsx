import { Badge } from "react-bootstrap";

interface LeaveRequestCardProps {
  studentName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
  onApprove?: () => void;
  onReject?: () => void;
}

export default function LeaveRequestCard({
  studentName,
  startDate,
  endDate,
  reason,
  status,
  onApprove,
  onReject,
}: LeaveRequestCardProps) {
  const statusVariant = {
    PENDING: "warning",
    APPROVED: "success",
    REJECTED: "danger",
  }[status];

  return (
    <div className="card border-0 shadow-sm mb-3">
      <div className="card-body">
        <div className="row align-items-start">
          <div className="col-md-8">
            <h6 className="mb-1">{studentName}</h6>
            <p className="text-muted small mb-2">
              <i className="bi bi-calendar me-1"></i>
              {startDate} to {endDate}
            </p>
            <p className="text-secondary small">{reason}</p>
          </div>
          <div className="col-md-4 text-md-end">
            <Badge bg={statusVariant} className="mb-3">
              {status}
            </Badge>
            {status === "PENDING" && (
              <div className="d-flex gap-2">
                <button
                  className="btn btn-sm btn-success"
                  onClick={onApprove}
                >
                  Approve
                </button>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={onReject}
                >
                  Reject
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
