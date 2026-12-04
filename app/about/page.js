import Link from "next/link";
import { Lockup } from "../../components/mark";

export const metadata = {
  title: "About",
  description: "Hardware and system integration. Two aims, and someone technical on the line for as long as the system is in service. The line is Break The Meta.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="about-head">
        <div className="container">
          <Lockup />
          <h1 className="display" id="about-head"><span>Hold the</span><span className="hot">hardware.</span></h1>
          <p className="lead">Kuro Cadence was founded on two aims. The line is Break The Meta.</p>
        </div>
      </section>
      <section aria-labelledby="aims-head">
        <div className="container">
          <h2 className="visually-hidden" id="aims-head">Two aims</h2>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Keep it current</h3>
              <p className="record__line">Current technology, where it has to live. It does not have to be a PC.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>Stay on the line</h3>
              <p className="record__line">When the system sulks, a person who understands it answers. Support is part of the integration, for as long as it is in service.</p>
            </li>
          </ol>
          <div className="prose follow">
            <p>Hardware, the system around it, and the technology that has to live there.</p>
            <p>Assemble it with care. Run it until it behaves. Build it to stay.</p>
          </div>
          <div className="hero__actions actions">
            <Link className="btn btn--primary" href="/contact">Make contact</Link>
            <Link className="btn btn--secondary" href="/#technology">The technology</Link>
          </div>
        </div>
      </section>
    </>
  );
}
