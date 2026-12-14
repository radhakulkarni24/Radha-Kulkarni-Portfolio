require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');

const app = express();
const port = process.env.PORT || 5000;
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : 'http://localhost:5173' }));
app.use(express.json({ limit: '20kb' }));
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false }));

app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'Radha Kulkarni Portfolio API' }));

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};
  if (![name, email, subject, message].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ message: 'Please complete all fields.' });
  }
  if (name.trim().length < 2 || message.trim().length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return res.status(400).json({ message: 'Please enter a valid name, email and message.' });
  }
  const clean = value => value.trim().replace(/[<>]/g, '');
  const payload = { name: clean(name), email: clean(email), subject: clean(subject), message: clean(message) };

  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO) {
    try {
      const transporter = nodemailer.createTransport({ host: process.env.SMTP_HOST, port: Number(process.env.SMTP_PORT || 465), secure: process.env.SMTP_SECURE !== 'false', auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } });
      await transporter.sendMail({ from: `Portfolio Contact <${process.env.SMTP_USER}>`, to: process.env.CONTACT_TO, replyTo: payload.email, subject: `Portfolio enquiry: ${payload.subject}`, text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}` });
      return res.status(200).json({ message: 'Message sent successfully.' });
    } catch (error) {
      console.error('Email delivery failed:', error.message);
      return res.status(500).json({ message: 'Message could not be delivered right now.' });
    }
  }
  console.log('Portfolio contact message received:', payload);
  return res.status(200).json({ message: 'Message received in demo mode.' });
});

app.listen(port, () => console.log(`Portfolio API listening on http://localhost:${port}`));
