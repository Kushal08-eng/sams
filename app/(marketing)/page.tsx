import Link from "next/link";
import Hero from "@/components/landing/Hero";
import Features from "@/components/landing/Features";
import Stats from "@/components/landing/Stats";
import Footer from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top border-bottom">
        <div className="container">
          <Link className="navbar-brand fw-bold fs-4" href="/">
            SAMS
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#features">
                  Features
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  About
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  Contact
                </a>
              </li>
            </ul>
            <Link href="/register" className="btn btn-primary ms-3">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <Hero />
      <Features />
      <Stats />
      <Footer />
    </>
  );
}
