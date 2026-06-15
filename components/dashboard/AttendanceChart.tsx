"use client";

export default function AttendanceChart() {
  // Placeholder for chart - will be implemented with recharts/chart.js
  const data = [
    { day: "Mon", percentage: 85 },
    { day: "Tue", percentage: 88 },
    { day: "Wed", percentage: 90 },
    { day: "Thu", percentage: 87 },
    { day: "Fri", percentage: 92 },
    { day: "Sat", percentage: 0 },
    { day: "Sun", percentage: 0 },
  ];

  return (
    <div className="card border-0 shadow-sm h-100">
      <div className="card-header bg-white border-bottom py-3">
        <h6 className="mb-0">Attendance Trend (Last 7 Days)</h6>
      </div>
      <div className="card-body p-4">
        <div className="d-flex align-items-flex-end gap-2 h-100">
          {data.map((item) => (
            <div key={item.day} className="flex-grow-1 text-center">
              <div
                className="bg-primary rounded-top"
                style={{
                  height: `${item.percentage}px`,
                  minHeight: "2px",
                  marginBottom: "8px",
                }}
              ></div>
              <small className="text-muted">{item.day}</small>
            </div>
          ))}
        </div>
        <div className="mt-3 text-center">
          <small className="text-muted">Average: 89%</small>
        </div>
      </div>
    </div>
  );
}
