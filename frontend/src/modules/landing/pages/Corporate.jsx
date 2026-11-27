import { useRef } from 'react';
import { Building2, Plane, Users } from 'lucide-react';
import PageHead from '../ui/PageHead';
import EnquiryForm from '../ui/EnquiryForm';
import useReveal from '../ui/useReveal';
import '../ui/ui.css';
import './pages.css';

/**
 * Corporate enquiries. It asks for the team's needs rather than promising an
 * account type, billing terms or response times that do not exist yet.
 * Posts as type "corporate" with company and monthlyRides.
 */
const USES = [
  { icon: Plane, title: 'Airport runs', text: 'Getting people to and from flights.' },
  { icon: Users, title: 'Guests and clients', text: 'Pickups for people visiting your office or event.' },
  { icon: Building2, title: 'Everyday travel', text: 'Trips between sites, offices and meetings.' },
];

const FIELDS = [
  { name: 'name', label: 'Your name', required: true, autoComplete: 'name', half: true },
  { name: 'company', label: 'Company', required: true, autoComplete: 'organization', half: true },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', half: true },
  {
    name: 'monthlyRides',
    label: 'Trips a month, roughly',
    type: 'select',
    options: ['Fewer than 20', '20 to 100', '100 to 500', 'More than 500', 'Not sure yet'],
  },
];

const Corporate = () => {
  const ref = useRef(null);
  useReveal(ref);

  return (
    <div ref={ref}>
      <PageHead
        id="corp-title"
        title="Rides for your company"
        lede="Tell us how your team travels. We will come back to you with how 24FastGo can handle it."
        art="taxi"
      />

      <section className="fg-sec fg-sec--paper" aria-labelledby="corp-uses">
        <div className="container fg-split">
          <div data-reveal>
            <h2 id="corp-uses" className="fg-h2">What teams <em>book us for</em></h2>
            <p className="fg-lede">
              Every trip runs through the same app riders use, so it is booked, tracked live and paid for the same way.
            </p>
            <ul className="fg-rows">
              {USES.map(({ icon, title, text }) => {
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
          <div className="fg-panel" data-reveal>
            <h2 className="fg-h3">Tell us about your team</h2>
            <p>We reply by phone or email.</p>
            <EnquiryForm
              type="corporate"
              fields={FIELDS}
              submitLabel="Send"
              doneTitle="Thanks. We have your details."
              doneText="Someone from our team will contact you about your company's travel."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Corporate;
