import { ArrowUpRight, CheckCircle2, Layers, Sparkles, Zap } from 'lucide-react';
import { Hero, HeroAssurance, Ticker } from '../components/Hero';
import { Highlights } from '../components/Highlights';
import { Link } from '../lib/router';
import { revealDelay, useReveal } from '../lib/useReveal';
import { PageCta } from './PageUi';
import './Home.css';

/**
 * Short landing page.
 *
 * The long single-page story now lives on separate routes. Home keeps the
 * introduction and a bento navigation map, then lets visitors choose where to
 * go next.
 */
interface PlaceCard {
  index: string;
  title: string;
  text: string;
  href: string;
  variant: 'services' | 'solutions' | 'work' | 'process' | 'studio';
}

const places: PlaceCard[] = [
  {
    index: '01',
    title: 'Services',
    text: 'Web apps, mobile apps, and brand systems built around your workflow.',
    href: '/services',
    variant: 'services',
  },
  {
    index: '02',
    title: 'Solutions',
    text: 'Recognise the problem? See the product we would build around it.',
    href: '/solutions',
    variant: 'solutions',
  },
  {
    index: '03',
    title: 'Work',
    text: 'Live products you can open and judge for yourself.',
    href: '/work',
    variant: 'work',
  },
  {
    index: '04',
    title: 'Process',
    text: 'How a messy problem becomes a launched, documented product.',
    href: '/process',
    variant: 'process',
  },
  {
    index: '05',
    title: 'Studio',
    text: 'One team for design and engineering, so nothing gets lost.',
    href: '/studio',
    variant: 'studio',
  },
];

function CardVisual({ variant }: { variant: PlaceCard['variant'] }) {
  switch (variant) {
    case 'services':
      return (
        <div className="bento-viz bento-viz--services" aria-hidden="true">
          <div className="bento-frame">
            <div className="bento-frame__bar">
              <span />
              <span />
              <span />
            </div>
            <div className="bento-frame__row">
              <div className="bento-spark">
                <span className="bento-spark__label">Delivery clarity</span>
                <strong className="bento-spark__num">3 Disciplines</strong>
                <svg viewBox="0 0 88 24" fill="none" className="bento-spark__svg">
                  <path
                    d="M2 18C12 18 14 8 24 10C34 12 38 20 48 13C58 6 66 11 76 4L86 2"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div className="bento-chips">
                <span>Web</span>
                <span>iOS</span>
                <span>Brand</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'solutions':
      return (
        <div className="bento-viz bento-viz--solutions" aria-hidden="true">
          <div className="bento-device">
            <div className="bento-device__notch" />
            <div className="bento-device__head">
              <span className="bento-device__tag">Product Blueprint</span>
              <span className="bento-device__dot" />
            </div>
            <div className="bento-device__metric">
              <span>Workflow Friction</span>
              <strong>Removed</strong>
            </div>
            <div className="bento-device__list">
              <div>
                <CheckCircle2 size={13} strokeWidth={2.2} />
                <span>Custom Portal</span>
              </div>
              <div>
                <CheckCircle2 size={13} strokeWidth={2.2} />
                <span>Field Mobile App</span>
              </div>
            </div>
          </div>
        </div>
      );

    case 'work':
      return (
        <div className="bento-viz bento-viz--work" aria-hidden="true">
          <div className="bento-float-card">
            <div className="bento-float-card__top">
              <span>Live Shipped</span>
              <span className="bento-badge">Verified</span>
            </div>
            <div className="bento-float-card__big">
              <span className="bento-bolt">
                <Zap size={14} strokeWidth={2.3} aria-hidden="true" />
              </span>
              <span>Production</span>
            </div>
            <div className="bento-float-card__lines">
              <span />
              <span />
            </div>
          </div>
        </div>
      );

    case 'process':
      return (
        <div className="bento-viz bento-viz--process" aria-hidden="true">
          <div className="bento-float-card">
            <div className="bento-avatars">
              <span>01</span>
              <span>02</span>
              <span>03</span>
              <span>04</span>
              <span>05</span>
            </div>
            <p className="bento-float-card__heading">Five-phase launch path</p>
            <div className="bento-progress">
              <div className="bento-progress__fill" />
              <span className="bento-progress__knob" />
            </div>
            <span className="bento-float-card__sub">Discovery to full handover</span>
          </div>
        </div>
      );

    case 'studio':
      return (
        <div className="bento-viz bento-viz--studio" aria-hidden="true">
          <div className="bento-pills">
            <div className="bento-pill">
              <span className="bento-pill__icon bento-pill__icon--green">
                <Layers size={12} strokeWidth={2.2} />
              </span>
              <div>
                <strong>Design System</strong>
                <span>UI &amp; Brand tokens</span>
              </div>
            </div>
            <div className="bento-pill">
              <span className="bento-pill__icon bento-pill__icon--dark">
                <Sparkles size={12} strokeWidth={2.2} />
              </span>
              <div>
                <strong>Engineering</strong>
                <span>Clean, owned code</span>
              </div>
            </div>
            <div className="bento-pill-cta">One cohesive team</div>
          </div>
        </div>
      );
  }
}

export function Home() {
  const ref = useReveal<HTMLElement>();

  return (
    <>
      <Hero />
      <HeroAssurance />
      <Ticker />
      <Highlights />

      <section className="section home-map" id="explore" ref={ref} aria-labelledby="explore-title">
        <div className="container">
          <div className="section-head">
            <div>
              <h2 className="section-title reveal" id="explore-title" style={revealDelay(0)}>
                See how we would solve <em>yours.</em>
              </h2>
            </div>
            <p className="section-lede reveal" style={revealDelay(1)}>
              Start with the problem you recognise, then explore the service, the process, and the
              live work behind it.
            </p>
          </div>

          <div className="home-map__grid">
            {places.map((place, index) => (
              <Link
                className={`home-card home-card--${place.variant} reveal`}
                href={place.href}
                key={place.href}
                style={revealDelay(index % 4, 70)}
              >
                <span className="home-card__top">
                  <span className="home-card__index">{place.index}</span>
                  <span className="home-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </span>
                </span>

                {place.variant === 'solutions' ? (
                  <div className="home-card__split">
                    <div className="home-card__copy">
                      <span className="home-card__title">{place.title}</span>
                      <span className="home-card__text">{place.text}</span>
                    </div>
                    <CardVisual variant={place.variant} />
                  </div>
                ) : (
                  <>
                    <CardVisual variant={place.variant} />
                    <div className="home-card__copy">
                      <span className="home-card__title">{place.title}</span>
                      <span className="home-card__text">{place.text}</span>
                    </div>
                  </>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title={
          <>
            Bring us the <em>bottleneck.</em>
          </>
        }
        text="Tell us what is getting in the way, who it affects, and what a good outcome looks like. We will come back with a practical first step, not a sales pitch."
        secondary={{ label: 'See selected work', href: '/work' }}
      />
    </>
  );
}
