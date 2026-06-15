import type { ReactNode } from "react";
import "../globals.css";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="bg-secondary-subtle min-vh-100 d-flex align-items-center justify-content-center py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12" style={{ maxWidth: "28rem" }}>
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4 p-md-5">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
