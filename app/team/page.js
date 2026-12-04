import Link from "next/link";
import { Lockup } from "../../components/mark";

export const metadata = {
  title: "Team",
  description: "A short bench. Head of operations, CTO, and founder. Portraits can wait. The systems are the crowd.",
  alternates: { canonical: "/team" },
};

export default function TeamPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="team-head">
        <div className="container">
          <Lockup />
          <h1 className="display" id="team-head"><span>A short</span><span className="hot">bench.</span></h1>
          <p className="lead">A small group that wanted the work to be inventive and still simple. Portraits can wait. The systems are the crowd.</p>
        </div>
      </section>
      <section aria-labelledby="seats-head">
        <div className="container">
          <h2 className="visually-hidden" id="seats-head">The core</h2>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">1</span>
              <h3>Head of operations</h3>
              <p className="record__line">Dedication that makes a veteran marathon look like a lap. The bench stays clear. The door gets locked.</p>
            </li>
            <li className="record__row">
              <span className="record__no">2</span>
              <h3>CTO</h3>
              <p className="record__line">The technology stays current. The retort still lands.</p>
            </li>
            <li className="record__row">
              <span className="record__no">3</span>
              <h3>Founder</h3>
              <p className="record__line">Eccentric, and not as a costume. The company is what that eccentricity shipped.</p>
            </li>
          </ol>
          <div className="hero__actions actions">
            <Link className="btn btn--primary" href="/contact">Make contact</Link>
            <Link className="btn btn--secondary" href="/careers">Careers</Link>
          </div>
        </div>
      </section>
    </>
  );
}
