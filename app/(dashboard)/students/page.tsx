"use client";

import { useState } from "react";
import { Card, Table, Badge, Button, Form } from "react-bootstrap";
import { SkeletonLine } from "@/components/dashboard/SkeletonLoader";

interface Student {
  id: string;
  name: string;
  email: string;
  class: string;
  status: "ACTIVE" | "INACTIVE";
  attendanceRate: string;
}

export default function StudentsPage() {
  const [dataLoading] = useState(false);
  const [students, setStudents] = useState<Student[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@example.com",
      class: "10-A",
      status: "ACTIVE",
      attendanceRate: "92%",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@example.com",
      class: "10-A",
      status: "ACTIVE",
      attendanceRate: "88%",
    },
    {
      id: "3",
      name: "Robert Johnson",
      email: "robert@example.com",
      class: "10-B",
      status: "ACTIVE",
      attendanceRate: "85%",
    },
    {
      id: "4",
      name: "Emily Brown",
      email: "emily@example.com",
      class: "10-A",
      status: "INACTIVE",
      attendanceRate: "45%",
    },
  ]);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  return (
    <div>
      <div className="mb-4">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h4 className="mb-1">Students</h4>
            <p className="text-muted small">Manage all students in the system</p>
          </div>
          <Button variant="primary" href="/students/new">
            <i className="bi bi-plus-circle me-2"></i>Add Student
          </Button>
        </div>
      </div>

      {/* Search */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Body className="p-3">
          <Form.Control
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Card.Body>
      </Card>

      {/* Students Table */}
      <Card className="border-0 shadow-sm">
        <div className="table-wrapper">
          <Table hover responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="text-muted small fw-600">Name</th>
                <th className="text-muted small fw-600">Email</th>
                <th className="text-muted small fw-600">Class</th>
                <th className="text-muted small fw-600">Status</th>
                <th className="text-muted small fw-600">Attendance</th>
                <th className="text-muted small fw-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {dataLoading ? (
                <tr>
                  <td colSpan={6} className="p-4">
                    <SkeletonLine />
                  </td>
                </tr>
              ) : filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td className="small fw-500">{student.name}</td>
                    <td className="small text-muted">{student.email}</td>
                    <td className="small">{student.class}</td>
                    <td>
                      <Badge
                        bg={student.status === "ACTIVE" ? "success" : "danger"}
                        className="badge-status"
                      >
                        {student.status}
                      </Badge>
                    </td>
                    <td className="small">{student.attendanceRate}</td>
                    <td>
                      <div className="btn-group btn-group-sm" role="group">
                        <Button
                          variant="outline-primary"
                          size="sm"
                          href={`/students/${student.id}`}
                        >
                          Edit
                        </Button>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-4 text-muted">
                    No students found
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
