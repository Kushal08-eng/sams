"use client";

import { useState, useEffect } from "react";
import { Row, Col, Card, Table, Badge, Button } from "react-bootstrap";
import StatCard from "@/components/dashboard/StatCard";
import { SkeletonLine, SkeletonRect } from "@/components/dashboard/SkeletonLoader";
import { useUser } from "@/lib/hooks";

interface ActivityLog {
  id: string;
  user: string;
  email: string;
  action: string;
  timestamp: string;
}

export default function AdminDashboard() {
  const { user, loading } = useUser();
  const [dataLoading, setDataLoading] = useState(true);
  const [stats, setStats] = useState({
    totalStudents: "1,240",
    totalTeachers: "85",
    totalClasses: "42",
    attendanceRate: "88.5%",
  });
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([
    {
      id: "1",
      user: "Admin User",
      email: "admin@sams.com",
      action: "Generated Report",
      timestamp: "2025-06-15 10:30 AM",
    },
    {
      id: "2",
      user: "Teacher User",
      email: "teacher@sams.com",
      action: "Marked Attendance",
      timestamp: "2025-06-15 09:45 AM",
    },
    {
      id: "3",
      user: "Student User",
      email: "student@sams.com",
      action: "Submitted Leave Request",
      timestamp: "2025-06-15 08:15 AM",
    },
    {
      id: "4",
      user: "Admin User",
      email: "admin@sams.com",
      action: "Added New User",
      timestamp: "2025-06-14 02:30 PM",
    },
    {
      id: "5",
      user: "Teacher User",
      email: "teacher2@sams.com",
      action: "Modified Class Schedule",
      timestamp: "2025-06-14 11:20 AM",
    },
  ]);

  useEffect(() => {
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

  return (
    <div>
      <div className="mb-4">
        <h4 className="mb-1">Dashboard - System Overview</h4>
        <p className="text-muted small">
          Monitor key metrics and system health
        </p>
      </div>

      {/* Stats Cards */}
      <Row className="mb-4 g-3">
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-people"
            label="Total Students"
            value={stats.totalStudents}
            variant="primary"
            trend={{ direction: "up", value: "+45" }}
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-person-badge"
            label="Total Teachers"
            value={stats.totalTeachers}
            variant="success"
            trend={{ direction: "up", value: "+5" }}
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-building"
            label="Total Classes"
            value={stats.totalClasses}
            variant="warning"
          />
        </Col>
        <Col md={6} lg={3}>
          <StatCard
            icon="bi-graph-up"
            label="Attendance Rate"
            value={stats.attendanceRate}
            variant="danger"
            trend={{ direction: "down", value: "-1.2%" }}
          />
        </Col>
      </Row>

      {/* Charts and Quick Actions */}
      <Row className="mb-4 g-3">
        <Col lg={8}>
          <Card className="border-0 shadow-sm">
            <Card.Header className="bg-white border-bottom py-3">
              <h6 className="mb-0">System Alerts</h6>
            </Card.Header>
            <Card.Body className="p-4">
              <div className="alert alert-warning mb-3" role="alert">
                <i className="bi bi-exclamation-triangle me-2"></i>
                <strong>Storage Warning:</strong> 85% of database capacity used
              </div>
              <div className="alert alert-info mb-3" role="alert">
                <i className="bi bi-info-circle me-2"></i>
                <strong>System Health:</strong> All systems operational
              </div>
              <div className="alert alert-success" role="alert">
                <i className="bi bi-check-circle me-2"></i>
                <strong>Backups:</strong> Last backup completed 2 hours ago
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col lg={4}>
          <Card className="border-0 shadow-sm h-100">
            <Card.Header className="bg-white border-bottom py-3">
              <h6 className="mb-0">Quick Actions</h6>
            </Card.Header>
            <Card.Body className="p-4 d-grid gap-2">
              <Button variant="primary" href="/reports">
                Generate Report
              </Button>
              <Button variant="outline-primary" href="/students">
                Manage Users
              </Button>
              <Button variant="outline-primary" href="/departments">
                Manage Departments
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Recent Activity */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">Recent Activity (Last 20 Actions)</h6>
        </Card.Header>
        <div className="table-wrapper">
          <Table hover responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="text-muted small fw-600">User</th>
                <th className="text-muted small fw-600">Email</th>
                <th className="text-muted small fw-600">Action</th>
                <th className="text-muted small fw-600">Timestamp</th>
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
                activityLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="small fw-500">{log.user}</td>
                    <td className="small text-muted">{log.email}</td>
                    <td className="small">{log.action}</td>
                    <td className="small text-muted">{log.timestamp}</td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
