import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Professional Disclaimer',
  description: 'Professional Disclaimer for Hargrett & Co. Advisory.',
};

export default function ProfessionalDisclaimerPage() {
  return (
    <section className="section">
      <div className="shell legal">
        <p className="eyebrow">Legal</p>
        <h1 className="display">Professional Disclaimer</h1>
        <p className="lead">Hargrett &amp; Co. Advisory provides independent business advisory and consulting services. The information on this website is general in nature and is not individualized professional advice.</p>

        <h2>No Regulated Professional Advice</h2>
        <p>Nothing on this website should be understood as legal advice, accounting advice, investment advice, tax advice, or other regulated professional advice. The website does not provide legal representation, CPA attestations, financial statement audits, independent audit opinions, or investment recommendations.</p>

        <h2>Individual Circumstances Matter</h2>
        <p>Business decisions depend on the relevant facts, objectives, applicable law, financial circumstances, industry conditions, and other considerations. Readers should not act or refrain from acting based solely on website information without considering whether professional advice from an appropriately licensed professional is needed.</p>

        <h2>No Engagement Created by Website Use</h2>
        <p>An advisory engagement is not created by accessing this website, submitting a form, sending an email, or participating in an initial discussion. Hargrett &amp; Co. Advisory will provide services only where an appropriate written engagement has been established.</p>

        <h2>Independent Firm</h2>
        <p>Hargrett &amp; Co. Advisory is an independent advisory firm. Its services, methodologies, perspectives, and recommendations are independently developed and are not affiliated with, sponsored by, endorsed by, or provided in partnership with any current or former employer of its Founder or personnel.</p>
      </div>
    </section>
  );
}
