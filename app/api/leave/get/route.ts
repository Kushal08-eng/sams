import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';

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
    const status = searchParams.get('status');

    // Permission checks
    if (studentId && payload.role === 'STUDENT' && payload.userId !== studentId) {
      return NextResponse.json(
        { error: 'Students can only view their own leave requests' },
        { status: 403 }
      );
    }

    let whereClause: any = {};

    if (studentId) {
      whereClause.userId = studentId;
    } else if (payload.role === 'STUDENT') {
      whereClause.userId = payload.userId;
    }

    if (status) {
      whereClause.status = status;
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
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(
      {
        success: true,
        data: leaveRequests,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching leave requests:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leave requests' },
      { status: 500 }
    );
  }
}
