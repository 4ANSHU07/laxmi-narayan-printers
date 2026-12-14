import { PLACEHOLDER_REVIEWS } from '@/data/services';

export default function ReviewsSection() {
  return (
    <section className="section reviews-band" id="reviews">
      <div className="wrap reveal">
        <div className="section-top">
          <div>
            <div className="section-kicker">06 — CUSTOMER REVIEWS</div>
            <h2>
              Feedback from businesses
              <br />
              <em>we print for.</em>
            </h2>
          </div>
          <p>
            Verified client testimonials will be published here once shared—no fabricated quotes or
            ratings.
          </p>
        </div>

        <div className="reviews-grid">
          {PLACEHOLDER_REVIEWS.map((item) => (
            <article key={item.id} className="review-card review-card--placeholder">
              <span className="review-placeholder-badge">{item.placeholderLabel}</span>
              <p className="review-placeholder-copy">{item.prompt}</p>
              <div className="review-placeholder-meta">
                <span>[Client Name] · [Business / Organisation]</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
