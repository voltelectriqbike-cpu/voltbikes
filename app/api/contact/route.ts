import { NextRequest, NextResponse } from 'next/server';
import { sendContactEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields' },
        { status: 400 }
      );
    }

    try {
      await sendContactEmail({
        name,
        email,
        phone,
        subject: subject || 'General Inquiry',
        message,
      });
    } catch (mailErr) {
      console.error('SMTP Contact Email delivery warning:', mailErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Contact inquiry transmitted successfully.'
    });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { error: 'Failed to transmit contact inquiry' },
      { status: 500 }
    );
  }
}
