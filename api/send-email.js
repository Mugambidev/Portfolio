const nodemailer = require('nodemailer');

const EMAIL_USER = process.env.EMAIL_USER || 'imugambi647@gmail.com';
const LIMITS = { name: 100, email: 254, message: 5000 };

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

// Vercel serves this file at /api/send-email
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  let body;
  try {
    body = req.body || {};
  } catch {
    return res.status(400).json({ success: false, message: 'Invalid request' });
  }

  const name = clean(body.name).replace(/[\r\n]+/g, ' ');
  const email = clean(body.email);
  const message = clean(body.message);

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Name, email, and message are required' });
  }
  if (!/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'Please enter a valid email address' });
  }
  if (name.length > LIMITS.name || email.length > LIMITS.email || message.length > LIMITS.message) {
    return res.status(400).json({ success: false, message: 'Your message is too long' });
  }

  if (!process.env.GMAIL_APP_PASSWORD) {
    console.error('GMAIL_APP_PASSWORD is not set');
    return res.status(503).json({ success: false, message: 'The contact form is unavailable right now' });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: EMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD }
    });
    await transporter.sendMail({
      from: EMAIL_USER,
      to: EMAIL_USER,
      replyTo: email,
      subject: `Portfolio message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`
    });
    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Failed to send email:', error);
    return res.status(500).json({ success: false, message: 'Your message could not be sent' });
  }
};
