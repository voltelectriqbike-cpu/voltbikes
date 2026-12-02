import nodemailer from 'nodemailer';

// Environment variables with fallback
const SMTP_HOST = process.env.SMTP_HOST || 'smtp.zoho.com';
const SMTP_PORT = parseInt(process.env.SMTP_PORT || '465', 10);
const SMTP_SECURE = process.env.SMTP_SECURE === 'true' || SMTP_PORT === 465;
const SMTP_USER = process.env.SMTP_USER || 'sales@electricvoltbikes.com';
const SMTP_PASS = process.env.SMTP_PASS || '';
const EMAIL_FROM = process.env.EMAIL_FROM || '"Electric Volt Bikes" <sales@electricvoltbikes.com>';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'sales@electricvoltbikes.com';

/**
 * Creates and returns the configured Nodemailer transporter.
 */
export function getMailTransporter() {
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
    tls: {
      rejectUnauthorized: false, // Prevents self-signed or proxy TLS issues
    },
  });
}

export interface OrderItemEmail {
  name: string;
  categoryLabel?: string;
  price: number;
  quantity: number;
  selectedColor?: { name: string; hex?: string } | string;
  frameSize?: string;
  selectedAccessories?: { name: string; price: number }[];
}

export interface OrderEmailPayload {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  shippingAddress: string;
  city?: string;
  postalCode?: string;
  deliveryMethod?: string;
  paymentMethod: string;
  items: OrderItemEmail[];
  subtotal: number;
  discount?: number;
  shippingFee?: number;
  tax?: number;
  total: number;
  date?: string;
  estimatedDelivery?: string;
}

/**
 * Send order notification email to Admin and Order Confirmation to Customer
 */
export async function sendOrderEmails(order: OrderEmailPayload) {
  const transporter = getMailTransporter();

  const itemsTemplate = order.items
    .map((item) => {
      const colorName = typeof item.selectedColor === 'string' ? item.selectedColor : item.selectedColor?.name || 'Factory Standard';
      const accessoriesList = item.selectedAccessories && item.selectedAccessories.length > 0
        ? `<div style="font-size: 12px; color: #64748b; margin-top: 4px;"><strong>Included Options:</strong> ${item.selectedAccessories.map((a) => `${a.name} (+£${a.price})`).join(', ')}</html >`
        : '';
      const sizeInfo = item.frameSize ? `<span style="font-size: 12px; color: #64748b; margin-left: 8px;">(${item.frameSize})</span>` : '';

      return `
        <tr style="border-bottom: 1px solid #e2e8f0;">
          <td style="padding: 12px 8px; vertical-align: top;">
            <strong style="color: #0f172a; font-size: 14px;">${item.name}</strong> ${sizeInfo}
            <div style="font-size: 12px; color: #64748b; margin-top: 2px;">Finish: <strong>${colorName}</strong></html >
            ${accessoriesList}
          </td>
          <td style="padding: 12px 8px; text-align: center; vertical-align: top; font-size: 14px; font-weight: 600; color: #0f172a;">
            ${item.quantity}
          </td>
          <td style="padding: 12px 8px; text-align: right; vertical-align: top; font-size: 14px; font-weight: 700; color: #0f172a; font-family: monospace;">
            £${(item.price * item.quantity).toLocaleString()}
          </td>
        </tr>
      `;
    })
    .join('');

  // 1. Admin Notification Email
  const adminSubject = `⚡ New Order Placed: #${order.orderId} - £${order.total.toLocaleString()} (${order.customerName})`;
  const adminTemplate = `
    <!DOCTYPE html>
    <html >
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; }
          .container { max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
          .header { background: #090d16; padding: 28px; text-align: center; color: #ffffff; }
          .header h1 { margin: 0; font-size: 24px; font-weight: 900; letter-spacing: -0.5px; }
          .header p { margin: 6px 0 0 0; color: #a3e635; font-size: 13px; font-family: monospace; font-weight: bold; }
          .content { padding: 28px; color: #334155; }
          .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 20px; }
          .summary-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          .total-row { background: #f1f5f9; font-weight: bold; font-size: 16px; }
          .footer { background: #f1f5f9; padding: 20px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0; }
          .badge { display: inline-block; padding: 4px 10px; background: #d9f99d; color: #365314; font-size: 11px; font-weight: 800; border-radius: 6px; text-transform: uppercase; font-family: monospace; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>⚡ NEW ORDER RECEIVED</h1>
            <p>ORDER REFERENCE: #${order.orderId}</p>
          </html >
          <div class="content">
            <div style="margin-bottom: 20px;">
              <span class="badge">Status: Payment Pending / Selected</span>
              <h2 style="font-size: 18px; color: #0f172a; margin: 12px 0 6px 0;">Customer Information</h2>
              <div class="card" style="margin-bottom: 0;">
                <p style="margin: 4px 0;"><strong>Name:</strong> ${order.customerName}</p>
                <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${order.customerEmail}" style="color: #0284c7;">${order.customerEmail}</a></p>
                ${order.customerPhone ? `<p style="margin: 4px 0;"><strong>Phone:</strong> ${order.customerPhone}</p>` : ''}
                <p style="margin: 4px 0;"><strong>Shipping Destination:</strong> ${order.shippingAddress}</p>
                <p style="margin: 4px 0;"><strong>Delivery Method:</strong> ${order.deliveryMethod || 'Insured Freight'}</p>
                <p style="margin: 4px 0;"><strong>Selected Payment Method:</strong> <strong style="color: #0f172a;">${order.paymentMethod}</strong></p>
              </html >
            </html >

            <h2 style="font-size: 18px; color: #0f172a; margin: 24px 0 8px 0;">Order Items</h2>
            <table class="summary-table">
              <thead>
                <tr style="border-bottom: 2px solid #cbd5e1; text-align: left; font-size: 12px; color: #64748b; text-transform: uppercase;">
                  <th style="padding: 8px;">Item</th>
                  <th style="padding: 8px; text-align: center;">Qty</th>
                  <th style="padding: 8px; text-align: right;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsTemplate}
              </tbody>
            </table>

            <div style="margin-top: 20px; border-top: 1px solid #e2e8f0; padding-top: 14px;">
              <table style="width: 100%; font-size: 14px;">
                <tr>
                  <td style="padding: 4px 0; color: #64748b;">Subtotal:</td>
                  <td style="padding: 4px 0; text-align: right; font-family: monospace; font-weight: 600;">£${order.subtotal.toLocaleString()}</td>
                </tr>
                ${order.discount && order.discount > 0 ? `
                <tr>
                  <td style="padding: 4px 0; color: #16a34a;">Discount Savings:</td>
                  <td style="padding: 4px 0; text-align: right; font-family: monospace; color: #16a34a; font-weight: 600;">-£${order.discount.toLocaleString()}</td>
                </tr>` : ''}
                <tr>
                  <td style="padding: 4px 0; color: #64748b;">Delivery Fee:</td>
                  <td style="padding: 4px 0; text-align: right; font-family: monospace; font-weight: 600;">${order.shippingFee === 0 ? 'FREE' : `£${order.shippingFee}`}</td>
                </tr>
                <tr style="border-top: 2px solid #0f172a; font-size: 18px; font-weight: 900; color: #0f172a;">
                  <td style="padding: 12px 0;">Grand Total:</td>
                  <td style="padding: 12px 0; text-align: right; font-family: monospace; color: #0f172a;">£${order.total.toLocaleString()}</td>
                </tr>
              </table>
            </html >

            <div class="card" style="margin-top: 24px; background: #ecfdf5; border-color: #a7f3d0;">
              <p style="margin: 0; font-size: 13px; color: #065f46;">
                <strong>Next Step:</strong> Contact the customer to provide instructions for their selected payment method (<strong>${order.paymentMethod}</strong>) and schedule insured crate dispatch.
              </p>
            </html >
          </html >
          <div class="footer">
            <p style="margin: 0;">Electric Volt Bikes Dispatch & Sales Engine • ${EMAIL_FROM}</p>
          </html >
        </html >
      </body>
    </html >
  `;

  // 2. Customer Confirmation Email
  const customerSubject = `⚡ Order Confirmation #${order.orderId} - Electric Volt Bikes`;
  const customerTemplate = `
    <!DOCTYPE html>
    <html >
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; }
          .container { max-width: 640px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
          .header { background: #090d16; padding: 32px 28px; text-align: center; color: #ffffff; }
          .header h1 { margin: 0; font-size: 26px; font-weight: 900; }
          .header p { margin: 8px 0 0 0; color: #a3e635; font-size: 14px; font-weight: bold; font-family: monospace; }
          .content { padding: 28px; color: #334155; }
          .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-bottom: 20px; }
          .summary-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          .footer { background: #090d16; padding: 24px; text-align: center; font-size: 12px; color: #94a3b8; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>ELECTRIC VOLT BIKES</h1>
            <p>THANK YOU FOR YOUR ORDER #${order.orderId}</p>
          </html >
          <div class="content">
            <p style="font-size: 16px; color: #0f172a; margin-top: 0;">
              Hi <strong>${order.customerName}</strong>,
            </p>
            <p style="font-size: 14px; line-height: 1.6; color: #475569;">
              We have received your order! Your electric dirt bike and accessories are being reserved at our warehouse. Our dispatch concierge will reach out with instructions to complete authorization via <strong>${order.paymentMethod}</strong> and arrange delivery.
            </p>

            <div class="card">
              <h3 style="margin: 0 0 10px 0; font-size: 14px; color: #0f172a; text-transform: uppercase; font-family: monospace;">Delivery Information</h3>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Destination:</strong> ${order.shippingAddress}</p>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Method:</strong> ${order.deliveryMethod || 'VoltTrail Insured Freight'}</p>
              <p style="margin: 4px 0; font-size: 13px;"><strong>Estimated Arrival:</strong> <span style="color: #16a34a; font-weight: bold;">${order.estimatedDelivery || '3-5 Business Days'}</span></p>
            </html >

            <h3 style="font-size: 15px; color: #0f172a; margin: 20px 0 10px 0;">Order Summary</h3>
            <table class="summary-table">
              <thead>
                <tr style="border-bottom: 2px solid #cbd5e1; text-align: left; font-size: 12px; color: #64748b; text-transform: uppercase;">
                  <th style="padding: 8px;">Item</th>
                  <th style="padding: 8px; text-align: center;">Qty</th>
                  <th style="padding: 8px; text-align: right;">Price</th>
                </tr>
              </thead>
              <tbody>
                ${itemsTemplate}
              </tbody>
            </table>

            <div style="margin-top: 16px; border-top: 1px solid #e2e8f0; padding-top: 12px;">
              <table style="width: 100%; font-size: 14px;">
                <tr>
                  <td style="padding: 4px 0; color: #64748b;">Subtotal:</td>
                  <td style="padding: 4px 0; text-align: right; font-family: monospace; font-weight: 600;">£${order.subtotal.toLocaleString()}</td>
                </tr>
                <tr style="border-top: 2px solid #0f172a; font-size: 18px; font-weight: 900; color: #0f172a;">
                  <td style="padding: 12px 0;">Total:</td>
                  <td style="padding: 12px 0; text-align: right; font-family: monospace; color: #0f172a;">£${order.total.toLocaleString()}</td>
                </tr>
              </table>
            </html >

            <p style="font-size: 13px; color: #64748b; margin-top: 24px;">
              If you have any questions regarding your build or wish to make adjustments, simply reply directly to this email or reach us at <a href="mailto:sales@electricvoltbikes.com" style="color: #0284c7;">sales@electricvoltbikes.com</a>.
            </p>
          </html >
          <div class="footer">
            <p style="margin: 0 0 6px 0; font-weight: bold; color: #ffffff;">Electric Volt Bikes Ltd.</p>
            <p style="margin: 0;">2-Year Comprehensive Warranty • Nationwide Insured Delivery</p>
          </html >
        </html >
      </body>
    </html >
  `;

  // Send admin notification
  const adminPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: ADMIN_EMAIL,
    replyTo: order.customerEmail,
    subject: adminSubject,
    html: adminTemplate,
  });

  // Send customer receipt
  const customerPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: order.customerEmail,
    replyTo: ADMIN_EMAIL,
    subject: customerSubject,
    html: customerTemplate,
  });

  return Promise.allSettled([adminPromise, customerPromise]);
}

/**
 * Send Contact Inquiry email to Admin and auto-reply to Customer
 */
export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}) {
  const transporter = getMailTransporter();

  const adminSubject = `📩 Volt Rider Contact: [${data.subject.toUpperCase()}] from ${data.name}`;
  const adminTemplate = `
    <!DOCTYPE html>
    <html >
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
          .header { background: #090d16; padding: 24px; color: #ffffff; }
          .header h1 { margin: 0; font-size: 20px; font-weight: 800; }
          .content { padding: 24px; color: #334155; }
          .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin: 16px 0; }
          .footer { background: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📩 NEW CONTACT FORM INQUIRY</h1>
          </html >
          <div class="content">
            <p><strong>Name:</strong> ${data.name}</p>
            <p><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
            ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
            <p><strong>Inquiry Topic:</strong> ${data.subject}</p>
            <div class="card">
              <strong style="display: block; margin-bottom: 8px; color: #0f172a;">Message:</strong>
              <div style="white-space: pre-wrap; font-size: 14px; line-height: 1.6;">${data.message}</html >
            </html >
          </html >
          <div class="footer">
            <p style="margin: 0;">Electric Volt Bikes Contact Engine • ${EMAIL_FROM}</p>
          </html >
        </html >
      </body>
    </html >
  `;

  const customerSubject = `We have received your message - Electric Volt Bikes Support`;
  const customerTemplate = `
    <!DOCTYPE html>
    <html >
      <head>
        <meta charset="utf-8">
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; }
          .container { max-width: 600px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; }
          .header { background: #090d16; padding: 28px; text-align: center; color: #ffffff; }
          .content { padding: 24px; color: #334155; font-size: 14px; line-height: 1.6; }
          .footer { background: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 22px;">ELECTRIC VOLT BIKES</h1>
            <p style="margin: 6px 0 0 0; color: #a3e635; font-size: 13px; font-family: monospace;">RIDER SUPPORT & INQUIRIES</p>
          </html >
          <div class="content">
            <p>Hi <strong>${data.name}</strong>,</p>
            <p>Thank you for reaching out to Electric Volt Bikes. We have received your inquiry regarding <strong>${data.subject}</strong>.</p>
            <p>One of our technical mobility specialists will review your message and reply within 2 business hours.</p>
            <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 14px; margin: 18px 0; font-size: 13px; color: #475569;">
              <strong>Your Inquiry:</strong><br>
              ${data.message}
            </html >
            <p>If your matter is urgent, feel free to contact our direct sales hotline at <strong>+44 7473 929335</strong>.</p>
          </html >
          <div class="footer">
            <p style="margin: 0;">Electric Volt Bikes • sales@electricvoltbikes.com</p>
          </html >
        </html >
      </body>
    </html >
  `;

  const adminPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: ADMIN_EMAIL,
    replyTo: data.email,
    subject: adminSubject,
    html: adminTemplate,
  });

  const customerPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: data.email,
    replyTo: ADMIN_EMAIL,
    subject: customerSubject,
    html: customerTemplate,
  });

  return Promise.allSettled([adminPromise, customerPromise]);
}

/**
 * Send Subscription Newsletter Notification to Admin and Welcome voucher to subscriber
 */
export async function sendSubscriptionEmail(email: string) {
  const transporter = getMailTransporter();

  const adminSubject = `📬 New Newsletter Subscriber: ${email}`;
  const adminTemplate = `
    <div style="font-family: sans-serif; padding: 20px; background: #f8fafc;">
      <div style="max-width: 500px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
        <h2 style="color: #0f172a; margin-top: 0;">📬 New VIP Club Subscriber</h2>
        <p style="font-size: 14px; color: #475569;">A new rider has subscribed to the Electric Volt Bikes newsletter:</p>
        <div style="background: #ecfdf5; border: 1px solid #a7f3d0; padding: 12px; border-radius: 8px; font-family: monospace; font-size: 15px; color: #065f46; font-weight: bold;">
          ${email}
        </html >
        <p style="font-size: 12px; color: #94a3b8; margin-top: 16px;">Source: Homepage Footer Subscription Form</p>
      </html >
    </html >
  `;

  const customerSubject = `⚡ Welcome to Electric Volt Bikes: Here is your £100 Discount Voucher`;
  const customerTemplate = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, sans-serif; padding: 24px; background: #f8fafc; color: #334155;">
      <div style="max-width: 560px; margin: 0 auto; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden;">
        <div style="background: #090d16; padding: 28px; text-align: center; color: #fff;">
          <h1 style="margin: 0; font-size: 22px; font-weight: 900;">WELCOME TO THE VOLT SQUAD</h1>
          <p style="margin: 6px 0 0 0; color: #a3e635; font-size: 13px; font-family: monospace;">VIP RIDER PRIVILEGES ACTIVATED</p>
        </html >
        <div style="padding: 28px; font-size: 14px; line-height: 1.6;">
          <p>Welcome to the forefront of high-velocity off-road electric performance.</p>
          <p>As a subscriber, here is your exclusive welcome voucher code for <strong>£100 off</strong> any electric dirt bike:</p>
          <div style="text-align: center; margin: 24px 0;">
            <div style="display: inline-block; padding: 14px 28px; background: #090d16; color: #a3e635; font-size: 20px; font-weight: 900; font-family: monospace; letter-spacing: 2px; border-radius: 12px; border: 2px dashed #a3e635;">
              WELCOME100
            </html >
          </html >
          <p style="color: #64748b; font-size: 13px;">Apply code <strong>WELCOME100</strong> during checkout or in the customizer to deduct your discount instantly.</p>
        </html >
        <div style="background: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b;">
          Electric Volt Bikes • sales@electricvoltbikes.com
        </html >
      </html >
    </html >
  `;

  const adminPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: ADMIN_EMAIL,
    replyTo: email,
    subject: adminSubject,
    html: adminTemplate,
  });

  const customerPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: email,
    replyTo: ADMIN_EMAIL,
    subject: customerSubject,
    html: customerTemplate,
  });

  return Promise.allSettled([adminPromise, customerPromise]);
}

/**
 * Send Test Ride Booking Notification to Admin & Rider
 */
export async function sendTestRideEmail(data: {
  riderName: string;
  riderEmail: string;
  riderPhone?: string;
  bikeName: string;
  locationType: string;
  locationDetails: string;
  date: string;
  timeSlot: string;
}) {
  const transporter = getMailTransporter();

  const adminSubject = `🏍️ New Test Ride Booking: ${data.bikeName} for ${data.riderName}`;
  const adminTemplate = `
    <div style="font-family: sans-serif; padding: 20px; background: #f8fafc;">
      <div style="max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
        <h2 style="color: #0f172a; margin-top: 0;">🏍️ New Test Ride Booking</h2>
        <p><strong>Rider:</strong> ${data.riderName}</p>
        <p><strong>Email:</strong> <a href="mailto:${data.riderEmail}">${data.riderEmail}</a></p>
        ${data.riderPhone ? `<p><strong>Phone:</strong> ${data.riderPhone}</p>` : ''}
        <p><strong>Model:</strong> <strong>${data.bikeName}</strong></p>
        <p><strong>Date & Time:</strong> ${data.date} at ${data.timeSlot}</p>
        <p><strong>Location:</strong> ${data.locationDetails} (${data.locationType})</p>
      </html >
    </html >
  `;

  const customerSubject = `⚡ Test Ride Confirmed: ${data.bikeName} - Electric Volt Bikes`;
  const customerTemplate = `
    <div style="font-family: sans-serif; padding: 20px; background: #f8fafc;">
      <div style="max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px;">
        <h2 style="color: #0f172a; margin-top: 0;">Your Test Ride is Confirmed!</h2>
        <p>Hi <strong>${data.riderName}</strong>, your demonstration test ride has been booked.</p>
        <div style="background: #f1f5f9; padding: 16px; border-radius: 8px; margin: 16px 0; font-size: 13px;">
          <p style="margin: 4px 0;"><strong>Bike:</strong> ${data.bikeName}</p>
          <p style="margin: 4px 0;"><strong>Date & Time:</strong> ${data.date} at ${data.timeSlot}</p>
          <p style="margin: 4px 0;"><strong>Location:</strong> ${data.locationDetails}</p>
        </html >
        <p style="font-size: 12px; color: #64748b;">Please bring a valid photo ID. Helmets and safety gear are provided on-site.</p>
      </html >
    </html >
  `;

  const adminPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: ADMIN_EMAIL,
    replyTo: data.riderEmail,
    subject: adminSubject,
    html: adminTemplate,
  });

  const customerPromise = transporter.sendMail({
    from: EMAIL_FROM,
    to: data.riderEmail,
    replyTo: ADMIN_EMAIL,
    subject: customerSubject,
    html: customerTemplate,
  });

  return Promise.allSettled([adminPromise, customerPromise]);
}
