import type { Metadata } from 'next';
import Link from 'next/link';
import { processSteps } from '@/lib/site';

export const metadata: Metadata = {
  title: 'How We Work',
  description: 'Understand the Hargrett & Co. Advisory consulting process, from understanding and assessment through strategy, execution, and ongoing advice.',
};

export default function HowWeWorkPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">How we work</p>
          <h1>Structured thinking. Practical movement.</h1>
          <p>Our work begins by understanding the business in context and proceeds with an intentional approach to assessment, strategy, execution, and ongoing guidance where appropriate.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Our approach</p>
              <h2 className="section-heading">A disciplined path from context to action.</h2>
            </div>
            <p className="lead">The precise scope varies by engagement, but our work is grounded in a simple, clear process that keeps the conversation connected to what matters.</p>
          </div>
          <div className="process-list">
            {processSteps.map(([number, title, description]) => (
              <article className="process" key={number}>
                <span>{number}</span>
                <h2>{title}</h2>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="shell about-intro">
          <div>
            <p className="eyebrow">Designed around the engagement</p>
            <h2 className="section-heading">Practical support, scaled to the decision in front of you.</h2>
          </div>
          <div>
            <p className="lead">Some engagements require a focused advisory session. Others call for a defined assessment, structured recommendations, implementation support, or a continuing advisory relationship. The work is shaped by the business, the decision, and the intended outcome.</p>
            <div className="button-row"><Link className="button" href="/request-a-consultation">Request a Consultation</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
