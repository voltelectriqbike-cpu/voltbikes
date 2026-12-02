import { NextRequest, NextResponse } from 'next/server';
import { sendTestRideEmail } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { riderName, riderEmail, riderPhone, bikeName, locationType, locationDetails, date, timeSlot } = body;

    if (!riderName || !riderEmail || !bikeName) {
      return NextResponse.json(
        { error: 'Missing required test ride details' },
        { status: 400 }
      );
    }

    try {
      await sendTestRideEmail({
        riderName,
        riderEmail,
        riderPhone,
        bikeName,
        locationType: locationType || 'Showroom',
        locationDetails: locationDetails || 'Volt Showroom Lab',
        date: date || new Date().toISOString().split('T')[0],
        timeSlot: timeSlot || '11:00 AM',
      });
    } catch (mailErr) {
      console.error('SMTP Test Ride Email delivery warning:', mailErr);
    }

    return NextResponse.json({
      success: true,
      message: 'Test ride booking confirmed.'
    });
  } catch (error) {
    console.error('Test ride API error:', error);
    return NextResponse.json(
      { error: 'Failed to process test ride booking' },
      { status: 500 }
    );
  }
}
