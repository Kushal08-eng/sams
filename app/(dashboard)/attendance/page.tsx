"use client";

import { useState, useEffect } from "react";
import { Row, Col, Card, Table, Badge, Button, Form } from "react-bootstrap";
import { useUser } from "@/lib/hooks";
import { SkeletonLine } from "@/components/dashboard/SkeletonLoader";

interface AttendanceRecord {
  id: string;
  date: string;
  className: string;
  subject: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "ON_LEAVE";
  time: string;
}

export default function AttendancePage() {
  const { user, loading } = useUser();
  const [dataLoading, setDataLoading] = useState(true);
  const [records, setRecords] = useState<AttendanceRecord[]>([
    {
      id: "1",
      date: "2025-06-15",
      className: "Class 10-A",
      subject: "Mathematics",
      status: "PRESENT",
      time: "09:00 AM",
    },
    {
      id: "2",
      date: "2025-06-14",
      className: "Class 10-A",
      subject: "English",
      status: "PRESENT",
      time: "10:30 AM",
    },
    {
      id: "3",
      date: "2025-06-13",
      className: "Class 10-A",
      subject: "Physics",
      status: "ABSENT",
      time: "-",
    },
    {
      id: "4",
      date: "2025-06-12",
      className: "Class 10-A",
      subject: "Chemistry",
      status: "LATE",
      time: "10:45 AM",
    },
  ]);
  const [filters, setFilters] = useState({
    startDate: "2025-06-01",
    endDate: "2025-06-15",
    status: "",
  });

  useEffect(() => {
    const timer = setTimeout(() => setDataLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const statusVariant = {
    PRESENT: "success",
    ABSENT: "danger",
    LATE: "warning",
    ON_LEAVE: "info",
  };

  const handleExport = () => {
    alert("Exporting attendance records...");
  };

  const isTeacher = user?.role === "TEACHER";

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="mb-1">Attendance</h4>
            <p className="text-muted small">
              {isTeacher
                ? "Manage attendance records for your classes"
                : "View your attendance history"}
            </p>
          </div>
          <Button variant="primary" onClick={handleExport}>
            <i className="bi bi-download me-2"></i>Export
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body className="p-4">
          <Row className="g-3">
            <Col md={4}>
              <Form.Group>
                <Form.Label className="small fw-600">Start Date</Form.Label>
                <Form.Control
                  type="date"
                  value={filters.startDate}
                  onChange={(e) =>
                    setFilters({ ...filters, startDate: e.target.value })
                  }
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label className="small fw-600">End Date</Form.Label>
                <Form.Control
                  type="date"
                  value={filters.endDate}
                  onChange={(e) =>
                    setFilters({ ...filters, endDate: e.target.value })
                  }
                />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label className="small fw-600">Status</Form.Label>
                <Form.Select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="">All</option>
                  <option value="PRESENT">Present</option>
                  <option value="ABSENT">Absent</option>
                  <option value="LATE">Late</option>
                  <option value="ON_LEAVE">On Leave</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Records Table */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">
            {isTeacher ? "Classes" : "Attendance Records"}
          </h6>
        </Card.Header>
        <div className="table-wrapper">
          <Table hover responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="text-muted small fw-600">Date</th>
                <th className="text-muted small fw-600">
                  {isTeacher ? "Class" : "Subject"}
                </th>
                <th className="text-muted small fw-600">
                  {isTeacher ? "Subject" : "Class"}
                </th>
                <th className="text-muted small fw-600">Status</th>
                <th className="text-muted small fw-600">Time</th>
                {isTeacher && (
                  <th className="text-muted small fw-600">Action</th>
                )}
              </tr>
            </thead>
            <tbody>
              {dataLoading ? (
                <tr>
                  <td colSpan={isTeacher ? 6 : 5} className="p-4">
                    <SkeletonLine />
                  </td>
                </tr>
              ) : (
                records.map((record) => (
                  <tr key={record.id}>
                    <td className="small">{record.date}</td>
                    <td className="small">{record.className}</td>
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
                    {isTeacher && (
                      <td>
                        <Button
                          variant="sm btn-outline-primary"
                          size="sm"
                          href={`/attendance/mark/${record.id}`}
                        >
                          Mark
                        </Button>
                      </td>
                    )}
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
