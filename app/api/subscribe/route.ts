import { NextRequest, NextResponse } from 'next/server';
import { sendSubscriptionEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { email } = body;

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'A valid email address is required' },
        { status: 400 }
      );
    }

    try {
      await sendSubscriptionEmail(email);
    } catch (mailErr) {
      console.error('SMTP Subscription Email delivery warning:', mailErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Subscribed to VIP club successfully.'
    });
  } catch (error) {
    console.error('Subscribe API error:', error);
    return NextResponse.json(
      { error: 'Failed to register subscription' },
      { status: 500 }
    );
  }
}
