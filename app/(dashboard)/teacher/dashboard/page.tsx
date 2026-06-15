"use client";

import { useState, useEffect } from "react";
import { Row, Col, Card, Table, Badge, Button } from "react-bootstrap";
import StatCard from "@/components/dashboard/StatCard";
import ClassScheduleTable from "@/components/dashboard/ClassScheduleTable";
import LeaveRequestCard from "@/components/dashboard/LeaveRequestCard";
import { SkeletonLine, SkeletonRect } from "@/components/dashboard/SkeletonLoader";
import { useUser } from "@/lib/hooks";

export default function TeacherDashboard() {
  const { user, loading } = useUser();
  const [dataLoading, setDataLoading] = useState(true);
  const [stats, setStats] = useState({
    classesToday: "3",
    presentStudents: "42/45",
    pendingAttendance: "1",
    leavesToApprove: "2",
  });

  useEffect(() => {
    const timer = setTimeout(() => setDataLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const classSchedule = [
    {
      time: "09:00 AM",
      className: "Class 10-A",
      subject: "Mathematics",
      room: "201",
      status: "COMPLETED" as const,
    },
    {
      time: "10:30 AM",
      className: "Class 10-B",
      subject: "Mathematics",
      room: "202",
      status: "PENDING" as const,
    },
    {
      time: "12:00 PM",
      className: "Class 11-A",
      subject: "Advanced Math",
      room: "301",
      status: "PENDING" as const,
    },
  ];

  const leaveRequests = [
    {
      studentName: "John Doe",
      startDate: "2025-06-16",
      endDate: "2025-06-17",
      reason: "Medical appointment",
      status: "PENDING" as const,
    },
    {
      studentName: "Jane Smith",
      startDate: "2025-06-20",
      endDate: "2025-06-22",
      reason: "Family event",
      status: "PENDING" as const,
    },
  ];

  if (loading) {
    return (
      <div className="py-4">
        <SkeletonLine width="40%" height="2rem" />
        <div className="mt-4">
          <SkeletonRect height="120px" />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-4">
        <h4 className="mb-1">Good morning, {user?.firstName}!</h4>
        <p className="text-muted small">
          Here's what's happening in your classes today
        </p>
      </div>

      {/* Stats Cards */}
      <Row className="mb-4 g-3">
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-calendar"
            label="Classes Today"
            value={stats.classesToday}
            variant="primary"
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-check-circle"
            label="Students Present"
            value={stats.presentStudents}
            variant="success"
            trend={{ direction: "up", value: "+1%" }}
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-clock"
            label="Pending Attendance"
            value={stats.pendingAttendance}
            variant="warning"
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-file-earmark"
            label="Leaves to Approve"
            value={stats.leavesToApprove}
            variant="danger"
          />
        </Col>
      </Row>

      {/* Class Schedule */}
      <Row className="mb-4 g-3">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom py-3">
              <h6 className="mb-0">Today's Class Schedule</h6>
            </Card.Header>
            <Card.Body className="p-4">
              <ClassScheduleTable items={classSchedule} />
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-bottom py-3">
              <h6 className="mb-0">Quick Actions</h6>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="d-grid gap-2">
                <Button variant="primary" href="/attendance/mark/1">
                  Mark Attendance
                </Button>
                <Button variant="outline-primary" href="/reports">
                  View Reports
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Leave Requests */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">Leave Requests to Review</h6>
        </Card.Header>
        <Card.Body className="p-4">
          {dataLoading ? (
            <SkeletonLine />
          ) : (
            leaveRequests.map((request, index) => (
              <LeaveRequestCard
                key={index}
                studentName={request.studentName}
                startDate={request.startDate}
                endDate={request.endDate}
                reason={request.reason}
                status={request.status}
                onApprove={() => alert(`Approved: ${request.studentName}`)}
                onReject={() => alert(`Rejected: ${request.studentName}`)}
              />
            ))
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
