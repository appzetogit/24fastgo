import { ArrowRight } from 'lucide-react';
import ServiceArt from './ServiceArt';
import { APP_PATH } from './services';
import './servicelist.css';

/**
 * A section listing services as rows. Each row opens the rider app.
 * tone: 'paper' | 'white' | 'navy'.
 */
export default function ServiceList({ id, tone, title, lede, items }) {
  return (
    <section className={`fg-sec fg-sec--${tone} fg-svc`} aria-labelledby={id}>
      <div className="container fg-svc__grid">
        <div className="fg-svc__head" data-reveal>
          <h2 id={id} className="fg-h2">{title}</h2>
          <p className="fg-lede">{lede}</p>
          <a href={APP_PATH} className="fg-go">
            Open the app <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
        <ul className="fg-svc__list">
          {items.map((s) => (
            <li key={s.id} className="fg-svc__item" data-reveal>
              <a href={APP_PATH} className="fg-svc__row fg-drives" aria-label={`${s.title}: open in the app`}>
                <span className="fg-svc__art"><ServiceArt kind={s.kind} /></span>
                <span className="fg-svc__body">
                  <span className="fg-h3 fg-svc__name">{s.title}</span>
                  <span className="fg-svc__line">{s.line}</span>
                  <span className="fg-feats" role="list">
                    {s.features.map((f) => (
                      <span role="listitem" key={f} className="fg-feat">{f}</span>
                    ))}
                  </span>
                </span>
                <span className="fg-svc__go" aria-hidden="true"><ArrowRight size={22} /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
