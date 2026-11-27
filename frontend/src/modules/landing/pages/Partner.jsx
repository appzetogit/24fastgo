import { useRef } from 'react';
import { ArrowRight, FileCheck2, History, LayoutDashboard, Wallet } from 'lucide-react';
import { useLanding } from '../landingContentContext';
import PageHead from '../ui/PageHead';
import EnquiryForm from '../ui/EnquiryForm';
import useReveal from '../ui/useReveal';
import '../ui/ui.css';
import './pages.css';

/**
 * Fleet owners. What is promised is what the owner app has: a dashboard, a
 * wallet with bank payout details, trip history and document upload. No
 * earnings figures - the old ranges were not anyone's real numbers.
 * Posts as type "partner" with city and vehicleCategory.
 */
const OWNER_APP = '/taxi/owner';

const OWNER_FEATURES = [
  { icon: LayoutDashboard, title: 'Your own dashboard', text: 'See your vehicles and their trips in the owner app.' },
  { icon: Wallet, title: 'Wallet and bank details', text: 'Earnings land in your wallet; add the bank account to pay them out to.' },
  { icon: History, title: 'Trip history', text: 'Every trip your fleet has done, in one list.' },
  { icon: FileCheck2, title: 'Documents in the app', text: 'Upload vehicle papers once, from your phone.' },
];

const Partner = () => {
  const ref = useRef(null);
  const { launchCities = [] } = useLanding();
  useReveal(ref);

  const fields = [
    { name: 'name', label: 'Your name', required: true, autoComplete: 'name', half: true },
    { name: 'phone', label: 'Mobile number', type: 'tel', required: true, autoComplete: 'tel', half: true },
    {
      name: 'city',
      label: 'City',
      type: 'select',
      required: true,
      options: [...launchCities.map((c) => c.name), 'Somewhere else'],
      half: true,
    },
    {
      name: 'vehicleCategory',
      label: 'Vehicles you run',
      type: 'select',
      required: true,
      options: ['Bikes', 'Autos', 'Cars', '7 seaters', 'Mini trucks or pickups', 'A mix'],
      half: true,
    },
  ];

  return (
    <div ref={ref}>
      <PageHead
        id="partner-title"
        title="Put your fleet on 24FastGo"
        lede="Own more than one vehicle? Run them all from one owner account, with your drivers taking trips through the app."
        art="minitruck"
      >
        <a href={OWNER_APP} className="fg-btn">
          Sign up as an owner <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
        </a>
      </PageHead>

      <section className="fg-sec fg-sec--paper" aria-labelledby="owner-app">
        <div className="container fg-split">
          <div data-reveal>
            <h2 id="owner-app" className="fg-h2">What owners <em>get</em></h2>
            <ul className="fg-rows">
              {OWNER_FEATURES.map(({ icon, title, text }) => {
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
            <h2 className="fg-h3">Rather talk first?</h2>
            <p>Leave your number and we will call you about adding your fleet.</p>
            <EnquiryForm
              type="partner"
              fields={fields}
              submitLabel="Call me back"
              doneTitle="Thanks. We will call you."
              doneText="Someone from our team will ring the number you gave about adding your fleet."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partner;
