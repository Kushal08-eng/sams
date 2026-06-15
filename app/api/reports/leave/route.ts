import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const LeaveReportSchema = z.object({
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  status: z.enum(['PENDING', 'APPROVED', 'REJECTED']).optional(),
});

export async function GET(request: NextRequest) {
  try {
    // Verify authentication
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || (payload.role !== 'ADMIN' && payload.role !== 'TEACHER')) {
      return NextResponse.json(
        { error: 'Only admins and teachers can view leave reports' },
        { status: 403 }
      );
    }

    const searchParams = request.nextUrl.searchParams;
    const dateFrom = searchParams.get('dateFrom');
    const dateTo = searchParams.get('dateTo');
    const status = searchParams.get('status');

    const query = LeaveReportSchema.parse({
      dateFrom,
      dateTo,
      status,
    });

    let whereClause: any = {};

    if (query.status) {
      whereClause.status = query.status;
    }

    if (query.dateFrom || query.dateTo) {
      whereClause.startDate = {};
      if (query.dateFrom) {
        whereClause.startDate.gte = new Date(query.dateFrom);
      }
      if (query.dateTo) {
        whereClause.startDate.lte = new Date(query.dateTo);
      }
    }

    const leaveRequests = await db.leaveRequest.findMany({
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
      orderBy: { startDate: 'asc' },
    });

    // Calculate statistics
    const total = leaveRequests.length;
    const approved = leaveRequests.filter((r) => r.status === 'APPROVED').length;
    const pending = leaveRequests.filter((r) => r.status === 'PENDING').length;
    const rejected = leaveRequests.filter((r) => r.status === 'REJECTED').length;

    // Group by month
    const byMonth: Record<string, any[]> = {};
    leaveRequests.forEach((request) => {
      const monthKey = request.startDate.toISOString().slice(0, 7);
      if (!byMonth[monthKey]) {
        byMonth[monthKey] = [];
      }
      byMonth[monthKey].push(request);
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          summary: {
            total,
            approved,
            pending,
            rejected,
          },
          requests: leaveRequests,
          trends: byMonth,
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

    console.error('Error generating leave report:', error);
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    );
  }
}
