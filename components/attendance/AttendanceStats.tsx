'use client';

import { Card, Row, Col } from 'react-bootstrap';
import { formatPercentage } from '@/lib/formatters';

interface AttendanceStatsProps {
  attendancePercentage: number;
  presentDays: number;
  absentDays: number;
  leaveDays: number;
  lateDays: number;
  totalDays: number;
}

export function AttendanceStats({
  attendancePercentage,
  presentDays,
  absentDays,
  leaveDays,
  lateDays,
  totalDays,
}: AttendanceStatsProps) {
  const getPercentageColor = (percentage: number) => {
    if (percentage >= 80) return 'success';
    if (percentage >= 70) return 'warning';
    return 'danger';
  };

  const color = getPercentageColor(attendancePercentage);

  return (
    <div className="attendance-stats">
      <Row className="g-3 mb-4">
        <Col md={3}>
          <Card className={`border-${color} h-100`}>
            <Card.Body className="text-center">
              <h6 className="text-muted mb-2">Attendance %</h6>
              <h2 className={`text-${color}`}>{formatPercentage(attendancePercentage)}</h2>
              <small className="text-muted">Out of {totalDays} days</small>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="border-success h-100">
            <Card.Body className="text-center">
              <h6 className="text-muted mb-2">Present</h6>
              <h2 className="text-success">{presentDays}</h2>
              <small className="text-muted">days</small>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="border-danger h-100">
            <Card.Body className="text-center">
              <h6 className="text-muted mb-2">Absent</h6>
              <h2 className="text-danger">{absentDays}</h2>
              <small className="text-muted">days</small>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="border-info h-100">
            <Card.Body className="text-center">
              <h6 className="text-muted mb-2">On Leave</h6>
              <h2 className="text-info">{leaveDays}</h2>
              <small className="text-muted">days</small>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Row>
        <Col md={6}>
          <Card>
            <Card.Header>
              <Card.Title className="mb-0">Status Breakdown</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="d-flex flex-column gap-3">
                <div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Present</span>
                    <span>
                      <strong>{presentDays}</strong> ({formatPercentage((presentDays / totalDays) * 100)})
                    </span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-success"
                      style={{ width: `${(presentDays / totalDays) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Absent</span>
                    <span>
                      <strong>{absentDays}</strong> ({formatPercentage((absentDays / totalDays) * 100)})
                    </span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-danger"
                      style={{ width: `${(absentDays / totalDays) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>Late</span>
                    <span>
                      <strong>{lateDays}</strong> ({formatPercentage((lateDays / totalDays) * 100)})
                    </span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-warning"
                      style={{ width: `${(lateDays / totalDays) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="d-flex justify-content-between mb-2">
                    <span>On Leave</span>
                    <span>
                      <strong>{leaveDays}</strong> ({formatPercentage((leaveDays / totalDays) * 100)})
                    </span>
                  </div>
                  <div className="progress">
                    <div
                      className="progress-bar bg-info"
                      style={{ width: `${(leaveDays / totalDays) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card>
            <Card.Header>
              <Card.Title className="mb-0">Summary</Card.Title>
            </Card.Header>
            <Card.Body>
              <ul className="list-unstyled">
                <li className="mb-2">
                  <i className="bi bi-check-circle-fill text-success me-2"></i>
                  <strong>Total Days:</strong> {totalDays}
                </li>
                <li className="mb-2">
                  <i className="bi bi-calendar-check text-info me-2"></i>
                  <strong>Marked Days:</strong> {presentDays + absentDays + lateDays + leaveDays}
                </li>
                <li>
                  <i className={`bi bi-circle-fill text-${color} me-2`}></i>
                  <strong>Status:</strong>{' '}
                  {attendancePercentage >= 80
                    ? 'Excellent'
                    : attendancePercentage >= 70
                      ? 'Good'
                      : 'Needs Improvement'}
                </li>
              </ul>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
