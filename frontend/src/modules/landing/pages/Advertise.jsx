import { useRef } from 'react';
import { useLanding } from '../landingContentContext';
import PageHead from '../ui/PageHead';
import EnquiryForm from '../ui/EnquiryForm';
import useReveal from '../ui/useReveal';
import '../ui/ui.css';
import './pages.css';

/**
 * Advertising. The placements and industries are the inventory listed in the
 * CMS. The old audience claims (minutes per trip, footfall attribution,
 * "thousands of daily riders") are gone: nothing backed them.
 * Posts as type "advertise" with company and placement.
 */
const Advertise = () => {
  const ref = useRef(null);
  const { advertisePage = {} } = useLanding();
  const placements = (advertisePage.placements || []).filter((p) => p?.title);
  const industries = (advertisePage.industries || []).map((i) => i?.label).filter(Boolean);
  useReveal(ref, [placements.length]);

  const fields = [
    { name: 'name', label: 'Your name', required: true, autoComplete: 'name', half: true },
    { name: 'company', label: 'Brand or company', required: true, autoComplete: 'organization', half: true },
    { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
    { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', half: true },
    ...(placements.length
      ? [{ name: 'placement', label: 'Interested in', type: 'select', options: [...placements.map((p) => p.title), 'Not sure yet'] }]
      : []),
    { name: 'message', label: 'What would you like to run?', type: 'textarea' },
  ];

  return (
    <div ref={ref}>
      <PageHead
        id="ad-title"
        title="Advertise inside the 24FastGo apps"
        lede="Put your brand in front of riders as they book and travel, or in front of the drivers who carry them."
        art="parcel"
      />

      {placements.length > 0 && (
        <section className="fg-sec fg-sec--paper" aria-labelledby="ad-where">
          <div className="container">
            <h2 id="ad-where" className="fg-h2" data-reveal>Where your brand <em>can appear</em></h2>
            <ul className="fg-places">
              {placements.map((p) => (
                <li key={p.title} data-reveal>
                  <h3 className="fg-h3">{p.title}</h3>
                  {p.desc && <p>{p.desc}</p>}
                  {p.formats?.length > 0 && (
                    <ul className="fg-feats">
                      {p.formats.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="fg-sec fg-sec--navy" aria-labelledby="ad-ask">
        <div className="container fg-split">
          <div data-reveal>
            <h2 id="ad-ask" className="fg-h2">Ask for <em>the details</em></h2>
            <p className="fg-lede">Tell us what you want to run and we will send you options and rates.</p>
            {industries.length > 0 && (
              <>
                <p className="fg-lede">Suited to:</p>
                <ul className="fg-checks">
                  {industries.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div className="fg-panel" data-reveal>
            <h2 className="fg-h3">Advertising enquiry</h2>
            <p>We reply by email.</p>
            <EnquiryForm
              type="advertise"
              fields={fields}
              submitLabel="Send enquiry"
              doneTitle="Thanks. We have your enquiry."
              doneText="We will email you with placement options and rates."
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Advertise;
