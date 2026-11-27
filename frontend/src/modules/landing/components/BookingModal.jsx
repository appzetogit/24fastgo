import { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import api from '../../../shared/api/axiosInstance';
import { useLanding } from '../landingContentContext';
import useAppModules from '../useAppModules';
import { groupServices } from '../ui/services';
import BrandMark from '../brand/BrandMark';
import '../ui/ui.css';
import './modal.css';

/**
 * "Request a callback": the trip and a phone number go to the team as a
 * booking request (POST /users/booking-request, shown to admins under Trip
 * Requests), and someone calls back to arrange it.
 *
 * It used to open pre-filled with a sample route and a fixed date in the past,
 * and listed per-km rates and ETAs that were not real. Now every field starts
 * empty and the vehicle list is the app's live services.
 *
 * Props are unchanged: isOpen, onClose, selectedVehicle.
 */

function CallbackForm({ onClose, selectedVehicle }) {
  const { contact = {}, waLink } = useLanding();
  const services = groupServices(useAppModules()).all;
  const titleId = useId();
  const dialogRef = useRef(null);

  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [vehicle, setVehicle] = useState(typeof selectedVehicle === 'string' ? selectedVehicle : '');
  const [when, setWhen] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [requestId, setRequestId] = useState(null);

  // Dialog behaviour: Escape closes, focus starts inside and is kept there,
  // and the page behind does not scroll.
  useEffect(() => {
    const dialog = dialogRef.current;
    const previouslyFocused = document.activeElement;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = 'hidden';
    dialog?.querySelector('input, button')?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !dialog) return;
      const focusable = [...dialog.querySelectorAll('a[href], button, input, select, textarea')].filter(
        (el) => !el.disabled,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      root.style.overflow = overflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setSending(true);
    setError('');
    try {
      const res = await api.post('/users/booking-request', {
        name,
        phone,
        pickup,
        drop,
        vehicleType: vehicle,
        scheduledAt: when || null,
      });
      setRequestId(res?.data?.data?.requestId || '');
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not send your request. Check the details and try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="fg-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="fg-modal__card" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={dialogRef}>
        <div className="fg-modal__head">
          <BrandMark tone="light" className="fg-modal__mark" />
          <h2 id={titleId} className="fg-h3">{requestId === null ? 'Request a callback' : 'We have your request'}</h2>
          <button type="button" className="fg-modal__close" onClick={onClose} aria-label="Close">
            <X size={22} aria-hidden="true" />
          </button>
        </div>

        {requestId === null ? (
          <form className="fg-form" onSubmit={submit}>
            <p className="fg-modal__intro">
              Tell us the trip. Someone from our team will call you on this number to arrange it.
            </p>
            <div className="fg-field">
              <label htmlFor="cb-pickup">Pickup</label>
              <input id="cb-pickup" value={pickup} onChange={(e) => setPickup(e.target.value)} required autoComplete="street-address" placeholder="Address or landmark" />
            </div>
            <div className="fg-field">
              <label htmlFor="cb-drop">Drop</label>
              <input id="cb-drop" value={drop} onChange={(e) => setDrop(e.target.value)} required placeholder="Address or landmark" />
            </div>
            <div className="fg-form__row">
              <div className="fg-field">
                <label htmlFor="cb-vehicle">Service</label>
                <select id="cb-vehicle" value={vehicle} onChange={(e) => setVehicle(e.target.value)}>
                  <option value="">Not sure yet</option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <div className="fg-field">
                <label htmlFor="cb-when">When <span className="fg-field__hint">(optional)</span></label>
                <input id="cb-when" type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
              </div>
            </div>
            <div className="fg-form__row">
              <div className="fg-field">
                <label htmlFor="cb-name">Your name</label>
                <input id="cb-name" value={name} onChange={(e) => setName(e.target.value)} required autoComplete="name" />
              </div>
              <div className="fg-field">
                <label htmlFor="cb-phone">Mobile number</label>
                <input
                  id="cb-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                  pattern="(\+?91)?[\s-]?[6-9][0-9]{4}[\s-]?[0-9]{5}"
                  title="A 10-digit Indian mobile number"
                  autoComplete="tel"
                />
              </div>
            </div>
            {error && <p className="fg-form__error" role="alert">{error}</p>}
            <button type="submit" className="fg-btn fg-btn--block" disabled={sending}>
              {sending ? 'Sending…' : 'Request a callback'}
              {!sending && <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />}
            </button>
          </form>
        ) : (
          <div className="fg-modal__done" role="status">
            <p>
              Thanks{name ? `, ${name}` : ''}. We will call you on <strong>{phone}</strong> to arrange the trip.
            </p>
            {requestId && (
              <p>
                Your reference is <strong>{requestId}</strong>. Quote it if you contact us.
              </p>
            )}
            <div className="fg-modal__done-actions">
              <button type="button" className="fg-btn" onClick={onClose}>Done</button>
              {contact.whatsapp && (
                <a className="fg-go" href={waLink(`Hi 24FastGo, about my callback request ${requestId || ''}`.trim())} target="_blank" rel="noreferrer">
                  Message us on WhatsApp
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const BookingModal = ({ isOpen, onClose, selectedVehicle = null }) =>
  isOpen ? <CallbackForm onClose={onClose} selectedVehicle={selectedVehicle} /> : null;

export default BookingModal;
