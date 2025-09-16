import nodemailer from 'nodemailer';

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method not allowed' };
  }
  const { name, email, phone, date, venue, message } = JSON.parse(event.body || '{}');
  if (!name || !email || !message) return { statusCode: 400, body: 'Missing fields' };
  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Boolean(process.env.SMTP_SECURE || false),
      auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    });
    const from = process.env.FROM_EMAIL || process.env.SMTP_USER;
    const to = process.env.TO_EMAIL || process.env.FROM_EMAIL || process.env.SMTP_USER;
    const info = await transporter.sendMail({
      from,
      to,
      subject: `New DJ Inquiry from ${name}`,
      replyTo: email,
      text: `Name: ${name}
Email: ${email}
Phone: ${phone}
Date: ${date}
Venue: ${venue}

Message:
${message}`
    });
    return { statusCode: 200, body: JSON.stringify({ ok: true, id: info.messageId }) };
  } catch (err) {
    console.error('Email send error', err);
    return { statusCode: 500, body: 'Email failed' };
  }
}
