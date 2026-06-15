interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  variant?: "primary" | "success" | "warning" | "danger";
  trend?: {
    direction: "up" | "down";
    value: string;
  };
}

export default function StatCard({
  icon,
  label,
  value,
  variant = "primary",
  trend,
}: StatCardProps) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="d-flex align-items-start justify-content-between">
        <div>
          <p className="stat-card-label mb-1">{label}</p>
          <div className="stat-card-value">{value}</div>
          {trend && (
            <div className={`stat-card-trend trend-${trend.direction}`}>
              <i
                className={`bi bi-arrow-${
                  trend.direction === "up" ? "up" : "down"
                } me-1`}
              ></i>
              {trend.value}
            </div>
          )}
        </div>
        <div className={`stat-card-icon`}>
          <i className={`bi ${icon}`}></i>
        </div>
      </div>
    </div>
  );
}
