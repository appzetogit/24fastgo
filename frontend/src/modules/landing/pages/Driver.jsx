import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { useLanding } from '../landingContentContext';
import PageHead from '../ui/PageHead';
import EnquiryForm from '../ui/EnquiryForm';
import useReveal from '../ui/useReveal';
import '../ui/ui.css';
import './pages.css';

/**
 * Drivers. The steps are the driver app's real sign-up flow (phone OTP,
 * details, vehicle, documents, approval). The documents list comes from the
 * CMS. No insurance, earnings or "within 24 hours" promises.
 * Posts as type "driver" with city and experience.
 */
const DRIVER_APP = '/taxi/driver';

const STEPS = [
  { title: 'Verify your phone', text: 'Start in the driver app with your mobile number and a one-time code.' },
  { title: 'Add your details and vehicle', text: 'Tell us about yourself and the vehicle you will drive.' },
  { title: 'Upload your documents', text: 'Photograph each document from your phone.' },
  { title: 'Get approved, then go online', text: 'Check your status in the app. Once approved, take trips when you choose.' },
];

const Driver = () => {
  const ref = useRef(null);
  const { launchCities = [], driverPage = {} } = useLanding();
  const docs = driverPage.requiredDocs || [];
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
      name: 'experience',
      label: 'Driving experience',
      type: 'select',
      options: ['Less than a year', '1 to 3 years', '3 to 5 years', 'More than 5 years'],
      half: true,
    },
  ];

  return (
    <div ref={ref}>
      <PageHead
        id="driver-title"
        title="Drive with 24FastGo"
        lede="Bike, auto, car or truck: sign up in the driver app, get approved, and take trips on your own hours."
        art="bike"
      >
        <a href={DRIVER_APP} className="fg-btn">
          Sign up in the driver app <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
        </a>
      </PageHead>

      <section className="fg-sec fg-sec--paper" aria-labelledby="drive-steps">
        <div className="container fg-split">
          <div data-reveal>
            <h2 id="drive-steps" className="fg-h2">How signing up <em>works</em></h2>
            <ol className="fg-steps">
              {STEPS.map((s) => (
                <li key={s.title}>
                  <div>
                    <h3>{s.title}</h3>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="fg-panel" data-reveal>
            <h2 className="fg-h3">Questions before you start?</h2>
            <p>Leave your number and we will call you.</p>
            <EnquiryForm
              type="driver"
              fields={fields}
              submitLabel="Call me back"
              doneTitle="Thanks. We will call you."
              doneText="Someone from our team will ring you. You can also start signing up in the driver app now."
            />
          </div>
        </div>
      </section>

      {docs.length > 0 && (
        <section className="fg-sec fg-sec--navy" aria-labelledby="drive-docs">
          <div className="container fg-split">
            <div data-reveal>
              <h2 id="drive-docs" className="fg-h2">Keep these <em>ready</em></h2>
              <p className="fg-lede">You will upload them during sign-up.</p>
            </div>
            <ul className="fg-checks" data-reveal>
              {docs.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
};

export default Driver;
