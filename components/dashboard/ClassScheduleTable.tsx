import { Badge, Table } from "react-bootstrap";

interface ClassScheduleItem {
  time: string;
  className: string;
  subject: string;
  room: string;
  status: "COMPLETED" | "PENDING" | "CANCELLED";
}

interface ClassScheduleTableProps {
  items: ClassScheduleItem[];
}

export default function ClassScheduleTable({ items }: ClassScheduleTableProps) {
  const statusVariant = {
    COMPLETED: "success",
    PENDING: "warning",
    CANCELLED: "secondary",
  };

  return (
    <div className="table-wrapper">
      <Table hover responsive className="mb-0">
        <thead className="bg-light">
          <tr>
            <th className="text-muted small fw-600">Time</th>
            <th className="text-muted small fw-600">Class</th>
            <th className="text-muted small fw-600">Subject</th>
            <th className="text-muted small fw-600">Room</th>
            <th className="text-muted small fw-600">Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td className="small">{item.time}</td>
              <td className="small">{item.className}</td>
              <td className="small">{item.subject}</td>
              <td className="small">{item.room}</td>
              <td>
                <Badge
                  bg={statusVariant[item.status] || "secondary"}
                  className="badge-status"
                >
                  {item.status}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
