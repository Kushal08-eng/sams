'use client';

import { useState, useEffect } from 'react';
import { Badge } from 'react-bootstrap';
import { useNotifications } from '@/hooks/useSocket';

interface Notification {
  id: number;
  type: string;
  message: string;
  timestamp: string;
  read?: boolean;
}

export function NotificationBell() {
  const { notifications, connected } = useNotifications();
  const [showDropdown, setShowDropdown] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: number) => {
    // TODO: Implement mark as read
    console.log('Mark notification as read:', id);
  };

  return (
    <div className="position-relative">
      <button
        className="btn btn-link position-relative"
        onClick={() => setShowDropdown(!showDropdown)}
        aria-label="Notifications"
      >
        <i className="bi bi-bell fs-5"></i>
        {unreadCount > 0 && (
          <Badge
            bg="danger"
            pill
            className="position-absolute top-0 start-100 translate-middle"
          >
            {unreadCount}
          </Badge>
        )}
      </button>

      {showDropdown && (
        <div className="dropdown-menu dropdown-menu-end show position-absolute mt-2 shadow">
          <div className="dropdown-header">
            Notifications
            {!connected && (
              <small className="text-muted d-block">Connecting...</small>
            )}
          </div>
          <div className="notification-list" style={{ maxHeight: '400px', overflowY: 'auto' }}>
            {notifications.length === 0 ? (
              <div className="dropdown-item text-muted text-center py-3">
                No notifications
              </div>
            ) : (
              notifications.map((notification) => (
                <button
                  key={notification.id}
                  className="dropdown-item text-start"
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="d-flex justify-content-between">
                    <strong className="small">{notification.type}</strong>
                    {!notification.read && <span className="badge bg-primary">New</span>}
                  </div>
                  <p className="mb-1 small">{notification.message}</p>
                  <small className="text-muted">
                    {new Date(notification.timestamp).toLocaleTimeString()}
                  </small>
                </button>
              ))
            )}
          </div>
          <div className="dropdown-divider"></div>
          <a href="/notifications" className="dropdown-item text-center small">
            View All Notifications
          </a>
        </div>
      )}
    </div>
  );
}
