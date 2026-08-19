import type { Metadata } from 'next';
import Link from 'next/link';
import { engagementModels, servicePractices } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Services',
  description: 'Business advisory services spanning startup, strategy, operations, governance, technology, AI, and executive decision support.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">Services</p>
          <h1>Business advisory that connects the decisions that matter.</h1>
          <p>From the earliest stages of formation to more complex strategic, operating, governance, and technology priorities, our work is designed to be both thoughtful and practical.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <p className="eyebrow">Practice areas</p>
          <div className="services-list">
            {servicePractices.map((service) => (
              <article className="service-row" key={service.title}>
                <span className="service-row-number">{service.number}</span>
                <h2>{service.title}</h2>
                <div>
                  <p>{service.summary}</p>
                  <ul className="service-list">
                    {service.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
          <p className="note">Hargrett &amp; Co. Advisory provides independent business advisory and consulting services. Where a matter requires legal, accounting, tax, investment, or other regulated professional advice, clients may need to consult an appropriately licensed professional.</p>
        </div>
      </section>

      <section className="section section--warm">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Work with us</p>
              <h2 className="section-heading">Flexible engagement for focused questions or continuing priorities.</h2>
            </div>
          </div>
          <div className="grid models">
            {engagementModels.map((model, index) => (
              <article className="model" key={model.title}>
                <span className="practice-number">0{index + 1}</span>
                <h3>{model.title}</h3>
                <p>{model.description}</p>
                {'examples' in model && <p className="model-detail">{model.examples}</p>}
                <Link href="/request-a-consultation" className="text-link">{model.cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--trim">
        <div className="shell callout">
          <div>
            <p className="eyebrow">A thoughtful next step</p>
            <h2 className="section-heading">Let&apos;s clarify what your business needs now.</h2>
          </div>
          <div className="callout-copy">
            <p>Use a consultation request to share the challenge, decision, or opportunity you are considering. We will review your inquiry and follow up where appropriate.</p>
            <div className="button-row callout-action"><Link className="button button--light" href="/request-a-consultation">Request a Consultation</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
