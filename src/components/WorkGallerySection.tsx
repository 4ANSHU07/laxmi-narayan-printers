import { THREE_PILLAR_OWNERS } from '@/data/services';

export default function WorkGallerySection() {
  return (
    <section className="section hall-band" id="gallery">
      <div className="wrap reveal">
        <div className="section-top">
          <div>
            <div className="section-kicker">02 — HALL OF FAME · THE THREE PILLARS</div>
            <h2>
              Three pillars behind
              <br />
              <em>Laxmi Narayan Printers.</em>
            </h2>
          </div>
          <p>
            Guided by three partners overseeing pre-press, production, and client delivery from our
            Kalyanpur press.
          </p>
        </div>

        <div className="hall-pillars-grid">
          {THREE_PILLAR_OWNERS.map((owner) => (
            <article key={owner.id} className="hall-pillar-card">
              <span className="hall-pillar-index">{owner.pillarNumber}</span>

              <div className="hall-portrait-frame" aria-hidden="true">
                <span>[Owner Photo]</span>
              </div>

              <div className="hall-pillar-copy">
                <h3>{owner.namePlaceholder}</h3>
                <span className="hall-pillar-role">{owner.rolePlaceholder}</span>
                <p>{owner.bioPlaceholder}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
