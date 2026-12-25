import { ArrowUp } from 'lucide-react';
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

/**
 * Site footer.
 *
 * The link columns now point to the individual pages, so the footer works as
 * a sitemap as well as a second chance to navigate. No invented legal pages,
 * addresses or registration numbers.
 */
export function Footer() {
  // Computed per render so the copyright does not need an annual edit.
  const year = new Date().getFullYear();

  return (
    <footer className="footer on-ink">
      <div className="container">
        <div className="footer__panel">
          <nav className="footer__socials" aria-label="Social media">
            <ul>
              {site.owner.social.map((social) => (
                <li key={social.label}>
                  <a href={social.url} target="_blank" rel="noreferrer" aria-label={social.label}>
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        fill="currentColor"
                        d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.36-1.31-1.72-1.31-1.72-1.07-.73.08-.72.08-.72 1.18.08 1.8 1.22 1.8 1.22 1.05 1.8 2.76 1.28 3.43.98.11-.76.41-1.28.75-1.57-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.2-3.1-.12-.29-.52-1.47.11-3.06 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.49 3.2-1.18 3.2-1.18.63 1.59.23 2.77.11 3.06.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.41-5.27 5.69.42.36.8 1.06.8 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"
                      />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__top">
            <Link className="footer__brand-link" href="/" aria-label="TechX, home">
              <Wordmark className="footer__wordmark" />
            </Link>
          </div>

          <div className="footer__main">
            <div className="footer__statement">
              <XMark />
              <p>
                Web applications, mobile apps, and brand systems
                <br />
                built around the problems you need solved.
              </p>
            </div>

            <nav className="footer__cols" aria-label="Footer">
              {columns.map((column) => (
                <div key={column.title}>
                  <p className="micro footer__col-title">{column.title}</p>
                  <ul>
                    {column.links.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <p className="footer__copyright">© {year} TechX. All rights reserved.</p>

          <div className="footer__bottom">
            <p className="footer__disclaimer">
              Selected work links to live projects. Client reviews are published only with permission.
            </p>
            <Link className="footer__top-link" href="/">
              Back to top
              <ArrowUp size={14} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
