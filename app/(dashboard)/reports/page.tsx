"use client";

import { useState } from "react";
import { Row, Col, Card, Button, Form } from "react-bootstrap";
import { SkeletonRect } from "@/components/dashboard/SkeletonLoader";

interface ReportFilters {
  reportType: "ATTENDANCE" | "LEAVE" | "PERFORMANCE";
  startDate: string;
  endDate: string;
  class: string;
  subject: string;
}

export default function ReportsPage() {
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<ReportFilters>({
    reportType: "ATTENDANCE",
    startDate: "2025-06-01",
    endDate: "2025-06-15",
    class: "",
    subject: "",
  });

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      // Simulate report generation
      await new Promise((resolve) => setTimeout(resolve, 2000));
      alert(
        `Generated ${filters.reportType} report from ${filters.startDate} to ${filters.endDate}`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleExport = (format: "CSV" | "PDF") => {
    alert(`Exporting report as ${format}...`);
  };

  return (
    <div>
      <div className="mb-4">
        <h4 className="mb-1">Analytics & Reports</h4>
        <p className="text-muted small">
          Generate and export attendance reports
        </p>
      </div>

      {/* Filters */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">Report Filters</h6>
        </Card.Header>
        <Card.Body className="p-4">
          <Row className="g-3 mb-3">
            <Col md={6} lg={3}>
              <Form.Group>
                <Form.Label className="small fw-600">Report Type</Form.Label>
                <Form.Select
                  value={filters.reportType}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      reportType: e.target.value as ReportFilters["reportType"],
                    })
                  }
                >
                  <option value="ATTENDANCE">Attendance</option>
                  <option value="LEAVE">Leave</option>
                  <option value="PERFORMANCE">Performance</option>
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={6} lg={3}>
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
            <Col md={6} lg={3}>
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
            <Col md={6} lg={3}>
              <Form.Group>
                <Form.Label className="small fw-600">Class</Form.Label>
                <Form.Select
                  value={filters.class}
                  onChange={(e) =>
                    setFilters({ ...filters, class: e.target.value })
                  }
                >
                  <option value="">All Classes</option>
                  <option value="10-A">10-A</option>
                  <option value="10-B">10-B</option>
                  <option value="11-A">11-A</option>
                  <option value="12-A">12-A</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="d-flex gap-2">
            <Button
              variant="primary"
              onClick={handleGenerateReport}
              disabled={loading}
            >
              {loading ? "Generating..." : "Generate Report"}
            </Button>
            <Button variant="outline-secondary" onClick={() => window.print()}>
              <i className="bi bi-printer me-2"></i>Print
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* Report Preview */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom py-3 d-flex justify-content-between align-items-center">
          <h6 className="mb-0">Report Preview</h6>
          <div className="d-flex gap-2">
            <Button
              variant="outline-success"
              size="sm"
              onClick={() => handleExport("CSV")}
            >
              <i className="bi bi-download me-1"></i>CSV
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleExport("PDF")}
            >
              <i className="bi bi-download me-1"></i>PDF
            </Button>
          </div>
        </Card.Header>
        <Card.Body className="p-4">
          {loading ? (
            <>
              <SkeletonRect height="200px" />
              <div className="mt-3">
                <SkeletonRect height="200px" />
              </div>
            </>
          ) : (
            <>
              <Row className="mb-4 g-3">
                <Col md={6}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h6 className="mb-3">Attendance Summary</h6>
                      <div className="mb-2">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="small">Present</span>
                          <span className="small fw-600">85%</span>
                        </div>
                        <div
                          className="progress"
                          style={{ height: "4px" }}
                          role="progressbar"
                        >
                          <div
                            className="progress-bar bg-success"
                            style={{ width: "85%" }}
                          ></div>
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="d-flex justify-content-between mb-1">
                          <span className="small">Absent</span>
                          <span className="small fw-600">10%</span>
                        </div>
                        <div
                          className="progress"
                          style={{ height: "4px" }}
                          role="progressbar"
                        >
                          <div
                            className="progress-bar bg-danger"
                            style={{ width: "10%" }}
                          ></div>
                        </div>
                      </div>
                      <div>
                        <div className="d-flex justify-content-between mb-1">
                          <span className="small">Late</span>
                          <span className="small fw-600">5%</span>
                        </div>
                        <div
                          className="progress"
                          style={{ height: "4px" }}
                          role="progressbar"
                        >
                          <div
                            className="progress-bar bg-warning"
                            style={{ width: "5%" }}
                          ></div>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
                <Col md={6}>
                  <Card className="border-0 bg-light">
                    <Card.Body>
                      <h6 className="mb-3">Leave Summary</h6>
                      <div className="mb-2">
                        <div className="d-flex justify-content-between">
                          <span className="small">Approved</span>
                          <span className="small fw-600">12</span>
                        </div>
                      </div>
                      <div className="mb-2">
                        <div className="d-flex justify-content-between">
                          <span className="small">Pending</span>
                          <span className="small fw-600">3</span>
                        </div>
                      </div>
                      <div>
                        <div className="d-flex justify-content-between">
                          <span className="small">Rejected</span>
                          <span className="small fw-600">1</span>
                        </div>
                      </div>
                    </Card.Body>
                  </Card>
                </Col>
              </Row>

              <Card className="border-0 bg-light">
                <Card.Body>
                  <h6 className="mb-3">Top Report Insights</h6>
                  <ul className="list-unstyled small">
                    <li className="mb-2">
                      <i className="bi bi-check-circle text-success me-2"></i>
                      Attendance rate improved by 2% this period
                    </li>
                    <li className="mb-2">
                      <i className="bi bi-info-circle text-info me-2"></i>
                      Class 10-A has the highest attendance rate
                    </li>
                    <li>
                      <i className="bi bi-exclamation-circle text-warning me-2"></i>
                      3 pending leave requests require approval
                    </li>
                  </ul>
                </Card.Body>
              </Card>
            </>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
