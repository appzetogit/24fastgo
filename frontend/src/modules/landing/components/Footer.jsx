import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { scrollToTop } from '../hooks/useSmoothScroll';
import { useLanding } from '../landingContentContext';
import { pathForTab } from '../landingTabs';
import useAppModules from '../useAppModules';
import RoadBand from '../brand/RoadBand';
import './shell.css';

const EXPLORE = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About 24FastGo' },
  { id: 'corporate', label: 'Corporate travel' },
  { id: 'contact', label: 'Contact' },
];

const EARN = [
  { id: 'driver', label: 'Drive with us' },
  { id: 'partner', label: 'Attach your fleet' },
  { id: 'advertise', label: 'Advertise' },
];

const LEGAL = [
  { href: '/support', label: 'Support' },
  { href: '/faq', label: 'FAQ' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/refund', label: 'Refunds' },
  { href: '/cancellation', label: 'Cancellation' },
];

const telHref = (value) => `tel:${String(value || '').replace(/[^\d+]/g, '')}`;

/**
 * Footer. Every contact line, city and store link comes from the CMS and is
 * left out when empty; the services column lists only the app modules that are
 * switched on, so it can never advertise something the app does not do.
 */
const Footer = ({ setActiveTab }) => {
  const { contact = {}, launchCities = [], waLink, brand = {}, footer = {} } = useLanding();
  const modules = useAppModules();

  const go = (e, id) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setActiveTab(id);
    scrollToTop();
  };

  const wordmark = `${brand.wordmarkPrimary || '24'}${brand.wordmarkSecondary || 'FastGo'}`;
  const stores = [
    { url: brand.playStoreUrl, label: 'Get it on Google Play' },
    { url: brand.appStoreUrl, label: 'Download on the App Store' },
  ].filter((s) => s.url);

  return (
    <footer className="fg-footer">
      <div className="container">
        <RoadBand className="fg-footer__road" title={wordmark} />

        <div className="fg-footer__grid">
          <div className="fg-footer__about">
            <p className="fg-footer__name">
              <span className="fg-logo__primary">{brand.wordmarkPrimary || '24'}</span>
              <span className="fg-logo__secondary">{brand.wordmarkSecondary || 'FastGo'}</span>
            </p>
            {brand.tagline && <p className="fg-footer__tagline">{brand.tagline}</p>}
            {footer.description && <p className="fg-footer__desc">{footer.description}</p>}

            <ul className="fg-footer__contact">
              {contact.tollFree && (
                <li>
                  <a href={telHref(contact.tollFree)}>
                    <Phone size={18} aria-hidden="true" />
                    <span>{contact.tollFree}</span>
                  </a>
                </li>
              )}
              {contact.whatsapp && (
                <li>
                  <a href={waLink()} target="_blank" rel="noreferrer">
                    <MessageCircle size={18} aria-hidden="true" />
                    <span>WhatsApp {contact.whatsappDisplay || ''}</span>
                  </a>
                </li>
              )}
              {contact.email && (
                <li>
                  <a href={`mailto:${contact.email}`}>
                    <Mail size={18} aria-hidden="true" />
                    <span>{contact.email}</span>
                  </a>
                </li>
              )}
              {contact.address && (
                <li>
                  {contact.mapsUrl ? (
                    <a href={contact.mapsUrl} target="_blank" rel="noreferrer">
                      <MapPin size={18} aria-hidden="true" />
                      <span>{contact.address}</span>
                    </a>
                  ) : (
                    <span className="fg-footer__line">
                      <MapPin size={18} aria-hidden="true" />
                      <span>{contact.address}</span>
                    </span>
                  )}
                </li>
              )}
            </ul>
          </div>

          <nav className="fg-footer__col" aria-labelledby="fg-footer-explore">
            <h2 id="fg-footer-explore" className="fg-footer__heading">Explore</h2>
            <ul>
              {EXPLORE.map((l) => (
                <li key={l.id}>
                  <a href={pathForTab(l.id)} onClick={(e) => go(e, l.id)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="fg-footer__col" aria-labelledby="fg-footer-earn">
            <h2 id="fg-footer-earn" className="fg-footer__heading">Earn with us</h2>
            <ul>
              {EARN.map((l) => (
                <li key={l.id}>
                  <a href={pathForTab(l.id)} onClick={(e) => go(e, l.id)}>{l.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          {modules.length > 0 && (
            <nav className="fg-footer__col" aria-labelledby="fg-footer-services">
              <h2 id="fg-footer-services" className="fg-footer__heading">In the app</h2>
              <ul>
                {modules.map((m) => (
                  <li key={m.id}>
                    <a href={pathForTab('services')} onClick={(e) => go(e, 'services')}>{m.title}</a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {(launchCities.length > 0 || stores.length > 0) && (
          <div className="fg-footer__strip">
            {launchCities.length > 0 && (
              <p className="fg-footer__cities">
                <span>Operating in</span>{' '}
                {launchCities.map((c) => c.name).join(' · ')}
              </p>
            )}
            {stores.length > 0 && (
              <ul className="fg-footer__stores">
                {stores.map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noreferrer">{s.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="fg-footer__bottom">
          {footer.copyright && <p>{footer.copyright}</p>}
          <ul className="fg-footer__legal">
            {LEGAL.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
            {/* Credit for the Creative Commons vehicle photos; remove with them. */}
            <li>
              <a href="/vehicles/ATTRIBUTION.md" target="_blank" rel="noreferrer">Photo credits</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
