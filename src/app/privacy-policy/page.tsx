import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Hargrett & Co. Advisory.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="section">
      <div className="shell legal">
        <p className="eyebrow">Legal</p>
        <h1 className="display">Privacy Policy</h1>
        <p className="lead">This Privacy Policy explains how Hargrett &amp; Co. Advisory handles information provided through this website.</p>

        <h2>Information We Collect</h2>
        <p>We may collect information you choose to provide through the consultation request form, including your name, contact details, business or company information, website, current business stage, service interests, engagement preferences, description of your business challenge, contact preferences, and referral source.</p>

        <h2>How We Use Information</h2>
        <p>Information submitted through this website may be used to review and respond to your inquiry, communicate about potential services, maintain reasonable business records, protect the website and its users, and comply with applicable legal obligations. Submission of information does not create an advisory, client, legal, accounting, tax, investment, or other professional relationship.</p>

        <h2>Website Technologies and Analytics</h2>
        <p>This version of the website does not use advertising tracking. Basic technical information may be collected automatically by the hosting provider for security, reliability, and service operation. If privacy-conscious analytics or cookies are added in the future, this policy will be updated to describe the applicable practices.</p>

        <h2>Service Providers</h2>
        <p>We may use carefully selected third-party service providers to host the website, deliver form submissions, and support its secure operation. These providers may process information only as necessary to provide their services and maintain the website.</p>

        <h2>Information Sharing</h2>
        <p>We do not sell personal information submitted through this website. We may disclose information where reasonably necessary to operate the website, respond to a request, protect rights or safety, or comply with legal obligations.</p>

        <h2>Data Security</h2>
        <p>We use reasonable administrative, technical, and organizational measures intended to protect submitted information. However, no method of transmission or storage can be guaranteed to be completely secure. Please do not submit confidential, sensitive, legally privileged, or time-sensitive information through the website.</p>

        <h2>Your Choices</h2>
        <p>You may request to update or delete information you submitted through the website by contacting Hargrett &amp; Co. Advisory. We may retain certain information where reasonably necessary for legitimate business, security, legal, or recordkeeping purposes.</p>

        <h2>Updates to This Policy</h2>
        <p>We may update this policy as website practices evolve. The current version will be posted on this page.</p>
      </div>
    </section>
  );
}
