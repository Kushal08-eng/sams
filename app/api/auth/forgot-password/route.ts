import { NextRequest, NextResponse } from 'next/server';
import { forgotPasswordSchema } from '@/lib/validations';
import { generateResetToken } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = await request.json();

    // Validate input
    const validation = forgotPasswordSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid email address',
        },
        { status: 400 }
      );
    }

    const { email } = validation.data;

    // Find user by email
    const user = await prisma.user.findUnique({
      where: { email },
    });

    // Always return success message to prevent email enumeration
    if (!user) {
      return NextResponse.json(
        {
          success: true,
          data: {
            message: 'If an account exists with this email, a password reset link will be sent',
          },
        },
        { status: 200 }
      );
    }

    // Generate reset token
    const resetToken = generateResetToken(user.id, user.email);

    // TODO: In production, send reset token via email
    // For now, log to console (stub implementation)
    console.log(`Password reset token for ${email}: ${resetToken}`);

    return NextResponse.json(
      {
        success: true,
        data: {
          message: 'If an account exists with this email, a password reset link will be sent',
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Forgot password error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'An error occurred processing your request',
      },
      { status: 500 }
    );
  }
}
