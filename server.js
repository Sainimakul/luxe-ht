/* ==========================================================================
   LUXE — Express + Nodemailer Backend Server
   Serves the static site and sends booking/contact/subscribe emails directly.
   Created for Aaina Saini (aainasaini@gmail.com)
   ========================================================================== */
require('dotenv').config();
const path = require('path');
const express = require('express');
const nodemailer = require('nodemailer');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const TO_EMAIL = process.env.BOOKING_TO_EMAIL || 'aainasaini@gmail.com';

app.use(express.json({ limit: '250kb' }));
app.use(express.static(path.join(__dirname)));

app.get('/', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isSmtpConfigured() {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.SMTP_PASS !== 'your_16_char_app_password'
  );
}

function createTransporter() {
  const port = Number(process.env.SMTP_PORT) || 465;
  const secure = process.env.SMTP_SECURE ? process.env.SMTP_SECURE === 'true' : port === 465;
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });
}

async function sendMail({ subject, html, text, replyTo }) {
  if (!isSmtpConfigured()) {
    console.log('\n--- [LUXE EMAIL PREVIEW — configure .env to deliver via SMTP] ---');
    console.log('To:', TO_EMAIL);
    console.log('Reply-To:', replyTo || 'N/A');
    console.log('Subject:', subject);
    console.log(text);
    console.log('-----------------------------------------------------------------\n');
    return { delivered: false, preview: true };
  }

  const transporter = createTransporter();
  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"LUXE Reservations" <${process.env.SMTP_USER}>`,
    to: TO_EMAIL,
    replyTo: replyTo || undefined,
    subject,
    text,
    html
  });
  return { delivered: true, preview: false };
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());
}

/* ---------- Health check ---------- */
app.get('/api/health', (_req, res) => {
  res.json({ ok: true, smtpConfigured: isSmtpConfigured(), recipient: TO_EMAIL });
});

/* ---------- Booking Request ---------- */
app.post('/api/book', async (req, res) => {
  try {
    const b = req.body || {};
    if (!b.hotel || !b.checkIn || !b.checkOut || !b.guestName || !validEmail(b.guestEmail)) {
      return res.status(400).json({ error: 'Missing required booking details or invalid email.' });
    }

    const refCode = b.refCode || 'LX-' + Math.random().toString(36).slice(2, 7).toUpperCase();
    const subject = `New Booking Request [${refCode}] — ${b.hotel} (${b.checkIn} to ${b.checkOut})`;

    const text = [
      `New LUXE Booking Request`,
      `Reference: ${refCode}`,
      `Property: ${b.hotel} (${b.location || ''})`,
      `Suite: ${b.roomType || 'Standard'}`,
      `Check-in: ${b.checkIn}`,
      `Check-out: ${b.checkOut} (${b.nights || 1} nights)`,
      `Guests: ${b.adults || 1} Adults, ${b.children || 0} Children, ${b.rooms || 1} Rooms`,
      `Estimated Total: ₹${Number(b.total || 0).toLocaleString('en-IN')}`,
      ``,
      `Guest Name: ${b.guestName}`,
      `Guest Email: ${b.guestEmail}`,
      `Phone: ${b.guestPhone || 'Not provided'}`,
      `Special Requests: ${b.notes || 'None'}`
    ].join('\n');

    const html = `
      <div style="font-family:Georgia,serif;background:#FFFFFF;padding:32px;color:#111111;">
        <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E8E7E3;border-radius:16px;overflow:hidden;">
          <div style="background:#111111;color:#FFFFFF;padding:28px 32px;">
            <p style="margin:0;letter-spacing:0.25em;font-size:11px;text-transform:uppercase;color:#C5AE91;">Direct Reservation Request</p>
            <h1 style="margin:8px 0 0;font-weight:500;font-size:30px;">${escapeHtml(b.hotel)}</h1>
            <p style="margin:6px 0 0;opacity:0.75;font-family:Arial,sans-serif;font-size:13px;">Reference: <strong>${escapeHtml(refCode)}</strong></p>
          </div>
          <div style="padding:28px 32px;font-family:Arial,sans-serif;font-size:14px;line-height:1.6;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Suite Category</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;">${escapeHtml(b.roomType)}</td></tr>
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Check-in</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;">${escapeHtml(b.checkIn)}</td></tr>
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Check-out</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;">${escapeHtml(b.checkOut)} (${escapeHtml(b.nights)} nights)</td></tr>
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Guests &amp; Rooms</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;">${escapeHtml(b.adults)} Adults, ${escapeHtml(b.children)} Children · ${escapeHtml(b.rooms)} Room(s)</td></tr>
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Guest Name</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;">${escapeHtml(b.guestName)}</td></tr>
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Guest Email</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;"><a href="mailto:${escapeHtml(b.guestEmail)}" style="color:#171717;">${escapeHtml(b.guestEmail)}</a></td></tr>
              <tr><td style="padding:8px 0;color:#73726E;border-bottom:1px solid #EAE0D3;">Phone</td><td style="padding:8px 0;text-align:right;font-weight:600;border-bottom:1px solid #EAE0D3;">${escapeHtml(b.guestPhone || 'Not provided')}</td></tr>
              <tr><td style="padding:12px 0;font-weight:700;">Estimated Total (incl. taxes)</td><td style="padding:12px 0;text-align:right;font-size:20px;font-weight:700;color:#171717;">₹${escapeHtml(Number(b.total || 0).toLocaleString('en-IN'))}</td></tr>
            </table>
            ${b.notes ? `<div style="margin-top:18px;padding:14px;background:#F5F5F3;border-radius:10px;"><strong>Special Requests:</strong><br>${escapeHtml(b.notes)}</div>` : ''}
          </div>
        </div>
      </div>
    `;

    const result = await sendMail({ subject, text, html, replyTo: b.guestEmail });

    if (result.preview) {
      return res.json({
        ok: true,
        mode: 'preview',
        refCode,
        message: `Booking logged on server! Add your Gmail App Password to <code>.env</code> so Nodemailer delivers it live to <strong>${TO_EMAIL}</strong>.`
      });
    }

    return res.json({
      ok: true,
      mode: 'sent',
      refCode,
      message: `Your booking request has been emailed directly to <strong>${TO_EMAIL}</strong>. Our concierge will reply shortly.`
    });
  } catch (err) {
    console.error('Booking email error:', err);
    return res.status(500).json({ error: 'Email delivery failed. Check SMTP credentials in .env.' });
  }
});

/* ---------- Contact Message ---------- */
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body || {};
    if (!name || !validEmail(email) || !message) {
      return res.status(400).json({ error: 'Please provide name, valid email, and message.' });
    }

    const mailSubject = `LUXE Contact Inquiry: ${subject || 'General'} — from ${name}`;
    const text = `Name: ${name}\nEmail: ${email}\nSubject: ${subject || 'General'}\n\n${message}`;
    const html = `
      <div style="font-family:Arial,sans-serif;background:#FFFFFF;padding:28px;color:#111111;">
        <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E8E7E3;border-radius:14px;padding:26px;">
          <h2 style="font-family:Georgia,serif;color:#171717;margin:0 0 12px;">New Contact Inquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}<br>
             <strong>Email:</strong> ${escapeHtml(email)}<br>
             <strong>Subject:</strong> ${escapeHtml(subject || 'General')}</p>
          <div style="margin-top:14px;padding:14px;background:#F5F5F3;border-radius:10px;white-space:pre-line;">${escapeHtml(message)}</div>
        </div>
      </div>
    `;

    const result = await sendMail({ subject: mailSubject, text, html, replyTo: email });
    return res.json({
      ok: true,
      mode: result.preview ? 'preview' : 'sent',
      message: result.preview
        ? `Message logged on server. Configure SMTP in <code>.env</code> to deliver to <strong>${TO_EMAIL}</strong>.`
        : `Thank you, ${escapeHtml(name)}! Your message was sent directly to <strong>${TO_EMAIL}</strong>.`
    });
  } catch (err) {
    console.error('Contact email error:', err);
    return res.status(500).json({ error: 'Could not send contact message.' });
  }
});

/* ---------- Newsletter Subscribe ---------- */
app.post('/api/subscribe', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!validEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    await sendMail({
      subject: `New LUXE Newsletter Subscriber: ${email}`,
      text: `New subscriber email: ${email}`,
      html: `<p>New subscriber to the LUXE journal: <strong>${escapeHtml(email)}</strong></p>`,
      replyTo: email
    });
    return res.json({ ok: true });
  } catch (err) {
    console.error('Subscribe error:', err);
    return res.status(500).json({ error: 'Could not save subscription.' });
  }
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n✨ LUXE server running at http://localhost:${PORT}`);
    console.log(`   Booking recipient: ${TO_EMAIL}`);
    console.log(`   SMTP configured:   ${isSmtpConfigured() ? 'YES (live email enabled)' : 'NO (preview mode — copy .env.example to .env)'}\n`);
  });
}

module.exports = app;
