"use client";

import { useState } from "react";
import { Card, Table, Badge, Button, Modal, Form } from "react-bootstrap";
import LeaveRequestCard from "@/components/dashboard/LeaveRequestCard";
import { useUser } from "@/lib/hooks";

interface LeaveRequest {
  id: string;
  studentName: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "REJECTED";
}

export default function LeavesPage() {
  const { user } = useUser();
  const isStudent = user?.role === "STUDENT";
  const [showForm, setShowForm] = useState(false);
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([
    {
      id: "1",
      studentName: "John Doe",
      startDate: "2025-06-16",
      endDate: "2025-06-17",
      reason: "Medical appointment",
      status: "PENDING",
    },
    {
      id: "2",
      studentName: "Jane Smith",
      startDate: "2025-06-20",
      endDate: "2025-06-22",
      reason: "Family event",
      status: "PENDING",
    },
    {
      id: "3",
      studentName: "Robert Johnson",
      startDate: "2025-06-10",
      endDate: "2025-06-12",
      reason: "Illness",
      status: "APPROVED",
    },
  ]);
  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    reason: "",
  });

  const handleApprove = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((req) =>
        req.id === id ? { ...req, status: "APPROVED" as const } : req
      )
    );
  };

  const handleReject = (id: string) => {
    setLeaveRequests(
      leaveRequests.map((req) =>
        req.id === id ? { ...req, status: "REJECTED" as const } : req
      )
    );
  };

  const handleSubmitLeaveRequest = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: LeaveRequest = {
      id: String(leaveRequests.length + 1),
      studentName: user?.firstName || "Student",
      startDate: formData.startDate,
      endDate: formData.endDate,
      reason: formData.reason,
      status: "PENDING",
    };
    setLeaveRequests([newRequest, ...leaveRequests]);
    setFormData({ startDate: "", endDate: "", reason: "" });
    setShowForm(false);
  };

  const studentRequests = leaveRequests.filter(
    (req) => req.studentName === user?.firstName
  );
  const requestsToDisplay = isStudent ? studentRequests : leaveRequests;
  const pendingRequests = requestsToDisplay.filter(
    (req) => req.status === "PENDING"
  );

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="mb-1">Leave Requests</h4>
            <p className="text-muted small">
              {isStudent
                ? "Apply for leave and track your requests"
                : "Manage and approve leave requests"}
            </p>
          </div>
          {isStudent && (
            <Button variant="primary" onClick={() => setShowForm(true)}>
              <i className="bi bi-plus-circle me-2"></i>Apply for Leave
            </Button>
          )}
        </div>
      </div>

      {/* Apply Leave Modal */}
      {isStudent && (
        <Modal show={showForm} onHide={() => setShowForm(false)}>
          <Modal.Header closeButton>
            <Modal.Title>Apply for Leave</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form onSubmit={handleSubmitLeaveRequest}>
              <Form.Group className="mb-3">
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="date"
                  value={formData.startDate}
                  onChange={(e) =>
                    setFormData({ ...formData, startDate: e.target.value })
                  }
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>End Date</Form.Label>
                <Form.Control
                  type="date"
                  value={formData.endDate}
                  onChange={(e) =>
                    setFormData({ ...formData, endDate: e.target.value })
                  }
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Reason</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  placeholder="Enter reason for leave..."
                  value={formData.reason}
                  onChange={(e) =>
                    setFormData({ ...formData, reason: e.target.value })
                  }
                  required
                />
              </Form.Group>
              <div className="d-flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => setShowForm(false)}
                  className="flex-grow-1"
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  type="submit"
                  className="flex-grow-1"
                >
                  Submit
                </Button>
              </div>
            </Form>
          </Modal.Body>
        </Modal>
      )}

      {/* Pending Requests */}
      {!isStudent && pendingRequests.length > 0 && (
        <Card className="border-0 shadow-sm mb-4">
          <Card.Header className="bg-warning bg-opacity-10 border-bottom py-3">
            <h6 className="mb-0">
              <i className="bi bi-exclamation-triangle me-2"></i>
              Pending Requests ({pendingRequests.length})
            </h6>
          </Card.Header>
          <Card.Body className="p-4">
            {pendingRequests.map((request) => (
              <LeaveRequestCard
                key={request.id}
                studentName={request.studentName}
                startDate={request.startDate}
                endDate={request.endDate}
                reason={request.reason}
                status={request.status}
                onApprove={() => handleApprove(request.id)}
                onReject={() => handleReject(request.id)}
              />
            ))}
          </Card.Body>
        </Card>
      )}

      {/* All Requests */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">
            {isStudent ? "Your Leave Requests" : "All Leave Requests"}
          </h6>
        </Card.Header>
        <Card.Body className="p-0">
          {requestsToDisplay.map((request) =>
            isStudent || request.status !== "PENDING" ? (
              <div key={request.id} className="border-bottom p-4">
                <div className="row align-items-start">
                  <div className="col-md-8">
                    <h6 className="mb-1">{request.studentName}</h6>
                    <p className="text-muted small mb-2">
                      <i className="bi bi-calendar me-1"></i>
                      {request.startDate} to {request.endDate}
                    </p>
                    <p className="text-secondary small">{request.reason}</p>
                  </div>
                  <div className="col-md-4 text-md-end">
                    <Badge
                      bg={
                        request.status === "APPROVED"
                          ? "success"
                          : request.status === "REJECTED"
                            ? "danger"
                            : "warning"
                      }
                    >
                      {request.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ) : null
          )}
          {requestsToDisplay.length === 0 && (
            <div className="p-4 text-center text-muted">
              No leave requests found
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
