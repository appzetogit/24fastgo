import { useRef } from 'react';
import { Eye, IndianRupee, LifeBuoy, MapPin, ReceiptText } from 'lucide-react';
import { useLanding } from '../landingContentContext';
import PageHead from '../ui/PageHead';
import CtaBand from '../ui/CtaBand';
import useReveal from '../ui/useReveal';
import '../ui/ui.css';
import './pages.css';

/**
 * About. The promises here are the product's own behaviour - fare shown before
 * booking, live tracking and sharing, SOS contacts and tickets, cash or online
 * - not numbers or ratings. The founders and cities come from the CMS and are
 * left out when empty.
 */
const PRINCIPLES = [
  { icon: ReceiptText, title: 'You see the fare first', text: 'The app shows what the trip costs before you confirm it.' },
  { icon: Eye, title: 'You can see the ride', text: 'Every trip is tracked live, and you can share it with someone you trust.' },
  { icon: LifeBuoy, title: 'You can reach someone', text: 'Save SOS contacts, raise a ticket on any trip, or message us on WhatsApp.' },
  { icon: IndianRupee, title: 'You choose how to pay', text: 'Cash to the driver or online, whichever suits the trip.' },
];

const initials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

const AboutUs = ({ openBookingModal }) => {
  const ref = useRef(null);
  const { about = {}, launchCities = [], contact = {} } = useLanding();
  const founders = (about.founders || []).filter((f) => f?.name);
  useReveal(ref, [founders.length]);

  return (
    <div ref={ref}>
      <PageHead
        id="about-title"
        title="One app for getting around, and for moving things"
        lede="24FastGo books bike taxis, autos, cabs, parcel deliveries, trucks and movers from a single account. We are based in Bengaluru."
        art="auto"
      />

      <section className="fg-sec fg-sec--paper" aria-labelledby="principles-title">
        <div className="container fg-split">
          <div data-reveal>
            <h2 id="principles-title" className="fg-h2">What you can <em>count on</em></h2>
            <p className="fg-lede">
              Four things that are true of every trip, because they are built into the app rather than written into a
              policy.
            </p>
          </div>
          <ul className="fg-rows" data-reveal>
            {PRINCIPLES.map(({ icon, title, text }) => {
              const Icon = icon;
              return (
                <li key={title}>
                  <Icon size={24} strokeWidth={2.25} aria-hidden="true" />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {(launchCities.length > 0 || contact.address) && (
        <section className="fg-sec fg-sec--navy" aria-labelledby="where-title">
          <div className="container fg-split">
            <div data-reveal>
              <h2 id="where-title" className="fg-h2">Where we <em>operate</em></h2>
              {contact.address && (
                <p className="fg-lede">
                  Our office is at {contact.address}.{' '}
                  {contact.mapsUrl && (
                    <a className="fg-go" href={contact.mapsUrl} target="_blank" rel="noreferrer">
                      <MapPin size={18} aria-hidden="true" /> Open in Maps
                    </a>
                  )}
                </p>
              )}
            </div>
            {launchCities.length > 0 && (
              <ul className="fg-checks fg-cities" data-reveal>
                {launchCities.map((c) => (
                  <li key={c.name}>
                    <span>
                      <strong className="fg-h3">{c.name}</strong>
                      {c.note && <span className="fg-cities__note">{c.note}</span>}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {founders.length > 0 && (
        <section className="fg-sec fg-sec--white" aria-labelledby="people-title">
          <div className="container">
            <h2 id="people-title" className="fg-h2" data-reveal>
              Who runs it
            </h2>
            <ul className="fg-people" data-reveal>
              {founders.map((f) => (
                <li key={f.name} className="fg-person">
                  {f.photo ? (
                    <img className="fg-person__photo" src={f.photo} alt="" loading="lazy" />
                  ) : (
                    <span className="fg-person__initials" aria-hidden="true">{initials(f.name)}</span>
                  )}
                  <div>
                    <h3 className="fg-h3">{f.name}</h3>
                    {f.role && <p>{f.role}</p>}
                    {f.linkedin && (
                      <a className="fg-go" href={f.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                    )}
                  </div>
                  {f.bio && <p className="fg-person__bio">{f.bio}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand title="Try it on your next trip." openBookingModal={openBookingModal} />
    </div>
  );
};

export default AboutUs;
