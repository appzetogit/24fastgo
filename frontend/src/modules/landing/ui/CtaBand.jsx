import { ArrowRight } from 'lucide-react';
import { APP_PATH } from './services';

/**
 * The closing band on inner pages: one line, the app, and the callback for
 * people who would rather be called.
 */
export default function CtaBand({ title = 'Ready when you are.', openBookingModal }) {
  return (
    <section className="fg-sec fg-sec--yellow fg-cta" aria-labelledby="cta-title">
      <div className="container fg-cta__inner">
        <h2 id="cta-title" className="fg-h2">{title}</h2>
        <div className="fg-cta__actions">
          <a href={APP_PATH} className="fg-btn fg-btn--navy">
            Book a ride <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
          </a>
          {openBookingModal && (
            <button type="button" className="fg-go" onClick={() => openBookingModal()}>
              Or request a callback
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
