import type { Metadata } from 'next';
import Link from 'next/link';
import { insightCategories } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Insights',
  description: 'Business insights from Hargrett & Co. Advisory on strategy, growth, operations, governance, technology, automation, leadership, and business finance.',
};

export default function InsightsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="shell">
          <p className="eyebrow">Insights</p>
          <h1>Perspective for the next business decision.</h1>
          <p>A future resource for practical thinking on the questions that shape how businesses start, operate, govern, adapt, and grow.</p>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="insights-placeholder">
            <p className="eyebrow">Coming soon</p>
            <h2>Insights are in development.</h2>
            <p>We are preparing a collection of thoughtful, practical resources for entrepreneurs, owners, executives, and organizational decision-makers. Articles will be added here as they are published.</p>
            <div className="category-list" aria-label="Planned insight categories">
              {insightCategories.map((category) => <span key={category}>{category}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--warm">
        <div className="shell about-intro">
          <div>
            <p className="eyebrow">In the meantime</p>
            <h2 className="section-heading">Need perspective on a current business question?</h2>
          </div>
          <div>
            <p className="lead">A consultation request is the appropriate way to provide context about the decision, challenge, or opportunity you are navigating.</p>
            <div className="button-row"><Link className="button" href="/request-a-consultation">Request a Consultation</Link></div>
          </div>
        </div>
      </section>
    </>
  );
}
