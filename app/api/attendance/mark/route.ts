import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const AttendanceRecordSchema = z.object({
  studentId: z.string().min(1),
  status: z.enum(['PRESENT', 'ABSENT', 'LATE', 'ON_LEAVE']),
});

const MarkAttendanceSchema = z.object({
  classId: z.string().min(1),
  date: z.string().optional(),
  attendanceRecords: z.array(AttendanceRecordSchema),
});

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'TEACHER') {
      return NextResponse.json(
        { error: 'Only teachers can mark attendance' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { classId, date, attendanceRecords } = MarkAttendanceSchema.parse(body);

    // Validate class exists
    const classRecord = await db.class.findUnique({
      where: { id: classId },
    });

    if (!classRecord) {
      return NextResponse.json({ error: 'Class not found' }, { status: 404 });
    }

    // Validate all students exist
    const studentIds = attendanceRecords.map((r) => r.studentId);
    const students = await db.user.findMany({
      where: {
        id: { in: studentIds },
        role: 'STUDENT',
      },
    });

    if (students.length !== studentIds.length) {
      return NextResponse.json(
        { error: 'One or more students not found' },
        { status: 400 }
      );
    }

    // Create attendance records
    const attendanceDate = new Date(date || new Date().toISOString());
    attendanceDate.setHours(0, 0, 0, 0);

    const createdRecords = await Promise.all(
      attendanceRecords.map((record) =>
        db.attendance.upsert({
          where: {
            userId_date: {
              userId: record.studentId,
              date: attendanceDate,
            },
          },
          update: {
            status: record.status,
          },
          create: {
            userId: record.studentId,
            date: attendanceDate,
            status: record.status,
          },
        })
      )
    );

    return NextResponse.json(
      {
        success: true,
        data: {
          recordCount: createdRecords.length,
          timestamp: new Date().toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Error marking attendance:', error);
    return NextResponse.json(
      { error: 'Failed to mark attendance' },
      { status: 500 }
    );
  }
}
