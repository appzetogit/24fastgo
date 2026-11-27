import { useRef } from 'react';
import { ArrowRight, LifeBuoy, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanding } from '../landingContentContext';
import PageHead from '../ui/PageHead';
import EnquiryForm from '../ui/EnquiryForm';
import useReveal from '../ui/useReveal';
import '../ui/ui.css';
import './pages.css';

/**
 * Contact. Every way in comes from the CMS and is hidden when empty. The old
 * page promised a 24x7 helpdesk and an IVR in three languages; neither exists,
 * so neither is mentioned. Posts as type "contact" with subject.
 */
const FIELDS = [
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
  {
    name: 'subject',
    label: 'About',
    type: 'select',
    required: true,
    options: ['A trip I took', 'Booking a ride', 'Driving or my fleet', 'Advertising', 'Something else'],
  },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
];

const telHref = (v) => `tel:${String(v || '').replace(/[^\d+]/g, '')}`;

function Way({ href, icon, label, value, external }) {
  const Icon = icon;
  const body = (
    <>
      <Icon size={26} aria-hidden="true" />
      <span>
        {label}
        <strong>{value}</strong>
      </span>
      {href && <ArrowRight className="fg-ways__arrow" size={22} aria-hidden="true" />}
    </>
  );
  return (
    <li>
      {href ? (
        <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>{body}</a>
      ) : (
        <div className="fg-ways__static">{body}</div>
      )}
    </li>
  );
}

const ContactUs = ({ openBookingModal }) => {
  const ref = useRef(null);
  const { contact = {}, waLink } = useLanding();
  useReveal(ref);

  return (
    <div ref={ref}>
      <PageHead
        id="contact-title"
        title="Talk to us"
        lede="Questions about a trip, a booking, or working with us. Pick whichever way suits you."
        art="taxi"
      >
        <button type="button" className="fg-btn" onClick={() => openBookingModal?.()}>
          Request a callback <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
        </button>
      </PageHead>

      <section className="fg-sec fg-sec--paper" aria-labelledby="contact-ways">
        <div className="container fg-split">
          <div data-reveal>
            <h2 id="contact-ways" className="fg-h2">Reach us <em>directly</em></h2>
            <ul className="fg-ways" style={{ marginTop: '2rem' }}>
              {contact.tollFree && <Way href={telHref(contact.tollFree)} icon={Phone} label="Call" value={contact.tollFree} />}
              {contact.whatsapp && (
                <Way href={waLink()} icon={MessageCircle} label="WhatsApp" value={contact.whatsappDisplay || 'Chat with us'} external />
              )}
              {contact.email && <Way href={`mailto:${contact.email}`} icon={Mail} label="Email" value={contact.email} />}
              {contact.address && (
                <Way href={contact.mapsUrl} icon={MapPin} label="Office" value={contact.address} external />
              )}
              <Way href="/support" icon={LifeBuoy} label="Help centre" value="Support and FAQs" />
            </ul>
          </div>
          <div className="fg-panel" data-reveal>
            <h2 className="fg-h3">Send us a message</h2>
            <p>We reply by email. For a problem with a trip, raising a ticket in the app is quickest.</p>
            <EnquiryForm
              type="contact"
              fields={FIELDS}
              submitLabel="Send message"
              doneTitle="Thanks. Your message is with us."
              doneText="We will reply to the email address you gave."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
