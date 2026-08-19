import Link from 'next/link';
import { navigation, site } from '@/lib/site';
import { Wordmark } from './Header';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div className="footer-brand">
          <Wordmark inverse />
          <p>{site.focus}</p>
          <p className="footer-note">
            Independent, multidisciplinary business advisory for thoughtful decisions and durable progress.
          </p>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <nav className="footer-links" aria-label="Footer navigation">
            {navigation.map((item) => (
              <Link href={item.href} key={item.href}>{item.label}</Link>
            ))}
            <Link href="/request-a-consultation">Request a Consultation</Link>
          </nav>
        </div>
        <div>
          <p className="footer-heading">Information</p>
          <nav className="footer-links" aria-label="Legal navigation">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-use">Terms of Use</Link>
            <Link href="/professional-disclaimer">Professional Disclaimer</Link>
          </nav>
        </div>
      </div>
      <div className="shell footer-bottom">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <p>Start. Structure. Strategize. Scale.</p>
      </div>
    </footer>
  );
}
