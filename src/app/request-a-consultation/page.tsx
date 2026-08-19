import type { Metadata } from 'next';
import { ConsultationForm } from '@/components/ConsultationForm';

export const metadata: Metadata = {
  title: 'Request a Consultation',
  description: 'Request a consultation with Hargrett & Co. Advisory to discuss a business challenge, decision, project, or ongoing advisory need.',
};

export default function RequestConsultationPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">Request a consultation</p>
          <h1>Start with the business question in front of you.</h1>
          <p>Share the context, challenge, or opportunity you are considering. We will review your inquiry and follow up where appropriate.</p>
        </div>
      </section>
      <section className="section section--warm">
        <div className="shell form-layout">
          <div className="form-intro">
            <p className="eyebrow">Your inquiry</p>
            <h2 className="section-heading">A thoughtful first conversation begins with context.</h2>
            <p className="lead">Tell us a little about your business and the support you are considering. This form is for prospective advisory and consulting inquiries; it is not intended for urgent matters or confidential information.</p>
            <p className="note">Submitting this form does not create an advisory, client, legal, accounting, tax, investment, or other professional relationship.</p>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </>
  );
}
