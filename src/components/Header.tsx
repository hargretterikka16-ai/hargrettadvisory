'use client';

import Link from 'next/link';
import { useState } from 'react';
import { navigation } from '@/lib/site';

export function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return (
    <span className={`wordmark ${inverse ? 'wordmark--inverse' : ''}`} aria-label="Hargrett and Company Advisory">
      <span>Hargrett &amp; Co.</span>
      <small>Advisory</small>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="brand-link" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
        <nav id="primary-navigation" className={open ? 'primary-nav primary-nav--open' : 'primary-nav'} aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link href="/request-a-consultation" className="button button--small" onClick={() => setOpen(false)}>
            Request a Consultation
          </Link>
        </nav>
      </div>
    </header>
  );
}
