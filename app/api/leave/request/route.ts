import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const LeaveRequestSchema = z.object({
  startDate: z.string(),
  endDate: z.string(),
  reason: z.string().min(10, 'Reason must be at least 10 characters'),
  attachments: z.array(z.string()).optional(),
});

export async function POST(request: NextRequest) {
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

    const body = await request.json();
    const { startDate, endDate, reason } = LeaveRequestSchema.parse(body);

    // Validate dates
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (end < start) {
      return NextResponse.json(
        { error: 'End date must be after start date' },
        { status: 400 }
      );
    }

    if (start < new Date()) {
      return NextResponse.json(
        { error: 'Cannot request leave for past dates' },
        { status: 400 }
      );
    }

    // Create leave request
    const leaveRequest = await db.leaveRequest.create({
      data: {
        userId: payload.userId,
        startDate: start,
        endDate: end,
        reason,
        status: 'PENDING',
      },
    });

    return NextResponse.json(
      {
        success: true,
        data: {
          requestId: leaveRequest.id,
          status: leaveRequest.status,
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

    console.error('Error creating leave request:', error);
    return NextResponse.json(
      { error: 'Failed to create leave request' },
      { status: 500 }
    );
  }
}
