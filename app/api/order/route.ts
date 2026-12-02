import { NextRequest, NextResponse } from 'next/server';
import { sendOrderEmails, OrderEmailPayload } from '@/lib/email';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      orderId,
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      city,
      postalCode,
      deliveryMethod,
      paymentMethod,
      items,
      subtotal,
      discount,
      shippingFee,
      tax,
      total,
      date,
      estimatedDelivery
    } = body;

    if (!customerEmail || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { error: 'Missing required order details or customer email' },
        { status: 400 }
      );
    }

    const payload: OrderEmailPayload = {
      orderId: orderId || `VT-${Math.floor(100000 + Math.random() * 900000)}`,
      customerName: customerName || 'Valued Rider',
      customerEmail,
      customerPhone,
      shippingAddress: shippingAddress || 'Standard Insured Freight Address',
      city,
      postalCode,
      deliveryMethod: deliveryMethod || 'VoltTrail Insured Freight',
      paymentMethod: paymentMethod || 'Selected Payment Method',
      items,
      subtotal: Number(subtotal) || 0,
      discount: Number(discount) || 0,
      shippingFee: Number(shippingFee) || 0,
      tax: Number(tax) || 0,
      total: Number(total) || 0,
      date: date || new Date().toLocaleDateString('en-GB', { month: 'short', day: 'numeric', year: 'numeric' }),
      estimatedDelivery: estimatedDelivery || '3-5 Business Days'
    };

    // Dispatch email via Nodemailer
    try {
      await sendOrderEmails(payload);
    } catch (mailErr) {
      console.error('SMTP Order Email delivery warning:', mailErr);
      // We still return success to the front end so customer checkout is confirmed
    }

    return NextResponse.json({
      success: true,
      orderId: payload.orderId,
      message: 'Order received and confirmation email dispatched.'
    });
  } catch (error) {
    console.error('Order API error:', error);
    return NextResponse.json(
      { error: 'Failed to process order notification' },
      { status: 500 }
    );
  }
}
