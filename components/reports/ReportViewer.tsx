'use client';

import { Card, Button, Table, Row, Col } from 'react-bootstrap';
import { formatDate, formatPercentage } from '@/lib/formatters';

interface ReportData {
  summary?: {
    total: number;
    present?: number;
    absent?: number;
    late?: number;
    onLeave?: number;
    percentage?: string;
  };
  details?: any[];
  dateRange?: {
    from: string;
    to: string;
  };
}

interface ReportViewerProps {
  data: ReportData;
  type: 'ATTENDANCE' | 'LEAVE' | 'PERFORMANCE';
}

export function ReportViewer({ data, type }: ReportViewerProps) {
  const downloadReport = (format: 'CSV' | 'PDF' | 'EXCEL') => {
    // TODO: Implement download logic
    console.log(`Downloading ${type} report as ${format}`);
  };

  const printReport = () => {
    window.print();
  };

  return (
    <div>
      <Card className="mb-3">
        <Card.Header className="d-flex justify-content-between align-items-center">
          <Card.Title className="mb-0">{type} Report</Card.Title>
          <div className="btn-group btn-group-sm" role="group">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => downloadReport('CSV')}
            >
              <i className="bi bi-filetype-csv me-1"></i>CSV
            </Button>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => downloadReport('PDF')}
            >
              <i className="bi bi-filetype-pdf me-1"></i>PDF
            </Button>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={() => downloadReport('EXCEL')}
            >
              <i className="bi bi-filetype-xlsx me-1"></i>Excel
            </Button>
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={printReport}
            >
              <i className="bi bi-printer me-1"></i>Print
            </Button>
          </div>
        </Card.Header>

        <Card.Body>
          {data.dateRange && (
            <div className="alert alert-info mb-3">
              Report Period: {formatDate(data.dateRange.from)} to{' '}
              {formatDate(data.dateRange.to)}
            </div>
          )}

          {type === 'ATTENDANCE' && data.summary && (
            <div>
              <h5 className="mb-3">Summary</h5>
              <Row className="g-3 mb-4">
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Total Days</small>
                    <h4 className="mb-0">{data.summary.total}</h4>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Present</small>
                    <h4 className="mb-0 text-success">{data.summary.present || 0}</h4>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Absent</small>
                    <h4 className="mb-0 text-danger">{data.summary.absent || 0}</h4>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Attendance %</small>
                    <h4 className="mb-0">{data.summary.percentage || '0%'}</h4>
                  </div>
                </Col>
              </Row>

              {data.details && data.details.length > 0 && (
                <div>
                  <h5 className="mb-3">Detailed Report</h5>
                  <div className="table-responsive">
                    <Table striped hover>
                      <thead>
                        <tr>
                          <th>Student</th>
                          <th>Total</th>
                          <th>Present</th>
                          <th>Absent</th>
                          <th>Late</th>
                          <th>On Leave</th>
                          <th>Percentage</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.details.map((detail, idx) => (
                          <tr key={idx}>
                            <td>
                              {detail.student.firstName} {detail.student.lastName}
                            </td>
                            <td>{detail.stats.total}</td>
                            <td className="text-success">{detail.stats.present}</td>
                            <td className="text-danger">{detail.stats.absent}</td>
                            <td className="text-warning">{detail.stats.late}</td>
                            <td className="text-info">{detail.stats.onLeave}</td>
                            <td>
                              <strong>{detail.stats.percentage}%</strong>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </Table>
                  </div>
                </div>
              )}
            </div>
          )}

          {type === 'LEAVE' && data.summary && (
            <div>
              <h5 className="mb-3">Leave Summary</h5>
              <Row className="g-3">
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Total Requests</small>
                    <h4 className="mb-0">{data.summary.total}</h4>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Approved</small>
                    <h4 className="mb-0 text-success">{data.summary.present || 0}</h4>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Pending</small>
                    <h4 className="mb-0 text-warning">{data.summary.absent || 0}</h4>
                  </div>
                </Col>
                <Col md={3}>
                  <div className="p-3 bg-light rounded">
                    <small className="text-muted d-block">Rejected</small>
                    <h4 className="mb-0 text-danger">{data.summary.late || 0}</h4>
                  </div>
                </Col>
              </Row>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
