import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-light border-top py-5">
      <div className="container">
        <div className="row mb-4">
          <div className="col-md-3 mb-4 mb-md-0">
            <h6 className="fw-bold text-dark mb-3">Product</h6>
            <ul className="list-unstyled gap-2 d-flex flex-column">
              <li>
                <a href="#features" className="text-muted text-decoration-none">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Security
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-4 mb-md-0">
            <h6 className="fw-bold text-dark mb-3">Company</h6>
            <ul className="list-unstyled gap-2 d-flex flex-column">
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-3 mb-4 mb-md-0">
            <h6 className="fw-bold text-dark mb-3">Resources</h6>
            <ul className="list-unstyled gap-2 d-flex flex-column">
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Docs
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="text-muted text-decoration-none">
                  FAQ
                </a>
              </li>
            </ul>
          </div>
          <div className="col-md-3">
            <h6 className="fw-bold text-dark mb-3">Legal</h6>
            <ul className="list-unstyled gap-2 d-flex flex-column">
              <li>
                <Link href="/privacy" className="text-muted text-decoration-none">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-muted text-decoration-none">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/refund" className="text-muted text-decoration-none">
                  Refund
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="text-muted text-decoration-none">
                  Cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <hr />
        <div className="row align-items-center mt-4">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="text-muted mb-0">
              &copy; 2026 SAMS. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <a href="#" className="text-muted text-decoration-none me-3">
              <i className="bi bi-github fs-5"></i>
            </a>
            <a href="#" className="text-muted text-decoration-none me-3">
              <i className="bi bi-linkedin fs-5"></i>
            </a>
            <a href="#" className="text-muted text-decoration-none">
              <i className="bi bi-twitter fs-5"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
