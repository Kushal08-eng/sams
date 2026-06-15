"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Spinner } from "react-bootstrap";
import { useUser } from "@/lib/hooks";

export default function DashboardHub() {
  const router = useRouter();
  const { user, loading } = useUser();
  const [redirecting, setRedirecting] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.push("/login");
      } else {
        const path = {
          STUDENT: "/student/dashboard",
          TEACHER: "/teacher/dashboard",
          ADMIN: "/admin/dashboard",
        }[user.role] || "/login";

        router.push(path);
      }
    }
  }, [user, loading, router]);

  if (loading || redirecting) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return null;
}
