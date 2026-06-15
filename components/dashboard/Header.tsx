"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Dropdown, Badge } from "react-bootstrap";
import { useTheme } from "next-themes";

interface BreadcrumbItem {
  label: string;
  href: string;
}

const breadcrumbMap: Record<string, BreadcrumbItem[]> = {
  "/dashboard": [{ label: "Dashboard", href: "/dashboard" }],
  "/attendance": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Attendance", href: "/attendance" },
  ],
  "/schedule": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Schedule", href: "/schedule" },
  ],
  "/students": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Students", href: "/students" },
  ],
  "/teachers": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Teachers", href: "/teachers" },
  ],
  "/departments": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Departments", href: "/departments" },
  ],
  "/leaves": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Leave Requests", href: "/leaves" },
  ],
  "/reports": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Analytics", href: "/reports" },
  ],
  "/settings": [
    { label: "Dashboard", href: "/dashboard" },
    { label: "Settings", href: "/settings" },
  ],
};

interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
}

export default function Header() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const [notificationCount, setNotificationCount] = useState(2);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUserInfo({
          firstName: payload.firstName || "User",
          lastName: payload.lastName || "",
          email: payload.email,
        });
      } catch {
        setUserInfo(null);
      }
    }
  }, []);

  const breadcrumbs = breadcrumbMap[pathname] || [
    { label: "Dashboard", href: "/dashboard" },
  ];

  if (!mounted) {
    return null;
  }

  return (
    <header className="header bg-white border-bottom py-3 sticky-top">
      <div className="container-fluid px-4">
        <div className="row align-items-center">
          <div className="col-md-8">
            {/* Breadcrumb */}
            <nav aria-label="breadcrumb">
              <ol className="breadcrumb mb-0 small">
                {breadcrumbs.map((item, index) => (
                  <li key={item.href} className="breadcrumb-item">
                    {index === breadcrumbs.length - 1 ? (
                      <span className="text-dark fw-500">{item.label}</span>
                    ) : (
                      <Link href={item.href} className="text-decoration-none">
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="col-md-4">
            <div className="d-flex align-items-center justify-content-end gap-3">
              {/* Notifications */}
              <Dropdown>
                <Dropdown.Toggle
                  variant="link"
                  className="btn btn-link position-relative text-dark text-decoration-none p-0"
                  id="notifications"
                >
                  <i className="bi bi-bell fs-5"></i>
                  {notificationCount > 0 && (
                    <Badge bg="danger" className="position-absolute top-0 end-0">
                      {notificationCount}
                    </Badge>
                  )}
                </Dropdown.Toggle>
                <Dropdown.Menu align="end" className="mt-2">
                  <Dropdown.Item href="#" disabled>
                    You have {notificationCount} new notifications
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item href="#">Mark all as read</Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>

              {/* Dark Mode Toggle */}
              <button
                className="btn btn-link text-dark p-0"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                aria-label="Toggle dark mode"
              >
                {theme === "dark" ? (
                  <i className="bi bi-sun fs-5"></i>
                ) : (
                  <i className="bi bi-moon fs-5"></i>
                )}
              </button>

              {/* User Menu */}
              <Dropdown>
                <Dropdown.Toggle
                  variant="link"
                  className="btn btn-link text-dark text-decoration-none p-0"
                  id="user-menu"
                >
                  <div className="d-flex align-items-center gap-2">
                    <div
                      className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
                      style={{ width: "32px", height: "32px" }}
                    >
                      <span className="fw-bold small">
                        {userInfo?.firstName.charAt(0) || "U"}
                        {userInfo?.lastName.charAt(0) || ""}
                      </span>
                    </div>
                    <span className="d-none d-md-inline small">
                      {userInfo?.firstName}
                    </span>
                  </div>
                </Dropdown.Toggle>
                <Dropdown.Menu align="end" className="mt-2">
                  <Dropdown.Item href="/settings">
                    <i className="bi bi-person me-2"></i>Profile
                  </Dropdown.Item>
                  <Dropdown.Item href="/settings">
                    <i className="bi bi-gear me-2"></i>Settings
                  </Dropdown.Item>
                  <Dropdown.Divider />
                  <Dropdown.Item href="/login" onClick={() => {
                    localStorage.removeItem("token");
                  }}>
                    <i className="bi bi-box-arrow-right me-2"></i>Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
