/**
 * Format a number as a percentage string
 * @param num - Number to format
 * @returns Formatted percentage string (e.g., "92.5%")
 */
export function formatPercentage(num: number): string {
  return `${num.toFixed(1)}%`;
}

/**
 * Format a date as a readable string
 * @param date - Date to format
 * @returns Formatted date string (e.g., "Jun 15, 2026")
 */
export function formatDate(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/**
 * Format a date range as a string
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Formatted date range (e.g., "Jun 15 - Jun 20")
 */
export function formatDateRange(startDate: Date | string, endDate: Date | string): string {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;

  const startStr = start.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  const endStr = end.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return `${startStr} - ${endStr}`;
}

/**
 * Get Bootstrap color class for status
 * @param status - Status string
 * @returns Bootstrap color class
 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    PRESENT: 'success',
    ABSENT: 'danger',
    LATE: 'warning',
    ON_LEAVE: 'info',
    APPROVED: 'success',
    REJECTED: 'danger',
    PENDING: 'warning',
  };
  return `badge bg-${colors[status] || 'secondary'}`;
}

/**
 * Get human-readable status label
 * @param status - Status string
 * @returns Readable label
 */
export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    PRESENT: 'Present',
    ABSENT: 'Absent',
    LATE: 'Late',
    ON_LEAVE: 'On Leave',
    APPROVED: 'Approved',
    REJECTED: 'Rejected',
    PENDING: 'Pending',
  };
  return labels[status] || status;
}

/**
 * Get Bootstrap icon for status
 * @param status - Status string
 * @returns Bootstrap icon class
 */
export function getStatusIcon(status: string): string {
  const icons: Record<string, string> = {
    PRESENT: 'check-circle-fill',
    ABSENT: 'x-circle-fill',
    LATE: 'exclamation-circle-fill',
    ON_LEAVE: 'calendar-check',
    APPROVED: 'check-lg',
    REJECTED: 'x-lg',
    PENDING: 'hourglass-split',
  };
  return `bi bi-${icons[status] || 'dash-circle'}`;
}

/**
 * Format time for display
 * @param date - Date to format
 * @returns Formatted time string (e.g., "2:30 PM")
 */
export function formatTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    meridiem: 'short',
  });
}

/**
 * Format date and time together
 * @param date - Date to format
 * @returns Formatted datetime string
 */
export function formatDateTime(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return `${formatDate(dateObj)} at ${formatTime(dateObj)}`;
}
