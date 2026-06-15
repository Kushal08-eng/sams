/**
 * Calculate attendance percentage
 * @param present - Number of present days
 * @param total - Total number of days
 * @returns Attendance percentage (0-100)
 */
export function calculateAttendancePercentage(present: number, total: number): number {
  if (total === 0) return 0;
  return (present / total) * 100;
}

/**
 * Get number of days between two dates (inclusive)
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Number of days
 */
export function getDaysBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;

  const diffTime = Math.abs(end.getTime() - start.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to make inclusive

  return diffDays;
}

/**
 * Get number of weekdays (Mon-Fri) between two dates
 * @param startDate - Start date
 * @param endDate - End date
 * @returns Number of weekdays
 */
export function getWeekdaysBetween(startDate: Date | string, endDate: Date | string): number {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const end = typeof endDate === 'string' ? new Date(endDate) : endDate;

  let count = 0;
  const current = new Date(start);

  while (current <= end) {
    const dayOfWeek = current.getDay();
    if (dayOfWeek !== 0 && dayOfWeek !== 6) {
      // 0 is Sunday, 6 is Saturday
      count++;
    }
    current.setDate(current.getDate() + 1);
  }

  return count;
}

/**
 * Check if a date is a weekend
 * @param date - Date to check
 * @returns True if weekend (Sat or Sun)
 */
export function isWeekend(date: Date | string): boolean {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const dayOfWeek = dateObj.getDay();
  return dayOfWeek === 0 || dayOfWeek === 6;
}

/**
 * Get days of week name from number
 * @param dayNum - Day number (0-6)
 * @returns Day name
 */
export function getDayName(dayNum: number): string {
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  return days[dayNum] || 'Unknown';
}

/**
 * Get month name from date
 * @param date - Date to get month from
 * @returns Month name
 */
export function getMonthName(date: Date | string): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return dateObj.toLocaleDateString('en-US', { month: 'long' });
}

/**
 * Calculate average of an array
 * @param numbers - Array of numbers
 * @returns Average value
 */
export function getAverage(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  return sum / numbers.length;
}

/**
 * Group array by a key function
 * @param arr - Array to group
 * @param keyFn - Function to extract key from item
 * @returns Grouped object
 */
export function groupBy<T>(arr: T[], keyFn: (item: T) => string): Record<string, T[]> {
  return arr.reduce(
    (acc, item) => {
      const key = keyFn(item);
      if (!acc[key]) {
        acc[key] = [];
      }
      acc[key].push(item);
      return acc;
    },
    {} as Record<string, T[]>
  );
}

/**
 * Calculate percentile rank
 * @param value - Value to rank
 * @param array - Array to rank within
 * @returns Percentile (0-100)
 */
export function getPercentileRank(value: number, array: number[]): number {
  const sorted = [...array].sort((a, b) => a - b);
  const index = sorted.findIndex((v) => v >= value);
  if (index === -1) return 100;
  return (index / sorted.length) * 100;
}
