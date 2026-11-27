/**
 * One illustration set for every service, drawn from the logo's own parts:
 * flat fills, no outlines, the yellow bar as each vehicle's headlight, and
 * every vehicle facing right - the way the mark moves.
 *
 * All share a 200x120 box with the ground at y=112, so they line up on a road.
 * Colours come from CSS variables (see ui/ui.css), so one drawing works on
 * navy and on paper:
 *   --art-body  --art-glass  --art-accent  --art-tyre  --art-hub
 *
 * Wheels sit in their own `.art-spin` group so hover can turn them.
 */

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} 98)`}>
      <g className="art-spin">
        <circle r="14" className="art-tyre" />
        <circle r="5" className="art-hub" />
        <rect x="-1.5" y="-12" width="3" height="6" className="art-hub" />
      </g>
    </g>
  );
}

/** The logo's bar, small: a headlight, or a speed mark. */
const Bar = ({ x, y, w = 12, h = 7 }) => (
  <path className="art-accent" d={`M${x} ${y}h${w}l-${(h * 0.203).toFixed(1)} ${h}h-${w}z`} />
);

const BikeTaxi = () => (
  <>
    <path className="art-body" d="M30 92C30 70 44 62 64 62H98L104 84H72L66 92Z" />
    <rect className="art-glass" x="48" y="54" width="50" height="8" rx="4" />
    <rect className="art-body" x="70" y="84" width="62" height="8" />
    <path className="art-body" d="M126 92L144 34H154L136 92Z" />
    <rect className="art-body" x="140" y="28" width="26" height="6" />
    <path className="art-body" d="M132 86A19 19 0 0 1 168 86H160A11 11 0 0 0 140 86Z" />
    <Bar x={158} y={40} w={14} h={8} />
    <Wheel x={52} />
    <Wheel x={150} />
  </>
);

const Auto = () => (
  <>
    <path className="art-body" d="M24 92V62H142L170 74Q180 78 180 92Z" />
    <path className="art-accent" d="M24 38Q24 22 40 22H132Q154 22 164 44L166 50H24Z" />
    <rect className="art-glass" x="32" y="50" width="54" height="12" />
    <rect className="art-glass" x="92" y="50" width="52" height="12" />
    <rect className="art-body" x="24" y="50" width="8" height="12" />
    <rect className="art-body" x="86" y="50" width="6" height="12" />
    <path className="art-glass" d="M148 50H166L172 66H148Z" />
    <Bar x={172} y={74} w={10} h={7} />
    <Wheel x={58} />
    <Wheel x={154} />
  </>
);

const Taxi = () => (
  <>
    <path className="art-body" d="M14 92V78Q14 70 24 69L56 64L80 44H128L156 64L182 68Q190 70 190 80V92Z" />
    <path className="art-glass" d="M86 50H104V64H68Z" />
    <path className="art-glass" d="M110 50H126L146 64H110Z" />
    <rect className="art-accent" x="94" y="34" width="24" height="9" />
    <Bar x={176} y={72} w={12} h={7} />
    <Wheel x={50} />
    <Wheel x={152} />
  </>
);

const SevenSeater = () => (
  <>
    <path className="art-body" d="M12 92V50Q12 34 30 34H140L170 60L186 64Q192 66 192 76V92Z" />
    <rect className="art-glass" x="22" y="42" width="36" height="16" />
    <rect className="art-glass" x="64" y="42" width="36" height="16" />
    <path className="art-glass" d="M106 42H136L156 58H106Z" />
    <Bar x={178} y={68} w={12} h={7} />
    <Wheel x={50} />
    <Wheel x={156} />
  </>
);

const Parcel = () => (
  <>
    <Bar x={22} y={46} w={36} h={10} />
    <path className="art-body" d="M30 66h28l-2 10h-28z" />
    <path className="art-body" d="M18 86h40l-2 10h-40z" />
    <rect className="art-body" x="68" y="34" width="86" height="78" />
    <rect className="art-glass" x="68" y="34" width="86" height="8" />
    <rect className="art-accent" x="102" y="34" width="18" height="78" />
    <rect className="art-glass" x="128" y="86" width="20" height="16" />
  </>
);

const MiniTruck = () => (
  <>
    <rect className="art-body" x="10" y="48" width="112" height="40" />
    <rect className="art-glass" x="10" y="58" width="112" height="4" />
    <rect className="art-glass" x="10" y="70" width="112" height="4" />
    <rect className="art-body" x="10" y="86" width="176" height="6" />
    <path className="art-body" d="M126 92V44Q126 36 134 36H156L180 62Q188 64 188 74V92Z" />
    <path className="art-glass" d="M134 44H154L170 62H134Z" />
    <Bar x={178} y={68} w={10} h={7} />
    <Wheel x={48} />
    <Wheel x={152} />
  </>
);

const Pickup = () => (
  <>
    <rect className="art-accent" x="24" y="42" width="44" height="24" />
    <rect className="art-glass" x="40" y="42" width="10" height="24" />
    <path className="art-body" d="M10 92V66H96V46Q96 36 106 36H142L164 60L184 64Q192 66 192 76V92Z" />
    <path className="art-glass" d="M104 44H140L156 60H104Z" />
    <Bar x={178} y={68} w={12} h={7} />
    <Wheel x={46} />
    <Wheel x={156} />
  </>
);

const PackersMovers = () => (
  <>
    <rect className="art-body" x="28" y="64" width="60" height="48" />
    <rect className="art-accent" x="52" y="64" width="12" height="48" />
    <rect className="art-body" x="94" y="78" width="48" height="34" />
    <rect className="art-accent" x="113" y="78" width="10" height="34" />
    <rect className="art-body" x="44" y="22" width="48" height="38" />
    <rect className="art-glass" x="44" y="22" width="48" height="6" />
    <rect className="art-accent" x="63" y="22" width="10" height="38" />
    <Bar x={150} y={94} w={34} h={10} />
  </>
);

const ART = {
  bike: BikeTaxi,
  auto: Auto,
  taxi: Taxi,
  seven: SevenSeater,
  parcel: Parcel,
  minitruck: MiniTruck,
  pickup: Pickup,
  movers: PackersMovers,
};

export default function ServiceArt({ kind = 'taxi', className = '', title }) {
  const Drawing = ART[kind] || Taxi;
  return (
    <svg
      viewBox="0 0 200 120"
      className={`fg-art ${className}`.trim()}
      role={title ? 'img' : undefined}
      aria-label={title || undefined}
      aria-hidden={title ? undefined : 'true'}
      focusable="false"
    >
      <Drawing />
    </svg>
  );
}
