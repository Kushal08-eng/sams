import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const GetAttendanceSchema = z.object({
  studentId: z.string().optional(),
  classId: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
});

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
    const studentId = searchParams.get('studentId');
    const classId = searchParams.get('classId');
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');

    const query = GetAttendanceSchema.parse({
      studentId,
      classId,
      dateFrom,
      dateTo,
    });

    // Permission checks
    if (query.studentId && payload.role === 'STUDENT' && payload.userId !== query.studentId) {
      return NextResponse.json(
        { error: 'Students can only view their own attendance' },
        { status: 403 }
      );
    }

    let whereClause: any = {};

    if (query.studentId) {
      whereClause.userId = query.studentId;
    }

    if (query.dateFrom || query.dateTo) {
      whereClause.date = {};
      if (query.dateFrom) {
        whereClause.date.gte = new Date(query.dateFrom);
      }
      if (query.dateTo) {
        whereClause.date.lte = new Date(query.dateTo);
      }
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
      orderBy: { date: 'desc' },
    });

    return NextResponse.json(
      {
        success: true,
        data: attendance,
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

    console.error('Error fetching attendance:', error);
    return NextResponse.json(
      { error: 'Failed to fetch attendance' },
      { status: 500 }
    );
  }
}
