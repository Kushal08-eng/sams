"use client";

import { useState, useEffect } from "react";
import { Row, Col, Card, Table, Badge, Button } from "react-bootstrap";
import StatCard from "@/components/dashboard/StatCard";
import AttendanceChart from "@/components/dashboard/AttendanceChart";
import { SkeletonLine, SkeletonRect } from "@/components/dashboard/SkeletonLoader";
import { useUser } from "@/lib/hooks";

interface AttendanceRecord {
  id: string;
  date: string;
  subject: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "ON_LEAVE";
  time: string;
}

export default function StudentDashboard() {
  const { user, loading } = useUser();
  const [dataLoading, setDataLoading] = useState(true);
  const [stats, setStats] = useState({
    attendance: "92%",
    presentToday: "1/6",
    absentDays: "3",
    onLeave: "0",
  });
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>([
    {
      id: "1",
      date: "2025-06-14",
      subject: "Mathematics",
      status: "PRESENT",
      time: "09:00 AM",
    },
    {
      id: "2",
      date: "2025-06-13",
      subject: "English",
      status: "PRESENT",
      time: "10:30 AM",
    },
    {
      id: "3",
      date: "2025-06-12",
      subject: "Physics",
      status: "ABSENT",
      time: "-",
    },
    {
      id: "4",
      date: "2025-06-11",
      subject: "Chemistry",
      status: "LATE",
      time: "10:45 AM",
    },
    {
      id: "5",
      date: "2025-06-10",
      subject: "Biology",
      status: "PRESENT",
      time: "09:15 AM",
    },
  ]);

  useEffect(() => {
    // Simulate data fetch
    const timer = setTimeout(() => setDataLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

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

  const statusVariant = {
    PRESENT: "success",
    ABSENT: "danger",
    LATE: "warning",
    ON_LEAVE: "info",
  };

  return (
    <div>
      <div className="mb-4">
        <h4 className="mb-1">Welcome back, {user?.firstName}!</h4>
        <p className="text-muted small">
          Here's your attendance overview for this semester
        </p>
      </div>

      {/* Stats Cards */}
      <Row className="mb-4 g-3">
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-percent"
            label="Attendance"
            value={stats.attendance}
            variant="primary"
            trend={{ direction: "up", value: "+2%" }}
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-check-circle"
            label="Present Today"
            value={stats.presentToday}
            variant="success"
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-x-circle"
            label="Absent Days"
            value={stats.absentDays}
            variant="danger"
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-calendar-x"
            label="On Leave"
            value={stats.onLeave}
            variant="warning"
          />
        </Col>
      </Row>

      {/* Charts and Tables */}
      <Row className="mb-4 g-3">
        <Col lg={6}>
          <AttendanceChart />
        </Col>
        <Col lg={6}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-bottom py-3">
              <h6 className="mb-0">Quick Actions</h6>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="d-grid gap-2">
                <Button variant="primary" href="/attendance">
                  View All Subjects
                </Button>
                <Button variant="outline-primary" href="/leaves">
                  Apply Leave
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Attendance Table */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white border-bottom py-3">
          <h6 className="mb-0">Recent Attendance (Last 10 Records)</h6>
        </div>
        <div className="table-wrapper">
          <Table hover responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="text-muted small fw-600">Date</th>
                <th className="text-muted small fw-600">Subject</th>
                <th className="text-muted small fw-600">Status</th>
                <th className="text-muted small fw-600">Time</th>
              </tr>
            </thead>
            <tbody>
              {dataLoading ? (
                <tr>
                  <td colSpan={4} className="p-4">
                    <SkeletonLine />
                  </td>
                </tr>
              ) : (
                attendanceRecords.map((record) => (
                  <tr key={record.id}>
                    <td className="small">{record.date}</td>
                    <td className="small">{record.subject}</td>
                    <td>
                      <Badge
                        bg={statusVariant[record.status] || "secondary"}
                        className="badge-status"
                      >
                        {record.status}
                      </Badge>
                    </td>
                    <td className="small">{record.time}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </div>
    </div>
  );
}
