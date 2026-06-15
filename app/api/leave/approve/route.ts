import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { db } from '@/lib/db';
import { z } from 'zod';

const ApproveLeaveSchema = z.object({
  requestId: z.string().min(1),
  approved: z.boolean(),
  comments: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    // Verify authentication
    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || (payload.role !== 'TEACHER' && payload.role !== 'ADMIN')) {
      return NextResponse.json(
        { error: 'Only teachers and admins can approve leave' },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { requestId, approved } = ApproveLeaveSchema.parse(body);

    // Check leave request exists
    const leaveRequest = await db.leaveRequest.findUnique({
      where: { id: requestId },
      include: { user: true },
    });

    if (!leaveRequest) {
      return NextResponse.json(
        { error: 'Leave request not found' },
        { status: 404 }
      );
    }

    // Update leave request status
    const updatedRequest = await db.leaveRequest.update({
      where: { id: requestId },
      data: {
        status: approved ? 'APPROVED' : 'REJECTED',
      },
    });

    // TODO: Send email notification to student
    // await sendLeaveApprovalEmail(leaveRequest.user.email, approved, leaveRequest.reason);

    return NextResponse.json(
      {
        success: true,
        data: {
          requestId: updatedRequest.id,
          status: updatedRequest.status,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid request data', details: error.errors },
        { status: 400 }
      );
    }

    console.error('Error approving leave request:', error);
    return NextResponse.json(
      { error: 'Failed to approve leave request' },
      { status: 500 }
    );
  }
}
