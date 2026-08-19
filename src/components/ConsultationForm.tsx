'use client';

import { FormEvent, useState } from 'react';
import { serviceOptions } from '@/lib/site';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  website: string;
  businessStage: string;
  serviceInterest: string;
  engagementType: string;
  challenge: string;
  contactMethod: string;
  referralSource: string;
  consent: boolean;
  companyWebsite: string;
};

const initialState: FormState = {
  fullName: '', email: '', phone: '', businessName: '', website: '', businessStage: '', serviceInterest: '', engagementType: '', challenge: '', contactMethod: '', referralSource: '', consent: false, companyWebsite: '',
};

export function ConsultationForm() {
  const [data, setData] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [pending, setPending] = useState(false);

  const update = (name: keyof FormState, value: string | boolean) => setData((current) => ({ ...current, [name]: value }));

  function validate() {
    const next: Record<string, string> = {};
    if (data.fullName.trim().length < 2) next.fullName = 'Please provide your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) next.email = 'Please provide a valid email address.';
    if (!data.businessStage) next.businessStage = 'Please select your current business stage.';
    if (!data.serviceInterest) next.serviceInterest = 'Please select a service of interest.';
    if (!data.engagementType) next.engagementType = 'Please select an engagement type.';
    if (data.challenge.trim().length < 20) next.challenge = 'Please share a brief description of at least 20 characters.';
    if (!data.contactMethod) next.contactMethod = 'Please select a preferred contact method.';
    if (!data.consent) next.consent = 'Please acknowledge the privacy notice.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(null);
    if (!validate()) return;
    setPending(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) throw new Error(result.message || 'We could not send your request at this time.');
      setStatus({ type: 'success', text: result.message || 'Thank you. Your consultation request has been received.' });
      setData(initialState);
      setErrors({});
    } catch (error) {
      setStatus({ type: 'error', text: error instanceof Error ? error.message : 'We could not send your request at this time. Please try again later.' });
    } finally {
      setPending(false);
    }
  }

  const fieldError = (name: string) => errors[name] ? <p className="field-error" id={`${name}-error`}>{errors[name]}</p> : null;
  const common = (name: keyof FormState) => ({
    value: typeof data[name] === 'boolean' ? undefined : String(data[name]),
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => update(name, event.target.value),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  });

  return (
    <form className="form-card" noValidate onSubmit={handleSubmit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="fullName">Full Name <span aria-hidden="true">*</span></label>
          <input id="fullName" autoComplete="name" required {...common('fullName')} />
          {fieldError('fullName')}
        </div>
        <div className="field">
          <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
          <input id="email" type="email" autoComplete="email" required {...common('email')} />
          {fieldError('email')}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone</label>
          <input id="phone" type="tel" autoComplete="tel" {...common('phone')} />
        </div>
        <div className="field">
          <label htmlFor="businessName">Business / Company Name</label>
          <input id="businessName" autoComplete="organization" {...common('businessName')} />
        </div>
        <div className="field field--full">
          <label htmlFor="website">Website, if applicable</label>
          <input id="website" type="url" inputMode="url" placeholder="https://" {...common('website')} />
        </div>
        <div className="field">
          <label htmlFor="businessStage">Current Business Stage <span aria-hidden="true">*</span></label>
          <select id="businessStage" required {...common('businessStage')}><option value="">Select an option</option><option>Planning to Start a Business</option><option>Startup</option><option>Established Business</option><option>Growing/Scaling Business</option><option>Other</option></select>
          {fieldError('businessStage')}
        </div>
        <div className="field">
          <label htmlFor="serviceInterest">Service of Interest <span aria-hidden="true">*</span></label>
          <select id="serviceInterest" required {...common('serviceInterest')}><option value="">Select an option</option>{serviceOptions.map((option) => <option key={option}>{option}</option>)}<option>Not Sure / Need Recommendation</option></select>
          {fieldError('serviceInterest')}
        </div>
        <div className="field">
          <label htmlFor="engagementType">Preferred Engagement Type <span aria-hidden="true">*</span></label>
          <select id="engagementType" required {...common('engagementType')}><option value="">Select an option</option><option>Hourly Advisory</option><option>Project-Based Consulting</option><option>Monthly Advisory Retainer</option><option>Not Sure / Need Recommendation</option></select>
          {fieldError('engagementType')}
        </div>
        <div className="field">
          <label htmlFor="contactMethod">Preferred Contact Method <span aria-hidden="true">*</span></label>
          <select id="contactMethod" required {...common('contactMethod')}><option value="">Select an option</option><option>Email</option><option>Phone</option><option>Either</option></select>
          {fieldError('contactMethod')}
        </div>
        <div className="field field--full">
          <label htmlFor="challenge">Brief Description of Business Challenge <span aria-hidden="true">*</span></label>
          <textarea id="challenge" required {...common('challenge')} />
          {fieldError('challenge')}
        </div>
        <div className="field field--full">
          <label htmlFor="referralSource">How did you hear about us?</label>
          <input id="referralSource" {...common('referralSource')} />
        </div>
        <div className="field field--full" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, overflow: 'hidden' }}>
          <label htmlFor="companyWebsite">Leave this field blank</label>
          <input id="companyWebsite" tabIndex={-1} autoComplete="off" {...common('companyWebsite')} />
        </div>
        <label className="consent">
          <input type="checkbox" checked={data.consent} onChange={(event) => update('consent', event.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
          <span>I understand that submitting this form does not establish an advisory or client relationship. I consent to Hargrett &amp; Co. Advisory using the information I provide to respond to my inquiry, as described in the <a href="/privacy-policy">Privacy Policy</a>.</span>
        </label>
        {fieldError('consent')}
      </div>
      <div className="button-row"><button className="button" disabled={pending} type="submit">{pending ? 'Sending Request…' : 'Submit Consultation Request'}</button></div>
      {status && <p className={`form-status form-status--${status.type}`} role="status" aria-live="polite">{status.text}</p>}
      <p className="form-footnote">Please do not submit confidential, legally sensitive, or time-sensitive information through this form.</p>
    </form>
  );
}
