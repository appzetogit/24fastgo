import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight, History, LifeBuoy, MapPin, MapPinned, MessageCircle, Phone, Mail,
  Share2, ShieldAlert, Wallet, Gift,
} from 'lucide-react';
import { useLanding } from '../landingContentContext';
import useAppModules from '../useAppModules';
import { pathForTab } from '../landingTabs';
import { onIntro } from '../hooks/introGate';
import { prefersReducedMotion } from '../brand/motion';
import BrandMark from '../brand/BrandMark';
import ServiceArt from '../ui/ServiceArt';
import { APP_PATH, groupServices } from '../ui/services';
import useReveal from '../ui/useReveal';
import ServiceList from '../ui/ServiceList';
import '../ui/ui.css';
import './home.css';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  { title: 'Set pickup and drop', text: 'Type an address, or move the pin on the map.' },
  { title: 'Pick a vehicle', text: 'See what is near you, and the fare, before you confirm.' },
  { title: 'Track it, then pay', text: 'Watch your driver come to you live. Pay in cash or online.' },
];

const ACCOUNT = [
  { icon: MapPinned, title: 'Live tracking', text: 'See your driver on the map from booking to drop.' },
  { icon: Share2, title: 'Share your trip', text: 'Send the live ride to family or friends.' },
  { icon: ShieldAlert, title: 'SOS contacts', text: 'Save the people to alert if something feels wrong.' },
  { icon: MessageCircle, title: 'Chat with your driver', text: 'Sort out the pickup point without a call.' },
  { icon: Wallet, title: 'Wallet and promo codes', text: 'Pay from your wallet and apply offers at checkout.' },
  { icon: History, title: 'Every trip in one place', text: 'Past rides and deliveries, with their details.' },
  { icon: LifeBuoy, title: 'Help on a ticket', text: 'Raise a problem with a trip and follow it up.' },
  { icon: Gift, title: 'Refer friends', text: 'Share your code from the app.' },
];

const WORK = [
  { id: 'driver', title: 'Drive with us', text: 'Bring your licence and vehicle, and earn on your own hours.' },
  { id: 'partner', title: 'Attach your fleet', text: 'Run more than one vehicle? Put them all on 24FastGo.' },
  { id: 'corporate', title: 'Rides for your company', text: 'Tell us how your team travels and we will set it up.' },
  { id: 'advertise', title: 'Advertise', text: 'Reach riders and drivers inside the apps.' },
];

const telHref = (v) => `tel:${String(v || '').replace(/[^\d+]/g, '')}`;

/** A link that routes in the SPA on a plain click and stays a real link. */
function PageLink({ id, setActiveTab, className, children }) {
  return (
    <a
      href={pathForTab(id)}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        setActiveTab(id);
        window.scrollTo({ top: 0 });
      }}
    >
      {children}
    </a>
  );
}

/* ------------------------------------------------------------------ Hero */

function Hero({ services }) {
  const ref = useRef(null);

  // The arrival: the road draws out under the F, then the vehicles roll in and
  // park at their stops. The hidden state is set before paint and only when the
  // animation is going to run; a timer guarantees the "go" state regardless.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    el.dataset.arrive = 'pending';
    let raf;
    const go = () => {
      raf = requestAnimationFrame(() => {
        el.dataset.arrive = 'go';
      });
    };
    const off = onIntro(go);
    const safety = setTimeout(go, 3000);
    return () => {
      off();
      clearTimeout(safety);
      cancelAnimationFrame(raf);
      el.dataset.arrive = 'go';
    };
  }, []);

  const stop = (s, i) => (
    <li key={s.id} style={{ '--i': i }}>
      <a href={APP_PATH} className="fg-stop fg-drives">
        <ServiceArt kind={s.kind} />
        <span className="fg-stop__label">{s.title}</span>
      </a>
    </li>
  );

  return (
    <section className="fg-hero fg-on-navy" ref={ref} aria-labelledby="hero-title">
      <div className="container fg-hero__grid">
        <div className="fg-hero__text">
          <h1 id="hero-title" className="fg-display">
            Get moving.
            <br />
            <em>Or get it moved.</em>
          </h1>
          <p className="fg-lede">
            Bike taxis, autos and cabs for you. Parcels, mini trucks and movers for your things.
            Book any of them in the 24FastGo app and watch it come to you, live.
          </p>
          <div className="fg-hero__actions">
            <a href={APP_PATH} className="fg-btn">
              Book a ride <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="fg-hero__mark" aria-hidden="true">
          <BrandMark />
        </div>

        <div className="fg-lane">
          {services.rides.length > 0 && (
            <div className="fg-lane__group">
              <p className="fg-lane__name" id="lane-rides">Rides</p>
              <ul aria-labelledby="lane-rides">{services.rides.map((s, i) => stop(s, i))}</ul>
            </div>
          )}
          {services.goods.length > 0 && (
            <div className="fg-lane__group">
              <p className="fg-lane__name" id="lane-goods">Goods</p>
              <ul aria-labelledby="lane-goods">
                {services.goods.map((s, i) => stop(s, i + services.rides.length))}
              </ul>
            </div>
          )}
        </div>
      </div>
      <div className="fg-hero__road" aria-hidden="true" />
    </section>
  );
}

/* --------------------------------------------------------- How it works */

function HowItWorks() {
  const ref = useRef(null);

  // A cab drives the road as the section scrolls past. Scroll-linked, so it is
  // still when the page is; skipped (parked at the end) under reduced motion.
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return undefined;
    const car = el.querySelector('.fg-how__car');
    const road = el.querySelector('.fg-how__road');
    const ctx = gsap.context(() => {
      gsap.fromTo(
        car,
        { x: 0 },
        {
          x: () => Math.max(0, road.offsetWidth - car.offsetWidth),
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 55%', scrub: 0.6, invalidateOnRefresh: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="fg-sec fg-sec--white fg-how" ref={ref} aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className="fg-h2" data-reveal>
          From pickup to drop in <em>three steps</em>
        </h2>
        <div className="fg-how__track">
          <div className="fg-how__road" aria-hidden="true">
            <span className="fg-how__car"><ServiceArt kind="taxi" /></span>
          </div>
          <ol className="fg-how__steps">
            {STEPS.map((s, i) => (
              <li key={s.title} data-reveal>
                <span className="fg-how__num" aria-hidden="true">{i + 1}</span>
                <h3 className="fg-h3">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- Account */

function Account() {
  return (
    <section className="fg-sec fg-sec--paper fg-acct" aria-labelledby="acct-title">
      <div className="container fg-acct__grid">
        <div className="fg-acct__head" data-reveal>
          <h2 id="acct-title" className="fg-h2">One account for <em>every trip</em></h2>
          <p className="fg-lede">
            Rides and deliveries share the same login, wallet and history.
          </p>
        </div>
        <ul className="fg-acct__list">
          {ACCOUNT.map(({ icon, title, text }) => {
            const Icon = icon;
            return (
            <li key={title} data-reveal>
              <Icon size={24} strokeWidth={2.25} aria-hidden="true" />
              <div>
                <h3 className="fg-acct__name">{title}</h3>
                <p>{text}</p>
              </div>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Work */

function Work({ setActiveTab }) {
  return (
    <section className="fg-sec fg-sec--yellow fg-work" aria-labelledby="work-title">
      <div className="container fg-work__grid">
        <h2 id="work-title" className="fg-h2" data-reveal>Work with 24FastGo</h2>
        <ul className="fg-work__list">
          {WORK.map((w) => (
            <li key={w.id} data-reveal>
              <PageLink id={w.id} setActiveTab={setActiveTab} className="fg-work__row">
                <span className="fg-work__title">{w.title}</span>
                <span className="fg-work__text">{w.text}</span>
                <ArrowRight className="fg-work__arrow" size={30} aria-hidden="true" />
              </PageLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- FAQ */

function Faq({ faqs, waLink, hasWhatsapp }) {
  if (!faqs?.length) return null;
  return (
    <section className="fg-sec fg-sec--paper fg-faqsec" aria-labelledby="faq-title">
      <div className="container fg-faqsec__grid">
        <div data-reveal>
          <h2 id="faq-title" className="fg-h2">Questions</h2>
          {hasWhatsapp && (
            <p className="fg-lede">
              Not answered here?{' '}
              <a className="fg-go" href={waLink('Hi 24FastGo, I have a question.')} target="_blank" rel="noreferrer">
                Ask us on WhatsApp
              </a>
            </p>
          )}
        </div>
        <ul className="fg-faq" data-reveal>
          {faqs.map((f) => (
            <li key={f.q}>
              <details>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Talk */

function Talk({ contact, waLink, cities, openBookingModal }) {
  return (
    <section className="fg-sec fg-sec--navy fg-talk" aria-labelledby="talk-title">
      <div className="container fg-talk__grid">
        <div data-reveal>
          <h2 id="talk-title" className="fg-h2">Rather talk to <em>a person?</em></h2>
          <p className="fg-lede">
            Tell us the trip and leave your number. Our team will call you back to set it up.
          </p>
          <button type="button" className="fg-btn fg-talk__btn" onClick={() => openBookingModal?.()}>
            Request a callback <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
          </button>
        </div>
        <ul className="fg-talk__ways" data-reveal>
          {contact.tollFree && (
            <li>
              <a href={telHref(contact.tollFree)}><Phone size={22} aria-hidden="true" /><span>Call<strong>{contact.tollFree}</strong></span></a>
            </li>
          )}
          {contact.whatsapp && (
            <li>
              <a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={22} aria-hidden="true" /><span>WhatsApp<strong>{contact.whatsappDisplay || 'Chat with us'}</strong></span></a>
            </li>
          )}
          {contact.email && (
            <li>
              <a href={`mailto:${contact.email}`}><Mail size={22} aria-hidden="true" /><span>Email<strong>{contact.email}</strong></span></a>
            </li>
          )}
          {cities.length > 0 && (
            <li className="fg-talk__cities">
              <MapPin size={22} aria-hidden="true" />
              <span>Operating in<strong>{cities.map((c) => c.name).join(', ')}</strong></span>
            </li>
          )}
        </ul>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- Page */

const Home = ({ openBookingModal, setActiveTab }) => {
  const pageRef = useRef(null);
  const { faqs = [], contact = {}, launchCities = [], waLink } = useLanding();
  const modules = useAppModules();
  const services = useMemo(() => groupServices(modules), [modules]);

  useReveal(pageRef, [services]);

  return (
    <div className="fg-home" ref={pageRef}>
      <Hero services={services} />
      <ServiceList
        id="rides-title"
        tone="paper"
        title="Rides for you"
        lede="Pick the size of the trip. Every one is booked, tracked and paid for in the same app."
        items={services.rides}
      />
      <ServiceList
        id="goods-title"
        tone="navy"
        title="Goods, from a parcel to a whole house"
        lede="Send something across town or move everything you own. Book it like a ride, and follow it the same way."
        items={services.goods}
      />
      <HowItWorks />
      <Account />
      <Work setActiveTab={setActiveTab} />
      <Faq faqs={faqs} waLink={waLink} hasWhatsapp={Boolean(contact.whatsapp)} />
      <Talk contact={contact} waLink={waLink} cities={launchCities} openBookingModal={openBookingModal} />
    </div>
  );
};

export default Home;

