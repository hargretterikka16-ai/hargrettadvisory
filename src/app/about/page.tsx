import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About',
  description: 'Learn about Hargrett & Co. Advisory and its multidisciplinary approach to business strategy, operations, governance, technology, and growth.',
};

const expertise = [
  'Business Strategy',
  'Business Formation & Growth',
  'Governance & Internal Controls',
  'Operational Strategy',
  'Technology & Systems',
  'AI & Business Automation',
  'Organizational Effectiveness',
  'Business & Financial Strategy',
  'Executive Advisory',
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">About Hargrett &amp; Co.</p>
          <h1>Independent advisory for organizations building with intention.</h1>
          <p>Hargrett &amp; Co. Advisory is a multidisciplinary business advisory firm focused on practical guidance across strategy, operations, governance, technology, organizational decision-making, and growth.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell about-intro">
          <div>
            <p className="eyebrow">The firm</p>
            <h2 className="section-heading">A connected perspective for complex business questions.</h2>
            <p className="lead">Business challenges rarely fit neatly inside one discipline. Our approach considers how strategic choices, operating realities, governance expectations, technology decisions, and organizational capacity work together.</p>
            <p className="lead">We work with individuals preparing to start a business, entrepreneurs, business owners, executives, and growing organizations that need clearer structure, practical insight, and a well-considered path forward.</p>
          </div>
          <aside>
            <p>Built to support clients now, with the capacity to grow into a broader multi-consultant advisory organization over time.</p>
          </aside>
        </div>
      </section>

      <section className="section section--trim">
        <div className="shell founder">
          <div className="founder-aside" aria-hidden="true">
            <div className="founder-monogram">EH</div>
            <small>Founder &amp; Principal</small>
          </div>
          <div className="founder-copy">
            <h2>Erikka Hargrett</h2>
            <p className="founder-title">Founder &amp; Principal</p>
            <p>Erikka Hargrett is the Founder and Principal of Hargrett &amp; Co. Advisory. She brings more than 15 years of experience across financial services and corporate environments, with a multidisciplinary professional and academic background spanning business management, strategy, governance, organizational controls, operations, technology, information systems, business advisory, and organizational decision-making.</p>
            <p>Her interdisciplinary perspective informs an advisory approach that considers business challenges through strategic, operational, organizational, governance, and technological lenses. She completed undergraduate study in Management, graduate legal education at Nova Southeastern University Shepard Broad College of Law with a focus in Employment Law, and a Master&apos;s degree in Information Systems through Nova Southeastern University&apos;s College of Engineering and Computing. She is currently pursuing a Doctor of Business Administration.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Founder expertise</p>
              <h2 className="section-heading">Broad experience. Integrated thinking.</h2>
            </div>
          </div>
          <div className="expertise">
            {expertise.map((item) => <div className="expertise-item" key={item}>{item}</div>)}
          </div>
        </div>
      </section>

      <section className="section section--navy">
        <div className="shell">
          <div className="section-head">
            <div>
              <p className="eyebrow">Education</p>
              <h2 className="section-heading section-heading--light">A foundation for multidisciplinary advisory.</h2>
            </div>
          </div>
          <div className="credentials">
            <article className="credential"><p>Undergraduate Studies</p><h3>Management</h3></article>
            <article className="credential"><p>Graduate Legal Education</p><h3>Law — Employment Law Focus<br />Nova Southeastern University<br />Shepard Broad College of Law</h3></article>
            <article className="credential"><p>Master&apos;s Degree</p><h3>Information Systems<br />Nova Southeastern University<br />College of Engineering and Computing</h3></article>
            <article className="credential"><p>Currently Pursuing</p><h3>Doctor of Business Administration</h3></article>
          </div>
        </div>
      </section>

      <section className="disclaimer-strip">
        <div className="shell">Hargrett &amp; Co. Advisory is an independent advisory firm. Its services, methodologies, perspectives, and recommendations are independently developed and are not affiliated with, sponsored by, endorsed by, or provided in partnership with any current or former employer of its Founder or personnel.</div>
      </section>

      <section className="section section--trim">
        <div className="shell callout">
          <div>
            <p className="eyebrow">Start a conversation</p>
            <h2 className="section-heading">Bring the challenge into focus.</h2>
          </div>
          <div className="callout-copy">
            <p>Share what you are navigating and the type of support you are considering. We will review the context before determining whether a consultation is appropriate.</p>
            <div className="button-row callout-action"><Link className="button button--light" href="/request-a-consultation">Request a Consultation</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
