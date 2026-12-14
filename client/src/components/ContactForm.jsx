import React from "react";
import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault(); setLoading(true); setStatus({ type: '', text: '' });
    try {
      const response = await fetch(`${API}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Unable to send your message.');
      setStatus({ type: 'success', text: 'Thanks for reaching out! Your message has been received.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', text: `${error.message} You can also email me directly.` });
    } finally { setLoading(false); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-row"><label>Your name<input name="name" value={form.name} onChange={update} placeholder="Your name" required minLength="2" /></label><label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" required /></label></div>
    <label>Subject<input name="subject" value={form.subject} onChange={update} placeholder="What would you like to discuss?" required /></label>
    <label>Message<textarea name="message" value={form.message} onChange={update} rows="5" placeholder="Tell me a little about your opportunity..." required minLength="10" /></label>
    {status.text && <div className={`form-status ${status.type}`}>{status.type === 'success' ? <CheckCircle2 size={17}/> : <AlertCircle size={17}/>} {status.text}</div>}
    <button className="button button-primary submit-button" disabled={loading}>{loading ? 'Sending...' : 'Send message'} <Send size={16}/></button>
  </form>;
}
