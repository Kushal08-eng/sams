import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const AttendanceReportSchema = z.object({
  dateFrom: z.string(),
  dateTo: z.string(),
  classId: z.string().optional(),
  studentId: z.string().optional(),
});

function calculateAttendanceStats(records: any[]) {
  const total = records.length;
  const present = records.filter((r) => r.status === 'PRESENT').length;
  const absent = records.filter((r) => r.status === 'ABSENT').length;
  const late = records.filter((r) => r.status === 'LATE').length;
  const onLeave = records.filter((r) => r.status === 'ON_LEAVE').length;

  const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : '0.00';

  return {
    total,
    present,
    absent,
    late,
    onLeave,
    percentage,
  };
}

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const classId = searchParams.get('classId');
    const studentId = searchParams.get('studentId');

    const query = AttendanceReportSchema.parse({
      dateFrom,
      dateTo,
      classId,
      studentId,
    });

    // Permission checks
    if (query.studentId && payload.role === 'STUDENT' && payload.userId !== query.studentId) {
      return NextResponse.json(
        { error: 'Students can only view their own attendance report' },
        { status: 403 }
      );
    }

    let whereClause: any = {
      date: {
        gte: new Date(query.dateFrom),
        lte: new Date(query.dateTo),
      },
    };

    if (query.studentId) {
      whereClause.userId = query.studentId;
    }

    const attendance = await db.attendance.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            email: true,
          },
        },
      },
      orderBy: { date: 'asc' },
    });

    const stats = calculateAttendanceStats(attendance);

    // Group by student for detailed report
    const byStudent: Record<string, any> = {};
    attendance.forEach((record) => {
      const studentKey = record.userId;
      if (!byStudent[studentKey]) {
        byStudent[studentKey] = {
          student: record.user,
          records: [],
        };
      }
      byStudent[studentKey].records.push(record);
    });

    // Calculate per-student stats
    const details = Object.entries(byStudent).map(([_, data]) => ({
      ...data,
      stats: calculateAttendanceStats(data.records),
    }));

    return NextResponse.json(
      {
        success: true,
        data: {
          summary: stats,
          details,
          dateRange: {
            from: query.dateFrom,
            to: query.dateTo,
          },
        },
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Error generating attendance report:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
