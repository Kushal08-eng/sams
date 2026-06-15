/**
 * Email service utility functions
 * Configured for nodemailer or SendGrid
 */

const SMTP_HOST = process.env.SMTP_HOST || 'localhost';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '587');
const SMTP_USER = process.env.SMTP_USER || '';
const SMTP_PASS = process.env.SMTP_PASS || '';
const SENDER_EMAIL = process.env.SENDER_EMAIL || 'noreply@sams.local';
const SENDER_NAME = process.env.SENDER_NAME || 'SAMS System';

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * Send email (stub for nodemailer integration)
 * @param options - Email options
 * @returns Promise with message ID
 */
export async function sendEmail(options: EmailOptions): Promise<{ messageId: string }> {
  // TODO: Implement nodemailer integration
  // For now, log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log('Email would be sent:', options);
  }

  return { messageId: `mock-${Date.now()}` };
}

/**
 * Send leave request notification to teachers/admins
 * @param recipientEmail - Recipient email
 * @param studentName - Student name
 * @param startDate - Leave start date
 * @param endDate - Leave end date
 * @param reason - Leave reason
 */
export async function sendLeaveRequestNotification(
  recipientEmail: string,
  studentName: string,
  startDate: Date,
  endDate: Date,
  reason: string
): Promise<{ messageId: string }> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px;">
      <h2>New Leave Request</h2>
      <p>A student has submitted a new leave request:</p>
      <ul>
        <li><strong>Student:</strong> ${studentName}</li>
        <li><strong>From:</strong> ${startDate.toLocaleDateString()}</li>
        <li><strong>To:</strong> ${endDate.toLocaleDateString()}</li>
        <li><strong>Reason:</strong> ${reason}</li>
      </ul>
      <p>Please review and approve or reject the request in the admin dashboard.</p>
    </div>
  `;

  return sendEmail({
    to: recipientEmail,
    subject: `Leave Request from ${studentName}`,
    html,
  });
}

/**
 * Send leave approval notification to student
 * @param studentEmail - Student email
 * @param approved - Whether leave was approved
 * @param reason - Leave reason
 * @param startDate - Leave start date
 * @param endDate - Leave end date
 */
export async function sendLeaveApprovalNotification(
  studentEmail: string,
  approved: boolean,
  reason: string,
  startDate: Date,
  endDate: Date
): Promise<{ messageId: string }> {
  const status = approved ? 'Approved' : 'Rejected';
  const statusColor = approved ? '#28a745' : '#dc3545';

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px;">
      <h2>Leave Request ${status}</h2>
      <div style="padding: 20px; background-color: ${statusColor}; color: white; border-radius: 5px;">
        <p style="margin: 0; font-size: 18px;">Your leave request has been <strong>${status.toLowerCase()}</strong>.</p>
      </div>
      <div style="margin-top: 20px;">
        <p><strong>Dates:</strong> ${startDate.toLocaleDateString()} - ${endDate.toLocaleDateString()}</p>
        <p><strong>Reason:</strong> ${reason}</p>
      </div>
      ${
        approved
          ? '<p>Your attendance will be marked as "On Leave" for the specified dates.</p>'
          : '<p>Please contact your teacher or administrator for more information.</p>'
      }
    </div>
  `;

  return sendEmail({
    to: studentEmail,
    subject: `Leave Request ${status}`,
    html,
  });
}

/**
 * Send attendance reminder to student
 * @param studentEmail - Student email
 * @param percentage - Attendance percentage
 * @param threshold - Warning threshold
 */
export async function sendAttendanceReminder(
  studentEmail: string,
  percentage: number,
  threshold: number = 75
): Promise<{ messageId: string }> {
  const isLow = percentage < threshold;

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px;">
      <h2>Attendance Alert</h2>
      ${
        isLow
          ? `
        <div style="padding: 20px; background-color: #ffc107; color: #000; border-radius: 5px;">
          <p style="margin: 0; font-size: 18px;">Your attendance is <strong>below the ${threshold}% threshold</strong>.</p>
        </div>
        <p style="margin-top: 20px;">Your current attendance percentage is <strong>${percentage.toFixed(2)}%</strong>.</p>
        <p>Please make an effort to improve your attendance to meet the required threshold.</p>
      `
          : `
        <p>Your attendance is good at <strong>${percentage.toFixed(2)}%</strong>.</p>
        <p>Keep up the excellent work!</p>
      `
      }
    </div>
  `;

  return sendEmail({
    to: studentEmail,
    subject: `Attendance Update - ${percentage.toFixed(2)}%`,
    html,
  });
}

/**
 * Send welcome email to new user
 * @param email - User email
 * @param name - User name
 * @param role - User role
 * @param password - Temporary password
 */
export async function sendWelcomeEmail(
  email: string,
  name: string,
  role: string,
  password: string
): Promise<{ messageId: string }> {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px;">
      <h2>Welcome to SAMS</h2>
      <p>Hello ${name},</p>
      <p>Your account has been created successfully.</p>
      <div style="padding: 20px; background-color: #f5f5f5; border-radius: 5px; margin: 20px 0;">
        <p><strong>Login Credentials:</strong></p>
        <p>Email: ${email}</p>
        <p>Temporary Password: ${password}</p>
      </div>
      <p>Please log in and change your password immediately.</p>
      <p>Your role: <strong>${role}</strong></p>
    </div>
  `;

  return sendEmail({
    to: email,
    subject: 'Welcome to SAMS',
    html,
  });
}
