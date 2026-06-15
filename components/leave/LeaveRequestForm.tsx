'use client';

import { useState } from 'react';
import { Form, Button, Alert, Spinner } from 'react-bootstrap';
import { formatDateRange } from '@/lib/formatters';

interface LeaveRequestFormProps {
  onSuccess?: () => void;
}

export function LeaveRequestForm({ onSuccess }: LeaveRequestFormProps) {
  const [formData, setFormData] = useState({
    startDate: '',
    endDate: '',
    reason: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = (): string | null => {
    if (!formData.startDate) return 'Start date is required';
    if (!formData.endDate) return 'End date is required';
    if (!formData.reason || formData.reason.length < 10) {
      return 'Reason must be at least 10 characters';
    }

    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (start < today) return 'Start date cannot be in the past';
    if (end < start) return 'End date must be after start date';

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('/api/leave/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to submit leave request');
      }

      setSuccess(true);
      setFormData({ startDate: '', endDate: '', reason: '' });
      setTimeout(() => {
        setSuccess(false);
        onSuccess?.();
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">Leave request submitted successfully!</Alert>}

      <Form.Group className="mb-3">
        <Form.Label>Start Date</Form.Label>
        <Form.Control
          type="date"
          name="startDate"
          value={formData.startDate}
          onChange={handleChange}
          disabled={loading}
          required
        />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>End Date</Form.Label>
        <Form.Control
          type="date"
          name="endDate"
          value={formData.endDate}
          onChange={handleChange}
          disabled={loading}
          required
        />
      </Form.Group>

      {formData.startDate && formData.endDate && (
        <Form.Group className="mb-3">
          <small className="text-muted">
            Duration: {formatDateRange(formData.startDate, formData.endDate)}
          </small>
        </Form.Group>
      )}

      <Form.Group className="mb-3">
        <Form.Label>Reason for Leave</Form.Label>
        <Form.Control
          as="textarea"
          name="reason"
          value={formData.reason}
          onChange={handleChange}
          disabled={loading}
          rows={4}
          placeholder="Please provide a reason for your leave request (minimum 10 characters)"
          required
        />
        <Form.Text className="text-muted">
          {formData.reason.length} / 10 characters minimum
        </Form.Text>
      </Form.Group>

      <Button
        variant="primary"
        type="submit"
        disabled={loading}
      >
        {loading && <Spinner size="sm" className="me-2" />}
        Submit Leave Request
      </Button>
    </Form>
  );
}
