import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, MessageCircle, X } from 'lucide-react';
import { scrollToTop } from '../hooks/useSmoothScroll';
import { useLanding } from '../landingContentContext';
import { pathForTab } from '../landingTabs';
import BrandLogo from '../brand/BrandLogo';
import { APP_PATH } from '../ui/services';
import './shell.css';

/** Home is the logo; the rest in the order a visitor weighs them. */
const NAV_ITEMS = [
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'corporate', label: 'Corporate' },
  { id: 'driver', label: 'Drive with us' },
  { id: 'partner', label: 'Partner' },
  { id: 'advertise', label: 'Advertise' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_ITEMS = [{ id: 'home', label: 'Home' }, ...NAV_ITEMS];

/**
 * Real links (so middle-click, copy-link and keyboard all work) that route
 * inside the SPA on a plain click.
 */
function NavLink({ id, label, active, onGo, className }) {
  return (
    <a
      href={pathForTab(id)}
      className={className}
      aria-current={active ? 'page' : undefined}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onGo(id);
      }}
    >
      {label}
    </a>
  );
}

const Navbar = ({ activeTab, setActiveTab, openBookingModal }) => {
  const { brand, contact, waLink } = useLanding();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);
  const menuRef = useRef(null);

  const go = (id) => {
    setActiveTab(id);
    setOpen(false);
    scrollToTop();
  };

  // While the menu is open: page scroll locked, Escape closes it, focus moves
  // into it and returns to the toggle afterwards.
  useEffect(() => {
    if (!open) return undefined;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    menuRef.current?.querySelector('a, button')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const toggle = toggleRef.current;
    return () => {
      root.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  // The menu is a phone/tablet thing; close it if the window grows past it.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const wordmark = `${brand.wordmarkPrimary || '24'}${brand.wordmarkSecondary || 'FastGo'}`;

  return (
    <header className="navbar-header fg-header">
      <div className="container fg-header__bar">
        <a
          href="/"
          className="fg-header__home"
          aria-label={`${wordmark} home`}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            go('home');
          }}
        >
          <BrandLogo variant="compact" />
        </a>

        <nav className="fg-nav" aria-label="Main">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.id}
              {...item}
              active={activeTab === item.id}
              onGo={go}
              className="fg-nav__link"
            />
          ))}
        </nav>

        <div className="fg-header__actions">
          <a href={APP_PATH} className="fg-btn fg-btn--sm fg-header__book">
            Book a ride
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="fg-header__toggle"
            aria-expanded={open}
            aria-controls="fg-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="fg-menu" className="fg-menu" ref={menuRef}>
          <nav className="container fg-menu__inner" aria-label="Main">
            <ul className="fg-menu__list">
              {MOBILE_ITEMS.map((item) => (
                <li key={item.id}>
                  <NavLink {...item} active={activeTab === item.id} onGo={go} className="fg-menu__link" />
                </li>
              ))}
            </ul>
            <div className="fg-menu__foot">
              <a href={APP_PATH} className="fg-btn fg-btn--block">
                Book a ride <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
              </a>
              <button
                type="button"
                className="fg-menu__help"
                onClick={() => {
                  setOpen(false);
                  openBookingModal();
                }}
              >
                Or request a callback
              </button>
              {contact?.whatsapp && (
                <a className="fg-menu__help" href={waLink()} target="_blank" rel="noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  Chat with support on WhatsApp
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
