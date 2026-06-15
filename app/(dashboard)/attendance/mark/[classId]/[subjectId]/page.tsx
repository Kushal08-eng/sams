"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Card, Table, Badge, Button, Spinner, Alert } from "react-bootstrap";

interface Student {
  id: string;
  name: string;
  rollNumber: string;
}

interface AttendanceStatus {
  studentId: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "ON_LEAVE";
}

export default function MarkAttendancePage() {
  const router = useRouter();
  const params = useParams();
  const classId = params.classId as string;
  const subjectId = params.subjectId as string;

  const [students] = useState<Student[]>([
    { id: "1", name: "John Doe", rollNumber: "001" },
    { id: "2", name: "Jane Smith", rollNumber: "002" },
    { id: "3", name: "Robert Johnson", rollNumber: "003" },
    { id: "4", name: "Emily Brown", rollNumber: "004" },
    { id: "5", name: "Michael Davis", rollNumber: "005" },
  ]);

  const [attendance, setAttendance] = useState<Map<string, AttendanceStatus>>(
    new Map()
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleStatusChange = (
    studentId: string,
    status: "PRESENT" | "ABSENT" | "LATE" | "ON_LEAVE"
  ) => {
    setAttendance(new Map(attendance).set(studentId, { studentId, status }));
  };

  const markAllPresent = () => {
    const newAttendance = new Map<string, AttendanceStatus>();
    students.forEach((student) => {
      newAttendance.set(student.id, {
        studentId: student.id,
        status: "PRESENT",
      });
    });
    setAttendance(newAttendance);
  };

  const markAllAbsent = () => {
    const newAttendance = new Map<string, AttendanceStatus>();
    students.forEach((student) => {
      newAttendance.set(student.id, {
        studentId: student.id,
        status: "ABSENT",
      });
    });
    setAttendance(newAttendance);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSuccess(true);
      setTimeout(() => {
        router.push("/attendance");
      }, 2000);
    } catch (error) {
      console.error("Error marking attendance:", error);
    } finally {
      setLoading(false);
    }
  };

  const statusVariant = {
    PRESENT: "success",
    ABSENT: "danger",
    LATE: "warning",
    ON_LEAVE: "info",
  };

  return (
    <div>
      <div className="mb-4">
        <h4 className="mb-1">Mark Attendance</h4>
        <p className="text-muted small">
          Class: {classId} | Subject: {subjectId}
        </p>
      </div>

      {success && (
        <Alert variant="success" dismissible onClose={() => setSuccess(false)}>
          <i className="bi bi-check-circle me-2"></i>
          Attendance marked successfully!
        </Alert>
      )}

      <Card className="border-0 shadow-sm mb-4">
        <Card.Header className="bg-white border-bottom py-3">
          <div className="d-flex justify-content-between align-items-center">
            <h6 className="mb-0">Student Attendance</h6>
            <div className="d-flex gap-2">
              <Button
                variant="outline-success"
                size="sm"
                onClick={markAllPresent}
              >
                Mark All Present
              </Button>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={markAllAbsent}
              >
                Mark All Absent
              </Button>
            </div>
          </div>
        </Card.Header>
        <div className="table-wrapper">
          <Table hover responsive className="mb-0">
            <thead className="bg-light">
              <tr>
                <th className="text-muted small fw-600">Roll No.</th>
                <th className="text-muted small fw-600">Student Name</th>
                <th className="text-muted small fw-600">Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => {
                const studentAttendance = attendance.get(student.id);
                const status =
                  studentAttendance?.status || ("PRESENT" as const);

                return (
                  <tr key={student.id}>
                    <td className="small fw-500">{student.rollNumber}</td>
                    <td className="small">{student.name}</td>
                    <td>
                      <div className="btn-group" role="group">
                        <input
                          type="radio"
                          className="btn-check"
                          name={`status-${student.id}`}
                          id={`present-${student.id}`}
                          checked={status === "PRESENT"}
                          onChange={() =>
                            handleStatusChange(student.id, "PRESENT")
                          }
                        />
                        <label
                          className="btn btn-outline-success btn-sm"
                          htmlFor={`present-${student.id}`}
                        >
                          Present
                        </label>

                        <input
                          type="radio"
                          className="btn-check"
                          name={`status-${student.id}`}
                          id={`absent-${student.id}`}
                          checked={status === "ABSENT"}
                          onChange={() =>
                            handleStatusChange(student.id, "ABSENT")
                          }
                        />
                        <label
                          className="btn btn-outline-danger btn-sm"
                          htmlFor={`absent-${student.id}`}
                        >
                          Absent
                        </label>

                        <input
                          type="radio"
                          className="btn-check"
                          name={`status-${student.id}`}
                          id={`late-${student.id}`}
                          checked={status === "LATE"}
                          onChange={() =>
                            handleStatusChange(student.id, "LATE")
                          }
                        />
                        <label
                          className="btn btn-outline-warning btn-sm"
                          htmlFor={`late-${student.id}`}
                        >
                          Late
                        </label>

                        <input
                          type="radio"
                          className="btn-check"
                          name={`status-${student.id}`}
                          id={`leave-${student.id}`}
                          checked={status === "ON_LEAVE"}
                          onChange={() =>
                            handleStatusChange(student.id, "ON_LEAVE")
                          }
                        />
                        <label
                          className="btn btn-outline-info btn-sm"
                          htmlFor={`leave-${student.id}`}
                        >
                          Leave
                        </label>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        </div>
      </Card>

      <div className="d-flex gap-2 justify-content-end">
        <Button
          variant="outline-secondary"
          onClick={() => router.back()}
          disabled={loading}
        >
          Cancel
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={loading}>
          {loading && (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Submitting...
            </>
          )}
          {!loading && "Submit Attendance"}
        </Button>
      </div>
    </div>
  );
}
