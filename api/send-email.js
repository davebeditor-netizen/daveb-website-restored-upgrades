import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');
  const { name, email, phone, date, venue, message } = req.body || {};
  if (!name || !email || !message) return res.status(400).send('Missing fields');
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
    res.status(200).json({ ok: true, id: info.messageId });
  } catch (err) {
    console.error('Email send error', err);
    res.status(500).send('Email failed');
  }
}
