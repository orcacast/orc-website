'use client';

import { findService, services, type ServiceId } from '@/lib/services';
import { useState, useEffect, useRef } from 'react';
import {
  languages,
  parseInquiry,
  emailText,
  emailSubject,
  type Errors,
  type Inquiry,
} from '@/lib/content/contact';
import { contactEmail } from '@/lib/seo';
import { Arrow } from './UI';

export default function ContactForm({
  enabled,
  initialService,
}: {
  enabled: boolean;
  initialService?: ServiceId;
}) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'draft' | 'failed' | 'limited'>(
    'idle',
  );

  const [selected, setSelected] = useState<string>(initialService ?? '');
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState<'yes' | 'no'>();
  // State updates are async, so a ref blocks a second click in the same tick.
  const pending = useRef(false);
  // Focus after rendering, since fields are disabled while a request is pending.
  const focusField = useRef<string>(undefined);
  useEffect(() => {
    if (!focusField.current) return;
    document.getElementById(focusField.current)?.focus();
    focusField.current = undefined;
  }, [errors, status]);
  const sentMessage = useRef<HTMLParagraphElement>(null);
  // The form is replaced on success, so move focus to the confirmation.
  useEffect(() => {
    if (status === 'sent') sentMessage.current?.focus();
  }, [status]);
  const service = findService(selected);
  useEffect(() => {
    function useQuoteLink() {
      const hash = window.location.hash;
      if (!hash.startsWith('#contact-')) return;
      const next = findService(hash.slice('#contact-'.length));
      if (!next) return;
      setSelected(next.id);
      setErrors((prev) => ({ ...prev, service: undefined }));
      setStatus((prev) => (prev === 'sent' || prev === 'draft' ? 'idle' : prev));
      // Allow clicking the same quote link again after manually changing services.
      history.replaceState(history.state, '', '#contact');
    }
    useQuoteLink();
    window.addEventListener('hashchange', useQuoteLink);
    return () => window.removeEventListener('hashchange', useQuoteLink);
  }, []);

  function invalid(fields: Errors) {
    setErrors(fields);
    setStatus('idle');
    focusField.current = Object.keys(fields)[0];
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const input = Object.fromEntries(new FormData(event.currentTarget));
    const { data, errors } = parseInquiry(input);
    if (Object.keys(errors).length) return invalid(errors);
    setErrors({});
    if (!enabled) {
      setDraft('To: ' + contactEmail + '\nSubject: ' + emailSubject(data) + '\n\n' + emailText(data));
      setCopied(undefined);
      setStatus('draft');
      window.location.href =
        'mailto:' +
        contactEmail +
        '?subject=' +
        encodeURIComponent(emailSubject(data)) +
        '&body=' +
        encodeURIComponent(emailText(data));
      return;
    }
    pending.current = true;
    setStatus('sending');
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });
      const result = await response.json();
      if (result.errors) return invalid(result.errors);
      if (response.ok && result.ok) return setStatus('sent');
      setStatus(response.status === 429 ? 'limited' : 'failed');
    } catch {
      setStatus('failed');
    } finally {
      pending.current = false;
    }
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied('yes');
    } catch {
      setCopied('no');
    }
  }

  // Clear a field's error once it changes, and retire a draft that is now stale.
  function edited(event: React.FormEvent<HTMLFormElement>) {
    const key = (event.target as HTMLInputElement).name as keyof Inquiry;
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status === 'draft') setStatus('idle');
  }

  function attrs(key: keyof Inquiry) {
    return {
      id: key,
      name: key,
      required: key !== 'recording',
      'aria-invalid': Boolean(errors[key]),
      'aria-describedby': errors[key] ? key + '-error' : undefined,
    };
  }
  function error(key: keyof Inquiry) {
    return (
      errors[key] && (
        <span role="alert" className="error" id={key + '-error'}>
          {errors[key]}
        </span>
      )
    );
  }

  if (status === 'sent')
    return (
      <p role="status" ref={sentMessage} tabIndex={-1} className="sent">
        Request received. We’ll confirm the scope and available dates by email.
      </p>
    );

  return (
    <>
      <noscript>
        <style>{'#inquiry { display: none }'}</style>
        <p>Please email your brief using the address above.</p>
      </noscript>
      <form id="inquiry" onSubmit={submit} onChange={edited} noValidate method="post" action="/api/inquiries">
        <p className="note">
          {enabled
            ? 'All fields required except the link.'
            : 'This opens your email app. Review the draft and send it there. All fields except the link are required.'}
        </p>
        <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <fieldset disabled={status === 'sending'}>
          <legend className="sr-only">Project request</legend>
          <div className="pair">
            <label>
              Name
              <input {...attrs('name')} autoComplete="name" maxLength={80} />
              {error('name')}
            </label>
            <label>
              Email
              <input {...attrs('email')} type="email" autoComplete="email" maxLength={254} />
              {error('email')}
            </label>
          </div>
          <label>
            Service
            <select
              {...attrs('service')}
              value={selected}
              onChange={(event) => setSelected(event.currentTarget.value)}
            >
              <option value="" disabled>
                Choose a service
              </option>
              {services.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
            {error('service')}
          </label>
          <label>
            {service?.link ?? 'Recording or product link'} (optional)
            <input
              {...attrs('recording')}
              type="url"
              inputMode="url"
              maxLength={2048}
              placeholder="https://"
            />
            {error('recording')}
            <span className="note">Public or permissioned links only. Leave out passwords.</span>
          </label>
          <label>
            Spoken language
            <select {...attrs('language')}>
              {languages.map((lang) => (
                <option key={lang}>{lang}</option>
              ))}
            </select>
            <span className="note">
              For other languages, include the language in your brief so we can confirm availability.
            </span>
            {error('language')}
          </label>
          <label>
            Project brief
            <textarea
              {...attrs('brief')}
              rows={4}
              maxLength={1500}
              placeholder={
                service?.prompt ?? 'What are you making, who is it for and when do you need it?'
              }
            />
            {error('brief')}
          </label>
          <div className="actions">
            <button className="button" type="submit">
              {status === 'sending' ? 'Sending…' : enabled ? 'Send request' : 'Open email draft'}{' '}
              <Arrow />
            </button>
            <a href="/privacy">Privacy</a>
          </div>
        </fieldset>
        {status === 'draft' && (
          <div className="draft">
            <p role="status">
              Nothing sent yet. If your email app didn’t open, copy the draft and email it to{' '}
              <a href={'mailto:' + contactEmail}>{contactEmail}</a>.
            </p>
            <button type="button" className="copy" onClick={copyDraft}>
              {copied === 'yes' ? 'Copied' : 'Copy draft'}
            </button>
            <span className="sr-only" role="status">
              {copied === 'yes' && 'Draft copied.'}
            </span>
            {copied === 'no' && (
              <textarea readOnly rows={8} aria-label="Email draft to copy" value={draft} />
            )}
          </div>
        )}
        {(status === 'failed' || status === 'limited') && (
          <p role="alert" className="error">
            {status === 'limited'
              ? 'Too many attempts. Please wait ten minutes.'
              : 'Delivery couldn’t be confirmed. Try again later.'}{' '}
            You can also email <a href={'mailto:' + contactEmail}>{contactEmail}</a>.
          </p>
        )}
      </form>
    </>
  );
}
