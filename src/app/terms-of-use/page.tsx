import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Terms of Use for Hargrett & Co. Advisory.',
};

export default function TermsOfUsePage() {
  return (
    <section className="section">
      <div className="shell legal">
        <p className="eyebrow">Legal</p>
        <h1 className="display">Terms of Use</h1>
        <p className="lead">These Terms of Use govern your access to and use of the Hargrett &amp; Co. Advisory website.</p>

        <h2>Acceptance of These Terms</h2>
        <p>By using this website, you agree to these Terms of Use. If you do not agree, please do not use the website.</p>

        <h2>Informational Purpose</h2>
        <p>The website is provided for general informational purposes. It describes the firm and its services at a high level and is not a substitute for advice tailored to your specific circumstances.</p>

        <h2>No Professional or Client Relationship</h2>
        <p>Use of this website, sending an inquiry, receiving a response, or participating in an initial discussion does not by itself create an advisory, client, legal, accounting, tax, investment, or other professional relationship. Any engagement must be established through an appropriate written agreement accepted by the firm.</p>

        <h2>Appropriate Use</h2>
        <p>You may use the website only for lawful purposes. You may not interfere with the website&apos;s operation, attempt to obtain unauthorized access to its systems, submit misleading or harmful material, or use the website in a way that could damage, disable, or impair it.</p>

        <h2>Intellectual Property</h2>
        <p>The website&apos;s content, design, branding, and materials are owned by or used with permission by Hargrett &amp; Co. Advisory and are protected by applicable intellectual property laws. You may not reproduce, modify, distribute, or create derivative works from website materials without prior written permission, except for personal, non-commercial viewing.</p>

        <h2>Third-Party Websites</h2>
        <p>This website may reference or link to third-party resources in the future. Hargrett &amp; Co. Advisory does not control and is not responsible for the content, availability, or privacy practices of third-party websites.</p>

        <h2>Changes and Availability</h2>
        <p>We may update, suspend, or discontinue any part of the website at any time. We may revise these Terms of Use by posting an updated version on this page.</p>

        <h2>Contact</h2>
        <p>For questions about these Terms of Use, please contact Hargrett &amp; Co. Advisory through the consultation request form.</p>
      </div>
    </section>
  );
}
