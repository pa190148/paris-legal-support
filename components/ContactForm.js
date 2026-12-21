'use client';
import { useState } from 'react';

export default function ContactForm() {
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    setError('');
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || 'Something went wrong.');
      setState('done');
    } catch (err) {
      setError(err.message);
      setState('idle');
    }
  }

  if (state === 'done') {
    return (
      <div className="card highlight">
        <h3>Thank you.</h3>
        <p>Your message was received. I will reply within one business day.</p>
      </div>
    );
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <label>Name<input name="name" required maxLength={120} /></label>
      <label>Email<input name="email" type="email" required maxLength={200} /></label>
      <label>Firm or practice (optional)<input name="firm" maxLength={200} /></label>
      <label>State where you practice (optional)<input name="state" maxLength={60} placeholder="e.g. Pennsylvania" /></label>
      <label>What do you need help with?
        <select name="service" defaultValue="Legal VA">
          <option>Legal VA</option>
          <option>Family law</option>
          <option>Medical administrative</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label>Brief description
        <textarea name="message" rows={6} required maxLength={4000} placeholder="Describe the task in general terms. Please do not include confidential client details." />
      </label>
      {/* honeypot: real users never see or fill this */}
      <input name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      {error && <p className="error">{error}</p>}
      <button className="btn" disabled={state === 'sending'}>{state === 'sending' ? 'Sending...' : 'Send'}</button>
    </form>
  );
}
