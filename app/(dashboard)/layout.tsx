"use client";

import { ReactNode } from "react";
import { Container } from "react-bootstrap";
import Sidebar from "@/components/dashboard/Sidebar";
import Header from "@/components/dashboard/Header";
import "@/styles/dashboard.css";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="dashboard-layout d-flex">
      <Sidebar />
      <div className="dashboard-main flex-grow-1">
        <Header />
        <main className="dashboard-content">
          <Container fluid className="py-4">
            {children}
          </Container>
        </main>
      </div>
    </div>
  );
}
