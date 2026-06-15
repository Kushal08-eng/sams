import styles from "./Features.module.css";

const features = [
  {
    icon: "bi-clock",
    title: "Real-Time Tracking",
    description: "Monitor attendance in real-time with instant updates and live dashboards.",
  },
  {
    icon: "bi-bar-chart",
    title: "Smart Analytics",
    description: "Comprehensive analytics and insights on attendance patterns and trends.",
  },
  {
    icon: "bi-people",
    title: "Multi-Role Support",
    description: "Support for students, teachers, admins with role-based access control.",
  },
  {
    icon: "bi-shield",
    title: "Secure & Reliable",
    description: "Enterprise-grade security with encrypted data and regular backups.",
  },
  {
    icon: "bi-lightning-charge",
    title: "Lightning Fast",
    description: "Optimized performance with sub-second response times.",
  },
  {
    icon: "bi-graph-up",
    title: "Automated Reports",
    description: "Generate and export attendance reports automatically in multiple formats.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="display-5 fw-bold mb-3 text-dark">Features</h2>
          <p className="lead text-muted">Everything you need for effective attendance management</p>
        </div>
        <div className="row g-4">
          {features.map((feature, index) => (
            <div key={index} className="col-md-6 col-lg-4">
              <div className={`card h-100 border-0 ${styles.featureCard}`}>
                <div className="card-body p-4">
                  <div className="mb-3">
                    <i className={`bi ${feature.icon} display-6 text-primary`}></i>
                  </div>
                  <h5 className="card-title fw-bold text-dark">{feature.title}</h5>
                  <p className="card-text text-muted">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
