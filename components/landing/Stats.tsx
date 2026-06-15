const stats = [
  {
    number: "10,000+",
    label: "Students",
  },
  {
    number: "500+",
    label: "Institutions",
  },
  {
    number: "99.9%",
    label: "Uptime",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

export default function Stats() {
  return (
    <section id="stats" className="py-5">
      <div className="container">
        <div className="row g-4">
          {stats.map((stat, index) => (
            <div key={index} className="col-sm-6 col-lg-3">
              <div className="text-center p-4">
                <h3 className="display-6 fw-bold text-primary mb-2">{stat.number}</h3>
                <p className="text-muted fs-5">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
