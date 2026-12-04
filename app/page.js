import Link from "next/link";
import { Lockup } from "../components/mark";

export default function HomePage() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-head">
        <div className="hero__stage">
          <div className="hero__still" aria-hidden="true" />
          <canvas className="hero__cloud" data-cloud="hero" aria-hidden="true" />
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <Lockup />
            <h1 className="display" id="hero-head"><span className="reveal">Hardware,</span><span className="reveal hot">integrated.</span></h1>
            <p className="lead">Hardware, the system around it, and the technology that has to live there. Hyderabad. Someone still picks up.</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" href="/contact">Make contact</Link>
              <a className="btn btn--secondary" href="#technology">The technology</a>
            </div>
            <dl className="readout ticks">
              <div><dt>City</dt><dd className="num">Hyderabad</dd></div>
              <div><dt>Desk</dt><dd className="num">Mon–Sat</dd></div>
              <div><dt>Line</dt><dd className="num">93468 92312</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="technology" aria-labelledby="technology-head">
        <div className="container">
          <div className="section-head">
            <h2 id="technology-head">The technology.</h2>
            <p className="lead">Hold the hardware, make it one system, and keep the technology current.</p>
          </div>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Hold the hardware.</h3>
              <p className="record__line">Physical, and part of the system.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>Integrate it.</h3>
              <p className="record__line">The relation that makes the hardware one system.</p>
            </li>
            <li className="record__row">
              <span className="record__no">03</span>
              <h3>Keep it current.</h3>
              <p className="record__line">The technology has to live there.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="hardware" aria-labelledby="hardware-head">
        <div className="container">
          <div className="section-head">
            <h2 id="hardware-head">The hardware.</h2>
            <p className="lead">A board and a trace. The thing itself.</p>
          </div>
          <div className="plates">
            <figure className="plate">
              <img src="/photos/canoscan-5600f-pcb.jpg" alt="A printed circuit board with connectors, capacitors, and integrated circuits." />
            </figure>
            <figure className="plate">
              <img src="/photos/stripline-pcb-filter.jpg" alt="Copper traces and rows of vias on a circuit board." />
            </figure>
          </div>
        </div>
      </section>

      <section className="creed" aria-labelledby="creed-head">
        <div className="container">
          <h2 className="display creed__head" id="creed-head"><span>No generic box.</span><span>No mystery part.</span><span>No vanishing act.</span></h2>
        </div>
      </section>

      <section className="close" aria-labelledby="close-head">
        <div className="container">
          <h2 className="display close__head" id="close-head"><span>Technology,</span><span>here.</span></h2>
          <p className="lead">The hardware is in Hyderabad, and someone still picks up.</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" href="/contact">Make contact</Link>
          </div>
        </div>
      </section>
    </>
  );
}
