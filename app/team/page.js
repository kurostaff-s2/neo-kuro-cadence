import Link from "next/link";
import { Tagline } from "../../components/mark";

export const metadata = {
  title: "Team",
  description: "A short bench in Hyderabad. Head of operations, CTO, founder, and the integration floor behind the systems.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="team-head">
        <div className="container">
          <Tagline className="tagline ledge__tag" />
          <h1 className="display" id="team-head"><span>A short</span><span className="hot">bench.</span></h1>
          <p className="lead">A compact team in Madhapur that wanted hardware work to be inventive, accountable, and still simple. Portraits can wait. The systems in service are the crowd.</p>
        </div>
      </section>
      <section aria-labelledby="seats-head">
        <div className="container">
          <h2 className="visually-hidden" id="seats-head">The core</h2>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Head of operations</h3>
              <p className="record__line">Runs procurement, vendor timelines, inventory discipline, and bench scheduling with dedication that makes a marathon look like a warm-up lap. Keeps parts traceable, commitments honest, the bench clear, and the door locked at the end of the night.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>CTO</h3>
              <p className="record__line">Owns system architecture, thermal and firmware standards, diagnostics, and internal tooling. Keeps the technology genuinely current—and delivers a sharp technical retort whenever a lazy shortcut is proposed.</p>
            </li>
            <li className="record__row">
              <span className="record__no">03</span>
              <h3>Founder</h3>
              <p className="record__line">Eccentric, and not as a costume. Built Kuro Cadence on the insistence that strong engineering, physical craft, and refusal of generic defaults belong in the same room.</p>
            </li>
          </ol>
          <div className="prose follow">
            <p>Around the core works a hands-on bench of integration technicians, diagnostic specialists, and field support engineers. Every system passes through the same team from component check-in to final burn-in—never handed off to anonymous third-party assemblers between quote and delivery.</p>
          </div>
          <div className="hero__actions actions">
            <Link className="btn btn--primary" href="/contact">Make contact</Link>
            <Link className="btn btn--secondary" href="/careers">Careers</Link>
          </div>
        </div>
      </section>
    </>
  );
}
