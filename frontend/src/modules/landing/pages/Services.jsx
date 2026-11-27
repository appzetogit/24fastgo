import { useMemo, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import useAppModules from '../useAppModules';
import useVehicleTypes from '../useVehicleTypes';
import PageHead from '../ui/PageHead';
import ServiceList from '../ui/ServiceList';
import CtaBand from '../ui/CtaBand';
import useReveal from '../ui/useReveal';
import { APP_PATH, groupServices } from '../ui/services';
import '../ui/ui.css';
import './pages.css';

/**
 * Every live service, then the per-km rates straight from the admin's vehicle
 * list. The rates section only appears when that list actually loaded: the
 * bundled fallback has no real prices, and a made-up fare is worse than none.
 */
const Services = ({ openBookingModal }) => {
  const ref = useRef(null);
  const modules = useAppModules();
  const services = useMemo(() => groupServices(modules), [modules]);
  const { vehicles, source } = useVehicleTypes([]);
  const priced = source === 'api' ? vehicles.filter((v) => v.price) : [];
  useReveal(ref, [services, priced.length]);

  return (
    <div ref={ref}>
      <PageHead
        id="services-title"
        title="Everything you can book in the app"
        lede={`${services.all.length} services, one login. Each opens in the 24FastGo app, where you see the fare before you confirm.`}
        art="seven"
      >
        <a href={APP_PATH} className="fg-btn">
          Open the app <ArrowRight size={18} className="fg-btn__arrow" aria-hidden="true" />
        </a>
      </PageHead>

      <ServiceList
        id="svc-rides"
        tone="paper"
        title="Rides"
        lede="For getting yourself across town, from a quick bike ride to a car with room for seven."
        items={services.rides}
      />
      <ServiceList
        id="svc-goods"
        tone="navy"
        title="Goods"
        lede="For moving things: a parcel to a friend, a load of stock, or a whole home to a new city."
        items={services.goods}
      />

      {priced.length > 0 && (
        <section className="fg-sec fg-sec--white" aria-labelledby="rates-title">
          <div className="container fg-split">
            <div data-reveal>
              <h2 id="rates-title" className="fg-h2">Rates by vehicle</h2>
              <p className="fg-lede">
                Per-kilometre rates as set for each vehicle. They can differ by area, so the app always shows the
                exact fare for your trip before you book.
              </p>
            </div>
            <table className="fg-rates" data-reveal>
              <thead>
                <tr>
                  <th scope="col">Vehicle</th>
                  <th scope="col">Seats</th>
                  <th scope="col">Rate</th>
                </tr>
              </thead>
              <tbody>
                {priced.map((v) => (
                  <tr key={v.id}>
                    <th scope="row">
                      {v.name}
                      {v.type && <span>{v.type}</span>}
                    </th>
                    <td>{v.seats ? v.seats.replace(' Seats', '') : '–'}</td>
                    <td>
                      {v.price}
                      {v.unit}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <CtaBand title="Pick one and go." openBookingModal={openBookingModal} />
    </div>
  );
};

export default Services;
