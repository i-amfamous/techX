import { ArrowUp, ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { site } from '../data/site';
import { Link } from '../lib/router';
import { Wordmark, XMark } from './Wordmark';
import './Footer.css';

const columns = [
  {
    title: 'Explore',
    links: [
      { href: '/services', label: 'Services' },
      { href: '/solutions', label: 'Solutions' },
      { href: '/work', label: 'Work' },
      { href: '/reviews', label: 'Reviews' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/process', label: 'Process' },
      { href: '/studio', label: 'About the studio' },
      { href: '/faq', label: 'FAQ' },
    ],
  },
  {
    title: 'Start',
    links: [
      { href: '/contact', label: 'Project inquiry' },
      { href: '/', label: 'Back to home' },
    ],
  },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.31-1.72-1.31-1.72-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.22 1.8 1.22 1.05 1.8 2.76 1.28 3.43.98.11-.76.41-1.28.75-1.57-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.59.23 2.77.11 3.06.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.41-5.27 5.69.42.36.8 1.06.8 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
      />
    </svg>
  );
}

/**
 * Site footer.
 *
 * Framed architectural panel that adapts cleanly between the soft-neutral site
 * theme and the dark Studio route. All copy and links come from `site.ts` and
 * the active route map—no invented legal pages or addresses.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer on-ink">
      <div className="container">
        <div className="footer__panel">
          <XMark className="footer__watermark" />

          <div className="footer__top">
            <div className="footer__brand">
              <Link className="footer__brand-link" href="/" aria-label="TechX, home">
                <Wordmark className="footer__wordmark" />
              </Link>
              {site.owner.location ? (
                <span className="footer__status">
                  <span className="footer__status-dot" aria-hidden="true" />
                  <MapPin size={13} strokeWidth={2} aria-hidden="true" />
                  <span>{site.owner.location}</span>
                </span>
              ) : null}
            </div>

            <div className="footer__actions">
              {site.owner.email ? (
                <a className="footer__email-pill" href={`mailto:${site.owner.email}`}>
                  <Mail size={15} strokeWidth={1.9} aria-hidden="true" />
                  <span>{site.owner.email}</span>
                </a>
              ) : null}
              <Link className="btn btn--accent footer__cta" href="/contact">
                <span>Start a project</span>
                <ArrowUpRight className="btn__icon" size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="footer__main">
            <div className="footer__intro">
              <div className="footer__statement">
                <XMark />
                <p>
                  Web applications, mobile apps, and brand systems built around the problems you
                  need solved.
                </p>
              </div>

              <nav className="footer__socials" aria-label="Social media">
                <ul>
                  {site.owner.social.map((social) => (
                    <li key={social.label}>
                      <a
                        className="footer__social-pill"
                        href={social.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${social.label} (opens in a new tab)`}
                      >
                        <GitHubIcon />
                        <span>{social.label}</span>
                        <ArrowUpRight size={13} strokeWidth={2} aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <nav className="footer__cols" aria-label="Footer">
              {columns.map((column) => (
                <div className="footer__col" key={column.title}>
                  <p className="micro footer__col-title">{column.title}</p>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="footer__bottom">
            <p className="footer__copyright">© {year} TechX. All rights reserved.</p>
            <p className="footer__disclaimer">
              Selected work links to live projects. Client reviews are published only with
              permission.
            </p>
            <button
              type="button"
              className="footer__top-link"
              onClick={handleBackToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <span className="footer__top-icon" aria-hidden="true">
                <ArrowUp size={14} strokeWidth={2.1} />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
