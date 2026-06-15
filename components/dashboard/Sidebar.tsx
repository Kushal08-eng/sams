"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useMediaQuery } from "@/lib/hooks";
import { Offcanvas } from "react-bootstrap";

interface NavItem {
  label: string;
  href: string;
  icon: string;
  roles: string[];
}

const navItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "bi-house-door",
    roles: ["STUDENT", "TEACHER", "ADMIN"],
  },
  {
    label: "Attendance",
    href: "/attendance",
    icon: "bi-calendar-check",
    roles: ["STUDENT", "TEACHER", "ADMIN"],
  },
  {
    label: "Schedule",
    href: "/schedule",
    icon: "bi-calendar3",
    roles: ["STUDENT", "TEACHER"],
  },
  {
    label: "Students",
    href: "/students",
    icon: "bi-people",
    roles: ["ADMIN"],
  },
  {
    label: "Teachers",
    href: "/teachers",
    icon: "bi-person-badge",
    roles: ["ADMIN"],
  },
  {
    label: "Departments",
    href: "/departments",
    icon: "bi-building",
    roles: ["ADMIN"],
  },
  {
    label: "Leave Requests",
    href: "/leaves",
    icon: "bi-file-earmark-text",
    roles: ["TEACHER", "ADMIN"],
  },
  {
    label: "Analytics",
    href: "/reports",
    icon: "bi-graph-up",
    roles: ["TEACHER", "ADMIN"],
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "bi-gear",
    roles: ["STUDENT", "TEACHER", "ADMIN"],
  },
];

export default function Sidebar() {
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [userRole, setUserRole] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUserRole(payload.role);
      } catch {
        setUserRole(null);
      }
    }
  }, []);

  const filteredItems = navItems.filter((item) =>
    userRole ? item.roles.includes(userRole) : false
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return pathname === "/dashboard";
    }
    return pathname.startsWith(href);
  };

  const sidebarContent = (
    <>
      <div className="sidebar-header p-3 border-bottom">
        <Link href="/dashboard" className="text-decoration-none">
          <div className="d-flex align-items-center">
            <i className="bi bi-mortarboard-fill text-primary fs-5"></i>
            <span className="ms-2 fw-bold text-dark d-none d-md-inline">
              SAMS
            </span>
          </div>
        </Link>
      </div>

      <nav className="sidebar-nav flex-grow-1 p-2">
        {filteredItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nav-item d-flex align-items-center px-3 py-2 rounded-2 mb-1 text-decoration-none transition-all ${
              isActive(item.href)
                ? "bg-primary-subtle text-primary border-start border-3 border-primary"
                : "text-muted hover:text-dark"
            }`}
            onClick={() => setShowMobileMenu(false)}
          >
            <i className={`bi ${item.icon} me-3`}></i>
            <span className="d-none d-md-inline">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer p-3 border-top">
        <button
          onClick={handleLogout}
          className="btn btn-outline-danger btn-sm w-100 d-flex align-items-center justify-content-center"
        >
          <i className="bi bi-box-arrow-right me-2"></i>
          <span className="d-none d-md-inline">Logout</span>
        </button>
      </div>
    </>
  );

  if (isMobile) {
    return (
      <>
        <button
          className="btn btn-primary position-fixed bottom-0 start-0 m-3"
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          style={{ zIndex: 999 }}
        >
          <i className="bi bi-list"></i>
        </button>

        <Offcanvas
          show={showMobileMenu}
          onHide={() => setShowMobileMenu(false)}
          placement="start"
          responsive="md"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title>Menu</Offcanvas.Title>
          </Offcanvas.Header>
          <Offcanvas.Body className="d-flex flex-column p-0">
            {sidebarContent}
          </Offcanvas.Body>
        </Offcanvas>
      </>
    );
  }

  return (
    <aside className="sidebar bg-light border-end" style={{ width: "256px" }}>
      {sidebarContent}
    </aside>
  );
}
