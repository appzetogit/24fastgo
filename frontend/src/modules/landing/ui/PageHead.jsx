import BrandMark from '../brand/BrandMark';
import ServiceArt from './ServiceArt';

/**
 * The opening band of an inner page: navy, the title on the left, and a
 * drawing standing on a white road that runs out to the right edge - the same
 * picture as the home page, at page size.
 *
 * art: a ServiceArt kind ('taxi', 'parcel', ...) or 'mark' for the F.
 */
export default function PageHead({ id, title, lede, art = 'mark', children }) {
  return (
    <header className="fg-pagehead fg-on-navy" aria-labelledby={id}>
      <div className="container">
        <div className="fg-pagehead__grid">
          <div className="fg-pagehead__text">
            <h1 id={id} className="fg-display fg-pagehead__title">{title}</h1>
            {lede && <p className="fg-lede">{lede}</p>}
            {children && <div className="fg-pagehead__actions">{children}</div>}
          </div>
          <div className="fg-pagehead__art" aria-hidden="true">
            {art === 'mark' ? <BrandMark /> : <ServiceArt kind={art} />}
          </div>
        </div>
      </div>
      <div className="fg-pagehead__road" aria-hidden="true" />
    </header>
  );
}
