export function SkeletonLine({ width = "100%", height = "1rem" }: { width?: string; height?: string }) {
  return (
    <div
      className="skeleton-loader skeleton-line"
      style={{ width, height }}
    ></div>
  );
}

export function SkeletonRect({
  width = "100%",
  height = "100px",
}: {
  width?: string;
  height?: string;
}) {
  return (
    <div
      className="skeleton-loader skeleton-rect"
      style={{ width, height }}
    ></div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="d-flex gap-2">
          <SkeletonLine width="30%" />
          <SkeletonLine width="30%" />
          <SkeletonLine width="20%" />
          <SkeletonLine width="20%" />
        </div>
      ))}
    </div>
  );
}
