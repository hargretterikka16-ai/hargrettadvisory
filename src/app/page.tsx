import Link from 'next/link';
import { audiences, engagementModels, servicePractices, stages } from '@/lib/site';

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="shell hero-inner">
          <p className="eyebrow">Independent Business Advisory</p>
          <h1>Strategic guidance for every stage of business.</h1>
          <p>
            Hargrett &amp; Co. Advisory helps entrepreneurs and organizations establish strong foundations,
            navigate complex decisions, improve operations, strengthen organizational infrastructure, and pursue sustainable growth.
          </p>
          <div className="button-row">
            <Link className="button button--light" href="/request-a-consultation">Request a Consultation</Link>
            <Link className="button button--ghost" href="/services">Explore Our Services</Link>
          </div>
          <div className="hero-mark" aria-label="Start, Structure, Strategize, Scale">
            {['Start', 'Structure', 'Strategize', 'Scale'].map((item) => <span key={item}>{item}</span>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">An enduring business lens</p>
              <h2 className="section-heading">Start. Structure. Strategize. Scale.</h2>
            </div>
            <p className="lead">A connected advisory perspective for the decisions that shape how a business begins, operates, evolves, and grows.</p>
          </div>
          <div className="stage-grid">
            {stages.map((stage, index) => (
              <article className="stage" key={stage.label}>
                <span className="stage-number">0{index + 1}</span>
                <h3>{stage.label}</h3>
                <p>{stage.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Who we serve</p>
              <h2 className="section-heading">Built for consequential moments in business.</h2>
            </div>
            <p className="lead">Whether defining a new venture or refining a more established organization, clients engage us when they need practical perspective and an intentional path forward.</p>
          </div>
          <div className="grid audience-grid">
            {audiences.map((audience) => <div className="audience" key={audience}>{audience}</div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Areas of advisory</p>
              <h2 className="section-heading">Practical support across the business.</h2>
            </div>
            <Link href="/services" className="text-link">View all services</Link>
          </div>
          <div className="grid practice-grid">
            {servicePractices.slice(0, 6).map((service) => (
              <article className="practice" key={service.title}>
                <span className="practice-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--trim">
        <div className="shell callout">
          <div>
            <p className="eyebrow">Work with us</p>
            <h2 className="section-heading">The right level of support for the work at hand.</h2>
          </div>
          <div className="callout-copy">
            <p>Engage Hargrett &amp; Co. Advisory for focused hourly guidance, a defined consulting initiative, or a premium ongoing advisory relationship.</p>
            <div className="button-row callout-action"><Link className="button button--light" href="/request-a-consultation">Start a Conversation</Link></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Engagement models</p>
              <h2 className="section-heading">Work with us in the way that fits your priorities.</h2>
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
    </>
  );
}
