import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="py-5"
      style={{
        background: "linear-gradient(135deg, rgba(240, 244, 255, 1) 0%, rgba(230, 240, 250, 1) 100%)",
      }}
    >
      <div className="container">
        <div className="row align-items-center py-5">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <h1 className="display-4 fw-bold mb-3 text-dark">
              Smart Attendance, Simplified.
            </h1>
            <p className="lead text-muted mb-4">
              Intelligent system for real-time tracking, instant reports, and seamless integration.
            </p>
            <div className="d-flex gap-2">
              <Link href="/register" className="btn btn-primary btn-lg">
                Get Started
              </Link>
              <a href="#features" className="btn btn-outline-secondary btn-lg">
                Learn More
              </a>
            </div>
          </div>
          <div className="col-lg-6">
            <div
              className="rounded-3 h-100"
              style={{
                background: "linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(99, 102, 241, 0.1) 100%)",
                minHeight: "400px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div className="text-center text-muted">
                <i className="bi bi-calendar-check display-1 mb-3"></i>
                <p className="fs-5">Mockup Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
