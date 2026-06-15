"use client";

import { useState, useEffect } from "react";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { useUser } from "@/lib/hooks";

interface SettingsState {
  firstName: string;
  lastName: string;
  email: string;
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
}

export default function SettingsPage() {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [settings, setSettings] = useState<SettingsState>({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    emailNotifications: true,
    smsNotifications: false,
  });

  useEffect(() => {
    if (user) {
      setSettings((prev) => ({
        ...prev,
        firstName: user.firstName || "",
        lastName: user.lastName || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (settings.newPassword !== settings.confirmPassword) {
      setError("New passwords do not match");
      return;
    }

    if (settings.newPassword.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setSuccess(true);
      setSettings((prev) => ({
        ...prev,
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      }));
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError("Failed to change password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-4">
        <h4 className="mb-1">Settings</h4>
        <p className="text-muted small">Manage your account and preferences</p>
      </div>

      {success && (
        <Alert variant="success" dismissible onClose={() => setSuccess(false)}>
          <i className="bi bi-check-circle me-2"></i>
          Settings updated successfully!
        </Alert>
      )}

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError("")}>
          <i className="bi bi-exclamation-circle me-2"></i>
          {error}
        </Alert>
      )}

      {/* Profile Settings */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">Profile Information</h6>
        </Card.Header>
        <Card.Body className="p-4">
          <Form onSubmit={handleProfileUpdate}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-600">First Name</Form.Label>
              <Form.Control
                type="text"
                value={settings.firstName}
                onChange={(e) =>
                  setSettings({ ...settings, firstName: e.target.value })
                }
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-600">Last Name</Form.Label>
              <Form.Control
                type="text"
                value={settings.lastName}
                onChange={(e) =>
                  setSettings({ ...settings, lastName: e.target.value })
                }
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-600">Email</Form.Label>
              <Form.Control
                type="email"
                value={settings.email}
                onChange={(e) =>
                  setSettings({ ...settings, email: e.target.value })
                }
                disabled={loading}
              />
            </Form.Group>

            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Profile"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* Password Settings */}
      <Card className="border-0 shadow-sm mb-4">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">Change Password</h6>
        </Card.Header>
        <Card.Body className="p-4">
          <Form onSubmit={handlePasswordChange}>
            <Form.Group className="mb-3">
              <Form.Label className="small fw-600">Current Password</Form.Label>
              <Form.Control
                type="password"
                value={settings.currentPassword}
                onChange={(e) =>
                  setSettings({ ...settings, currentPassword: e.target.value })
                }
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-600">New Password</Form.Label>
              <Form.Control
                type="password"
                value={settings.newPassword}
                onChange={(e) =>
                  setSettings({ ...settings, newPassword: e.target.value })
                }
                disabled={loading}
              />
              <Form.Text className="text-muted">
                At least 8 characters with uppercase letters and numbers
              </Form.Text>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label className="small fw-600">Confirm Password</Form.Label>
              <Form.Control
                type="password"
                value={settings.confirmPassword}
                onChange={(e) =>
                  setSettings({ ...settings, confirmPassword: e.target.value })
                }
                disabled={loading}
              />
            </Form.Group>

            <Button variant="primary" type="submit" disabled={loading}>
              {loading ? "Updating..." : "Change Password"}
            </Button>
          </Form>
        </Card.Body>
      </Card>

      {/* Notifications */}
      <Card className="border-0 shadow-sm">
        <Card.Header className="bg-white border-bottom py-3">
          <h6 className="mb-0">Notifications</h6>
        </Card.Header>
        <Card.Body className="p-4">
          <Form>
            <Form.Check
              type="switch"
              id="email-notifications"
              label="Email Notifications"
              checked={settings.emailNotifications}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  emailNotifications: e.target.checked,
                })
              }
              className="mb-3"
            />
            <Form.Check
              type="switch"
              id="sms-notifications"
              label="SMS Notifications"
              checked={settings.smsNotifications}
              onChange={(e) =>
                setSettings({ ...settings, smsNotifications: e.target.checked })
              }
            />

            <div className="mt-4">
              <small className="text-muted">
                You'll receive notifications about attendance updates, leave
                approvals, and system announcements.
              </small>
            </div>

            <Button variant="primary" className="mt-3">
              Save Preferences
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
