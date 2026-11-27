/** Picks a drawing from a module's name, falling back on its transport type. */
export const artKey = (name = '', transportType = '') => {
  const n = String(name).toLowerCase();
  if (/bike|moto|scoot/.test(n)) return 'bike';
  if (/e-?rick|auto|rickshaw/.test(n)) return 'auto';
  if (/seven|7|suv|mpv|xl/.test(n)) return 'seven';
  if (/pack|mover|shift/.test(n)) return 'movers';
  if (/mini|truck|tempo/.test(n)) return 'minitruck';
  if (/pickup|pick-up/.test(n)) return 'pickup';
  if (/parcel|courier|deliver|send/.test(n)) return 'parcel';
  return String(transportType).toLowerCase() === 'delivery' ? 'parcel' : 'taxi';
};
