import { Check } from 'lucide-react';
import { site } from '../data/site';
import { revealDelay, useReveal } from '../lib/useReveal';
import './Highlights.css';

export function Highlights() {
  const ref = useReveal<HTMLElement>();

  return (
    <section className="section highlights" id="highlights" ref={ref} aria-labelledby="highlights-title">
      <div className="container">
        <div className="highlights__header">
          <div>
            <h2 className="section-title reveal" id="highlights-title" style={revealDelay(0)}>
              Less friction in the work. <em>More clarity</em> in the decisions.
            </h2>
            <p className="section-lede reveal" style={revealDelay(1)}>
              A new tool should remove the steps your team dreads, not add another thing to manage.
              Here is how we get there.
            </p>
          </div>

          <div className="highlights__stats reveal" style={revealDelay(1)}>
            <div>
              <strong>03</strong>
              <span>Core disciplines</span>
            </div>
            <div>
              <strong>1:1</strong>
              <span>Clarity-first process</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Code &amp; design ownership</span>
            </div>
          </div>
        </div>

        <div className="highlights__grid">
          {site.highlights.map((item, index) => (
            <article
              className={`highlight${index === 1 ? ' highlight--featured' : ''} reveal`}
              key={item.title}
              style={revealDelay(index % 3, 80)}
            >
              <div className="highlight__head">
                <span className="highlight__badge">{item.badge}</span>
                <span className="highlight__index" aria-hidden="true">
                  0{index + 1}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.summary}</p>
              <ul>
                {item.details.map((detail) => (
                  <li key={detail}>
                    <span className="highlight__check" aria-hidden="true">
                      <Check size={12} strokeWidth={2.6} />
                    </span>
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
