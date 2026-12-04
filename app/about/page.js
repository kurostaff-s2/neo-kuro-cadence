import Link from "next/link";

export const metadata = {
  title: "About",
  description: "Hardware and system integration. A system cut to the work, and someone technical on the other end for as long as it is in service.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="about-head">
        <div className="container">
          <h1 className="display" id="about-head"><span>Cut to</span><span>the <span className="hot">work</span>.</span></h1>
          <p className="lead">Kuro Cadence was founded on two aims. They have not been replaced by a slogan.</p>
        </div>
      </section>
      <section aria-labelledby="aims-head">
        <div className="container">
          <h2 className="visually-hidden" id="aims-head">Two aims</h2>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">1</span>
              <h3>A system for the work</h3>
              <p className="record__line">Current where the work needs it, and a price the work can carry. Bring a stack up to date, or start from a current one. It does not have to be a PC.</p>
            </li>
            <li className="record__row">
              <span className="record__no">2</span>
              <h3>Someone still there</h3>
              <p className="record__line">When the system sulks, a person who understands it answers. Support is part of the integration, for as long as it is in service.</p>
            </li>
          </ol>
          <div className="prose follow">
            <p>We work with government desks, private companies, universities, research rooms, editors, animators, players, and the people who compete for a living. Hardware, the integration around it, and the technology that has to live there.</p>
            <p>The systems are assembled with care, run until they behave, and built to stay. If that is the brief, you are in the right house.</p>
            <p>The work shows up as <a href="https://kurogaming.com">Kuro Gaming</a>, <a href="https://renderedge.in">RenderEdge</a>, and Rebellion. The company behind them is this one.</p>
          </div>
          <div className="hero__actions actions">
            <Link className="btn btn--primary" href="/contact">Open a brief</Link>
            <Link className="btn btn--secondary" href="/#record">The record</Link>
          </div>
        </div>
      </section>
    </>
  );
}
