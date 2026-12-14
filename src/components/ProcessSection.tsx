import { HOW_WE_WORK_STEPS } from '@/data/services';

export default function ProcessSection() {
  return (
    <section className="section process-band" id="process">
      <div className="wrap reveal">
        <div className="section-top">
          <div>
            <div className="section-kicker">05 — HOW WE WORK</div>
            <h2>
              Five clear stages from
              <br />
              <em>enquiry to delivery.</em>
            </h2>
          </div>
          <p>
            Every commercial run and signage order follows a structured workflow with quality checked
            at every stage.
          </p>
        </div>

        <ol className="process-grid">
          {HOW_WE_WORK_STEPS.map((item) => (
            <li key={item.step} className="process-card">
              <span className="process-step">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
