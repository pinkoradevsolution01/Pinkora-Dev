'use client';

import Link from 'next/link';
import { FormEvent, useEffect, useState } from 'react';
import { trackAnalyticsEvent } from '@/lib/analytics-client';

type AccountUser = { id: string; name: string; email: string };

export function ContactForm() {
  const [user, setUser] = useState<AccountUser | null>(null);
  const [checking, setChecking] = useState(true);
  const [message, setMessage] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadAccount() {
      try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        if (active) setUser(response.ok && data.success ? data.data : null);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setChecking(false);
      }
    }
    void loadAccount();
    window.addEventListener('jverse-auth-change', loadAccount);
    return () => { active = false; window.removeEventListener('jverse-auth-change', loadAccount); };
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!user) return;
    setSending(true);
    setMessage(null);
    const form = new FormData(event.currentTarget);
    const response = await fetch('/api/contact-form', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(form)) });
    const data = await response.json();
    setSending(false);
    setMessage(data.message ?? 'Unable to send your message.');
    if (response.ok) {
      trackAnalyticsEvent('contact_form_submit');
      event.currentTarget.reset();
    }
  }

  return <form className="next-form" onSubmit={submit} aria-busy={checking}>
    {checking ? <p className="next-contact-member-note">Checking your member access…</p> : user ? <p className="next-contact-member-note">Sending as <strong>{user.name}</strong> ({user.email})</p> : <div className="next-contact-member-message"><strong>Sign in to send your message</strong><p>JVerse keeps project inquiries secure. Create an account or sign in, then return here to send your message.</p><Link className="next-button next-button-primary" href="/my-account?mode=register">Sign up or sign in</Link></div>}
    <fieldset disabled={checking || !user} aria-describedby={user ? undefined : 'contact-member-access'}>
      <span id="contact-member-access" className="sr-only">Sign in is required before a project message can be sent.</span>
    <label>Phone <span>Optional</span><input name="phone" maxLength={40} placeholder="+63 123 456 7890" /></label>
    <label>Subject<input required name="subject" maxLength={180} placeholder="What would you like to build?" /></label>
    <div className="next-schedule-grid">
      <label>Preferred date <span>Optional · Philippine Time</span><input type="date" name="preferredDate" min={new Date().toISOString().slice(0, 10)} /></label>
      <label>Preferred time <span>Optional · Philippine Time</span><input type="time" name="preferredTime" /></label>
    </div>
    <label>Message<textarea required minLength={10} maxLength={5000} name="message" rows={6} placeholder="Tell us more about your project or inquiry..." /></label>
    <button className="next-button next-button-primary" disabled={sending}>{sending ? 'Sending...' : 'Send message'}</button>
    </fieldset>
    {message && <p className="next-form-message">{message}</p>}
  </form>;
}
