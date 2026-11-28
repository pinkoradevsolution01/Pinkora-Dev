'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { trackAnalyticsEvent } from '@/lib/analytics-client';
import { KuyaJayAssistant } from '@/components/kuya-jay-assistant';
import { TileMotion } from '@/components/tile-motion';
import { PointerAura } from '@/components/pointer-aura';

const links = [
  { href: '/overview', label: 'Home' },
  { href: '/solutions', label: 'Services' },
  { href: '/who-am-i', label: 'About' },
  { href: '/collaborations', label: 'Community' },
];

const portfolioLinks = [
  { href: '/portfolio', label: 'Work overview' },
  { href: '/portfolio#jverse-ai', label: 'JVerse AI' },
  { href: '/portfolio/voices-of-innovation', label: 'Voices of Innovation' },
  { href: '/portfolio/voices-of-innovation#leaderboard', label: 'Leaderboards' },
  { href: '/portfolio#smart-monitoring-system', label: "Smart M' System" },
  { href: '/portfolio#edukonekta', label: 'EduKonekta' },
];

type AccountUser = { id: string; name: string; email: string };

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [accountUser, setAccountUser] = useState<AccountUser | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setTheme('dark');
    document.documentElement.dataset.theme = 'dark';
    localStorage.removeItem('theme');
  }, []);

  useEffect(() => {
    let active = true;

    async function syncAccount() {
      localStorage.removeItem('authToken');

      try {
        const response = await fetch('/api/auth/check');
        const data = await response.json();
        if (!response.ok || !data.success || !data.data) {
          if (active) setAccountUser(null);
          return;
        }
        if (active) setAccountUser(data.data);
      } catch {
        if (active) setAccountUser(null);
      }
    }

    void syncAccount();
    window.addEventListener('jverse-auth-change', syncAccount);
    return () => {
      active = false;
      window.removeEventListener('jverse-auth-change', syncAccount);
    };
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  return (
    <div className="next-site-shell">
      <a className="next-skip-link" href="#main-content">Skip to main content</a>
      <header className="next-header">
        <div className="next-container next-header-inner">
          <Link href="/overview" className="next-brand" aria-label="JVerse overview">
            <img className="next-brand-logo next-brand-logo-dark" src="/darkmode-logo.png" alt="JVerse" />
            <img className="next-brand-logo next-brand-logo-light" src="/whitemode-logo.png" alt="" aria-hidden="true" />
          </Link>
          <button
            className="next-menu-button"
            type="button"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
          <nav className={`next-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Primary navigation">
            <div className="next-nav-links">
              {links.slice(0, 1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={pathname === link.href ? 'is-active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className={`next-nav-dropdown ${pathname.startsWith('/portfolio') ? 'is-active' : ''}`}>
                <Link href="/portfolio" className="next-nav-portfolio-link" onClick={() => setMenuOpen(false)}>Work</Link>
                <div>
                  {portfolioLinks.map((link) => (
                    <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
              {links.slice(1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={pathname === link.href ? 'is-active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {accountUser && <span className="next-account-greeting">Hi, {accountUser.name.split(' ')[0]}</span>}
              <Link href={accountUser ? '/my-account' : '/my-account?mode=register'} className="next-account-link" onClick={() => setMenuOpen(false)}>
                {accountUser ? 'My Account' : 'Sign up'}
              </Link>
              <Link href="/get-in-touch#send-message" className="next-header-cta" onClick={() => { trackAnalyticsEvent('consultation_cta_click', { placement: 'header' }); setMenuOpen(false); }}>
                Start a Project
              </Link>
            </div>
            <button className="next-theme-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme">
              {theme === 'dark' ? '☾' : '☀'}
            </button>
          </nav>
        </div>
      </header>
      <div id="main-content" ref={contentRef} className="next-page-content" tabIndex={-1}>{children}</div>
      <footer className="next-footer">
        <div className="next-container">
          <span>© {new Date().getFullYear()} JVerse. Built with intention.</span>
          <Link href="/get-in-touch#send-message">Start a project</Link>
        </div>
      </footer>
      <TileMotion routeKey={pathname} />
      <PointerAura />
      <KuyaJayAssistant />
    </div>
  );
}
