import Link from "next/link";
import { Tagline } from "../components/mark";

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
            <Tagline className="tagline ledge__tag" />
            <h1 className="display" id="hero-head"><span className="reveal">Hardware,</span><span className="reveal hot">integrated.</span></h1>
            <p className="lead">Custom hardware, the systems wired around it, and the technology that has to run in the room. Assembled, stress-tested, and supported directly from Hyderabad.</p>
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
            <p className="lead">Every build begins with physical constraints—power, heat, acoustics, space, and uptime—not a catalogue template.</p>
          </div>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Specify &amp; hold the hardware.</h3>
              <p className="record__line">We source and stock known-good parts—compute nodes, workstations, embedded controllers, displays, and networking—selected for sustained load and service life rather than generic bundling.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>Integrate the whole system.</h3>
              <p className="record__line">A machine is only half the job. We align power delivery, airflow, firmware, drivers, cabling, and room peripherals into a single coherent system before anything leaves the floor.</p>
            </li>
            <li className="record__row">
              <span className="record__no">03</span>
              <h3>Validate under real load.</h3>
              <p className="record__line">Every unit is assembled on our Hyderabad bench and run through continuous thermal, electrical, and stability checks until it holds specification without throttling or guesswork.</p>
            </li>
            <li className="record__row">
              <span className="record__no">04</span>
              <h3>Keep it current in service.</h3>
              <p className="record__line">Technology ages piece by piece, not all at once. We upgrade existing fleets in place, keep spares accountable, and stay on the line with your team for as long as the system runs.</p>
            </li>
          </ol>
        </div>
      </section>

      <section id="environments" aria-labelledby="environments-head">
        <div className="container">
          <div className="section-head">
            <h2 id="environments-head">Where it lives.</h2>
            <p className="lead">One engineering bench in Hyderabad, applied wherever dedicated hardware and dependable rooms matter.</p>
          </div>
          <ol className="pillars">
            <li className="pillar ticks">
              <span className="pillar__no">01 · WORKSTATIONS &amp; STUDIOS</span>
              <h3>Compute under load</h3>
              <p>Multi-GPU and high-core workstations, simulation nodes, and quiet editing rooms calibrated for multi-hour renders, engineering datasets, and tight acoustic ceilings.</p>
            </li>
            <li className="pillar ticks">
              <span className="pillar__no">02 · LABS &amp; INSTITUTIONS</span>
              <h3>Documented fleets</h3>
              <p>Repeatable deployments for research labs, universities, private offices, and public-sector desks requiring clear bills of materials, thermal margin, and direct technical accountability.</p>
            </li>
            <li className="pillar ticks">
              <span className="pillar__no">03 · MULTI-SEAT FLOORS</span>
              <h3>Rooms built for uptime</h3>
              <p>Coordinated multi-station layouts, low-latency peripherals, local networking, and floor infrastructure engineered to survive continuous daily traffic and competitive events.</p>
            </li>
            <li className="pillar ticks">
              <span className="pillar__no">04 · BESPOKE &amp; EMBEDDED</span>
              <h3>Beyond the standard box</h3>
              <p>Purpose-built enclosures, instrument rigs, display arrays, and non-PC hardware configurations tailored to the exact geometry and power budget of the site.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="side" id="architecture" aria-labelledby="side-head">
        <div className="container">
          <div className="section-head">
            <h2 id="side-head">Hold it still.</h2>
            <p className="lead">One architecture, scanned. Separate modules bound to a common spine, with the primary compute path marked in red.</p>
          </div>
          <div className="side__grid">
            <figure className="scan ticks">
              <div className="scan__view">
                <canvas data-cloud="profile" aria-label="A point scan of modular hardware mounted along a spine, with the active compute module marked in red." />
              </div>
              <figcaption><span>Modular spine scan</span><span>Hyderabad bench</span></figcaption>
            </figure>
            <div>
              <h3>How a build ships</h3>
              <dl className="facts">
                <div><dt>01 · Brief</dt><dd>Workload, room constraints, and budget stated plainly</dd></div>
                <div><dt>02 · Spec</dt><dd>Parts selected for thermal margin and serviceability</dd></div>
                <div><dt>03 · Bench</dt><dd>Wired, flashed, and burned-in under continuous load</dd></div>
                <div><dt>04 · Handover</dt><dd>Installed on site or shipped documented and ready</dd></div>
                <div><dt>05 · Support</dt><dd>Direct line to the builders—no scripts or ticket maze</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="hardware" aria-labelledby="hardware-head">
        <div className="container">
          <div className="section-head">
            <h2 id="hardware-head">The hardware.</h2>
            <p className="lead">Traces, power rails, and board-level discipline. What sits inside the enclosure decides whether a system lasts five years or five months.</p>
          </div>
          <div className="plates">
            <figure className="plate-card">
              <div className="plate">
                <img src="/photos/canoscan-5600f-pcb.jpg" alt="A printed circuit board with connectors, capacitors, and integrated circuits." />
              </div>
              <figcaption><strong>Power &amp; logic inspection</strong><span>Every rail, connector, and component accounted for before sign-off.</span></figcaption>
            </figure>
            <figure className="plate-card">
              <div className="plate">
                <img src="/photos/stripline-pcb-filter.jpg" alt="Copper traces and rows of vias on a circuit board." />
              </div>
              <figcaption><strong>Signal &amp; thermal paths</strong><span>Clean routing and physical clearance treated as non-negotiable engineering.</span></figcaption>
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
          <p className="lead">Bring the workload—a single specialized rig, an institutional rollout, a multi-seat room, or a supply line looking for a technical partner in Hyderabad.</p>
          <div className="hero__actions">
            <Link className="btn btn--primary" href="/contact">Make contact</Link>
            <Link className="btn btn--secondary" href="/about">About the house</Link>
          </div>
        </div>
      </section>
    </>
  );
}
