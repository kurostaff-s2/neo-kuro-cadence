import Link from "next/link";
import { Tagline } from "../../components/mark";

export const metadata = {
  title: "About",
  description: "Kuro Cadence was founded in Hyderabad on two aims: keep the technology current where it lives, and stay on the line for the life of the system. Break The Meta.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="about-head">
        <div className="container">
          <Tagline className="tagline ledge__tag" />
          <h1 className="display" id="about-head"><span>Hold the</span><span className="hot">hardware.</span></h1>
          <p className="lead">Kuro Cadence is a hardware and system integration house in Hyderabad. We started with a plain dissatisfaction: too much technology is sold by spec sheet, assembled in haste, and orphaned the week after delivery.</p>
        </div>
      </section>
      <section aria-labelledby="aims-head">
        <div className="container">
          <h2 className="visually-hidden" id="aims-head">Two aims</h2>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Keep it current</h3>
              <p className="record__line">Current technology, placed where the work actually happens. Whether that means upgrading bottlenecks inside a running facility or engineering a fresh build from scratch, the hardware follows the workload—and it does not have to be a PC.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>Stay on the line</h3>
              <p className="record__line">When a system misbehaves under deadline, you should not be routed through scripted call centres. The engineers who specified, wired, and burned in the build remain reachable for diagnostics, spares, and lifecycle upgrades for as long as the system stays in service.</p>
            </li>
          </ol>
          <div className="prose follow">
            <p>We work alongside research labs, universities, production studios, engineering teams, public venues, institutions, and competitive floors. Different rooms demand different tolerances—low acoustic floors for an edit suite, dust and thermal endurance for a packed multi-seat venue, documented bills of materials for institutional procurement—and all of them share the same bench discipline.</p>
            <p>We refuse mystery power supplies, undocumented shortcuts, and sealed boxes nobody can service two years later. Every component goes in with a reason, clean cable routing, verified thermals, and a clear path for future upgrades.</p>
            <p>Break The Meta is our shorthand for rejecting default industry habits: shipping generic configurations, hiding behind warranty fine print, and disappearing once the invoice clears. Assemble it with care. Run it until it behaves. Build it to stay.</p>
          </div>
          <div className="hero__actions actions">
            <Link className="btn btn--primary" href="/contact">Make contact</Link>
            <Link className="btn btn--secondary" href="/#technology">The technology</Link>
            <Link className="btn btn--secondary" href="/team">The bench</Link>
          </div>
        </div>
      </section>
    </>
  );
}
