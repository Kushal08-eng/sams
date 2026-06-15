'use client';

import { useState } from 'react';
import { Form, Button, Card, Alert, Spinner } from 'react-bootstrap';

interface ReportBuilderProps {
  onGenerate?: (config: ReportConfig) => void;
}

export interface ReportConfig {
  reportType: 'ATTENDANCE' | 'LEAVE' | 'PERFORMANCE';
  dateFrom: string;
  dateTo: string;
  classId?: string;
  departmentId?: string;
  studentId?: string;
  format: 'CSV' | 'PDF' | 'EXCEL';
}

export function ReportBuilder({ onGenerate }: ReportBuilderProps) {
  const [config, setConfig] = useState<ReportConfig>({
    reportType: 'ATTENDANCE',
    dateFrom: '',
    dateTo: '',
    format: 'CSV',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setConfig((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): string | null => {
    if (!config.dateFrom) return 'Start date is required';
    if (!config.dateTo) return 'End date is required';

    const from = new Date(config.dateFrom);
    const to = new Date(config.dateTo);

    if (to < from) return 'End date must be after start date';
    return null;
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      onGenerate?.(config);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <Card.Header>
        <Card.Title className="mb-0">Generate Report</Card.Title>
      </Card.Header>

      <Card.Body>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleGenerate}>
          <Form.Group className="mb-3">
            <Form.Label>Report Type</Form.Label>
            <Form.Select
              name="reportType"
              value={config.reportType}
              onChange={handleChange}
              disabled={loading}
              required
            >
              <option value="ATTENDANCE">Attendance Report</option>
              <option value="LEAVE">Leave Usage Report</option>
              <option value="PERFORMANCE">Performance Report</option>
            </Form.Select>
          </Form.Group>

          <div className="row">
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>Start Date</Form.Label>
                <Form.Control
                  type="date"
                  name="dateFrom"
                  value={config.dateFrom}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </Form.Group>
            </div>

            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>End Date</Form.Label>
                <Form.Control
                  type="date"
                  name="dateTo"
                  value={config.dateTo}
                  onChange={handleChange}
                  disabled={loading}
                  required
                />
              </Form.Group>
            </div>
          </div>

          {config.reportType === 'ATTENDANCE' && (
            <div className="row">
              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Class (Optional)</Form.Label>
                  <Form.Control
                    type="text"
                    name="classId"
                    placeholder="Enter class ID"
                    value={config.classId || ''}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group className="mb-3">
                  <Form.Label>Student (Optional)</Form.Label>
                  <Form.Control
                    type="text"
                    name="studentId"
                    placeholder="Enter student ID"
                    value={config.studentId || ''}
                    onChange={handleChange}
                    disabled={loading}
                  />
                </Form.Group>
              </div>
            </div>
          )}

          <Form.Group className="mb-3">
            <Form.Label>Export Format</Form.Label>
            <Form.Select
              name="format"
              value={config.format}
              onChange={handleChange}
              disabled={loading}
              required
            >
              <option value="CSV">CSV</option>
              <option value="PDF">PDF</option>
              <option value="EXCEL">Excel</option>
            </Form.Select>
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            disabled={loading}
          >
            {loading && <Spinner size="sm" className="me-2" />}
            Generate Report
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
