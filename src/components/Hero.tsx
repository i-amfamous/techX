import { useEffect, useState, type CSSProperties, type FormEvent } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { projects, site } from '../data/site';
import { Link, useNavigate } from '../lib/router';
import { revealDelay, useReveal } from '../lib/useReveal';
import { XMark } from './Wordmark';
import './Hero.css';

const byId = (id: string) => projects.find((project) => project.id === id);
const featuredProject = byId('famous-techx');
const mobileScreenshots: Record<string, string> = {
  'famous-techx-pos': '/work/famous-techx-pos-mobile.jpg',
  'famous-techx': '/work/famous-techx-mobile.jpg',
  'premium-academy': '/work/premium-academy-mobile.jpg',
};

const trioProjects = [
  byId('famous-techx-pos'),
  featuredProject,
  byId('premium-academy'),
].filter((project): project is NonNullable<typeof project> => Boolean(project));

function HeroVisual() {
  return (
    <figure className="hero-visual">
      <span className="hero-visual__glow" aria-hidden="true" />

      <div className="hero-trio">
        {trioProjects.map((project, index) => {
          const slot = index === 1 ? 'center' : index === 0 ? 'left' : 'right';
          return (
            <div className={`hero-phone hero-phone--${slot}`} key={project.id}>
              <span className="hero-phone__btn hero-phone__btn--left" aria-hidden="true" />
              <span className="hero-phone__btn hero-phone__btn--right" aria-hidden="true" />

              <div className="hero-phone__bezel">
                <div className="hero-phone__screen">
                  <div className="hero-phone__status" aria-hidden="true">
                    <span>9:41</span>
                    <div className="hero-phone__island">
                      <span className="hero-phone__cam" />
                    </div>
                    <span className="hero-phone__icons">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>

                  <div className="hero-phone__appbar">
                    <span className="hero-phone__dot" aria-hidden="true" />
                    <span className="hero-phone__title">{project.title}</span>
                    <span className="hero-phone__live">Live</span>
                  </div>

                  <div className="hero-phone__viewport">
                    <img
                      src={mobileScreenshots[project.id] ?? project.image}
                      alt={project.imageAlt}
                      width="430"
                      height="932"
                      loading={slot === 'center' ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </figure>
  );
}

export function Hero() {
  const ref = useReveal<HTMLElement>();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrollY(window.scrollY || 0);
        ticking = false;
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const heroProgress = Math.min(scrollY / 520, 1);
  const visualStyle = {
    '--hero-parallax': `${heroProgress * -12}px`,
    transform: `translate3d(0, ${heroProgress * 18}px, 0) scale(${1 - heroProgress * 0.02})`,
    opacity: 1 - heroProgress * 0.12,
  } as CSSProperties & { '--hero-parallax': string };

  const onCtaSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = email.trim() ? `?email=${encodeURIComponent(email.trim())}` : '';
    navigate(`/contact${query}`);
  };

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div className="hero__copy">
          <h1 className="hero__title" id="hero-title">
            {site.hero.headline}
            <span className="hero__dot">.</span>
          </h1>

          <p className="hero__lede">{site.hero.intro}</p>

          <div className="hero__actions">
            <form className="hero__cta" onSubmit={onCtaSubmit}>
              <label className="sr-only" htmlFor="hero-email">
                Work email
              </label>
              <input
                id="hero-email"
                className="hero__input"
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                placeholder={site.hero.ctaPlaceholder ?? 'you@company.com'}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
              <button className="btn btn--ink hero__submit" type="submit">
                {site.hero.primaryCta.label}
                <ArrowRight className="btn__icon" size={17} strokeWidth={2} aria-hidden="true" />
              </button>
            </form>
            <Link className="hero__secondary" href={site.hero.secondaryCta.href}>
              {site.hero.secondaryCta.label}
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="hero__visual-wrap" style={visualStyle}>
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

export function HeroAssurance() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="hero-assurance" ref={ref} aria-label="What to expect from TechX">
      <div className="container hero-assurance__inner">
        <div className="hero-assurance__intro reveal">
          {site.hero.finePrint ? <p className="micro">{site.hero.finePrint}</p> : null}
        </div>

        {site.hero.trust?.length ? (
          <ul className="hero-assurance__list">
            {site.hero.trust.map((item, index) => (
              <li className="reveal" key={item} style={revealDelay(index)}>
                <CheckCircle2 size={16} strokeWidth={2} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

const tickerItems = [
  'Web applications',
  'iOS & Android',
  'Brand identity',
  'Product design',
  'Design systems',
  'Creative direction',
];

export function Ticker() {
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {[0, 1].map((group) => (
          <ul className="ticker__group" key={group}>
            {tickerItems.map((item) => (
              <li key={`${group}-${item}`}>
                <span>{item}</span>
                <XMark className="ticker__x" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
