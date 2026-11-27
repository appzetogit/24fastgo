import { artKey } from './artKey';

/**
 * What the site says about each service. The list itself comes from the app's
 * live modules (useAppModules); this only adds the words and the drawing.
 * Every line describes what the service is for - no speeds, prices or
 * promises the product cannot back.
 */

/** Where every "open" button goes: the rider web app. Its own service grid
 *  starts each flow with the state that flow needs. */
export const APP_PATH = '/taxi/user';

const COPY = {
  bike: {
    line: 'One seat, the quickest way through city traffic.',
    features: ['For one rider', 'Fare shown before you book', 'Track the ride live'],
  },
  auto: {
    line: 'Three-wheeler rides for short trips around town.',
    features: ['Up to 3 riders', 'Fare shown before you book', 'Cash or online'],
  },
  taxi: {
    line: 'A car for everyday trips across the city.',
    features: ['Fare shown before you book', 'Share your trip with family', 'Cash or online'],
  },
  seven: {
    line: 'Room for the whole family, or for the luggage.',
    features: ['Seven seats', 'Fare shown before you book', 'Track the ride live'],
  },
  parcel: {
    line: 'Send a package across town and follow it to the door.',
    features: ['Add sender and receiver', 'Track the delivery live', 'Cash or online'],
  },
  minitruck: {
    line: 'For loads a car cannot take: furniture, stock, appliances.',
    features: ['Covered cargo bed', 'Track the trip live', 'Book from the same app'],
  },
  pickup: {
    line: 'An open-bed pickup for bulky or awkward loads.',
    features: ['Open cargo bed', 'Track the trip live', 'Book from the same app'],
  },
  movers: {
    line: 'Moving home or office to another city.',
    features: ['Book the move in the app', 'Track it on the way', 'Support if plans change'],
  },
};

const GENERIC = {
  ride: { line: 'Book it in the 24FastGo app.', features: ['Fare shown before you book', 'Track the ride live'] },
  goods: { line: 'Book it in the 24FastGo app.', features: ['Track the trip live'] },
};

/**
 * The modules switched on in production when this was written, in the app's
 * order. Shown until the live list arrives, and kept if it never does, so the
 * site does not fall back to services the app does not offer.
 */
export const FALLBACK_MODULES = [
  { id: 'bike-taxi', title: 'Bike Taxi', transportType: 'taxi' },
  { id: 'auto', title: 'Auto', transportType: 'taxi' },
  { id: 'taxi', title: 'Taxi', transportType: 'taxi' },
  { id: 'seven-seater', title: '7 Seater', transportType: 'taxi' },
  { id: 'parcel', title: 'Parcel Delivery', transportType: 'delivery' },
  { id: 'mini-truck', title: 'Mini Truck', transportType: 'delivery' },
  { id: 'pickup', title: 'Pickup', transportType: 'delivery' },
  { id: 'packers-movers', title: 'Packers & Movers', transportType: 'delivery' },
];

export const describe = (module) => {
  const kind = artKey(module.title, module.transportType);
  const goods = String(module.transportType).toLowerCase() === 'delivery';
  const copy = COPY[kind] || GENERIC[goods ? 'goods' : 'ride'];
  return { ...module, kind, goods, ...copy };
};

/** Live modules, described and split into rides and goods. */
export const groupServices = (modules) => {
  const list = (modules?.length ? modules : FALLBACK_MODULES).map(describe);
  return {
    all: list,
    rides: list.filter((s) => !s.goods),
    goods: list.filter((s) => s.goods),
  };
};
