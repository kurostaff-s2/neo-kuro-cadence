import Link from "next/link";

function Callouts() {
  return (
    <div className="callouts" aria-hidden="true">
      <div className="callout" data-anchor="fan">
        <span className="callout__dot" />
        <span className="callout__leader" />
        <span className="callout__note"><span>The shell</span><b>Hardware</b></span>
      </div>
      <div className="callout callout--found" data-anchor="gpu">
        <span className="callout__dot" />
        <span className="callout__leader" />
        <span className="callout__note"><span>The live part</span><b>Marked red</b></span>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <section className="hero" id="top" aria-labelledby="hero-head">
        <div className="hero__stage">
          <div className="hero__still" aria-hidden="true" />
          <canvas className="hero__cloud" data-cloud="hero" aria-hidden="true" />
          <Callouts />
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <h1 className="display" id="hero-head"><span className="reveal">Build the</span><span className="reveal hot">system.</span></h1>
            <p className="lead">Hardware, the system around it, and the technology that has to live there. Hyderabad. Someone still picks up.</p>
            <div className="hero__actions">
              <Link className="btn btn--primary" href="/contact">Open a brief</Link>
              <a className="btn btn--secondary" href="#record">The record</a>
            </div>
            <dl className="readout ticks">
              <div><dt>City</dt><dd className="num">Hyderabad</dd></div>
              <div><dt>Desk</dt><dd className="num">Mon–Sat</dd></div>
              <div><dt>Line</dt><dd className="num">965 299 1916</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section id="record" aria-labelledby="record-head">
        <div className="container">
          <div className="section-head">
            <h2 id="record-head">Five rules.</h2>
            <p className="lead">Short enough to say out loud. Long enough to integrate a system by.</p>
          </div>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">1</span>
              <h3>Name the job</h3>
              <p className="record__line">A room is not a floor, and a lab is not a product line. The spec follows the work.</p>
            </li>
            <li className="record__row">
              <span className="record__no">2</span>
              <h3>Integrate it here</h3>
              <p className="record__line">Hardware and the system around it are run until they behave, and only then sent out.</p>
            </li>
            <li className="record__row">
              <span className="record__no">3</span>
              <h3>Price the work</h3>
              <p className="record__line">Put the money where the job is heavy. Leave the rest plain.</p>
            </li>
            <li className="record__row">
              <span className="record__no">4</span>
              <h3>Stay on the line</h3>
              <p className="record__line">The same people who integrated it still answer when it misbehaves.</p>
            </li>
            <li className="record__row">
              <span className="record__no">5</span>
              <h3>Keep the stack current</h3>
              <p className="record__line">Bring what already runs up to date, or start from a current one. It does not have to be a PC.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="side" id="side" aria-labelledby="side-head">
        <div className="container">
          <div className="section-head">
            <h2 id="side-head">Hold it still.</h2>
            <p className="lead">One system, scanned. Red points mark the part doing the heavy work. The work itself is wider than the box.</p>
          </div>
          <div className="side__grid">
            <figure className="scan ticks">
              <div className="scan__view">
                <canvas data-cloud="profile" aria-label="A point scan of a system. Red points mark the part that does the heavy work." />
                <Callouts />
              </div>
              <figcaption><span>A system, scanned as points</span><span>Hyderabad</span></figcaption>
            </figure>
            <div>
              <h3>Who it is for</h3>
              <dl className="facts">
                <div><dt>Rooms</dt><dd>Offices, campuses, labs</dd></div>
                <div><dt>Floors</dt><dd>Venues, and the kit around them</dd></div>
                <div><dt>Supply</dt><dd>Makers who want the work integrated</dd></div>
                <div><dt>Trade</dt><dd>Distributors and brand partners</dd></div>
                <div><dt>Signal</dt><dd>Agencies telling the work straight</dd></div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section id="houses" aria-labelledby="houses-head">
        <div className="container">
          <div className="section-head">
            <h2 id="houses-head">Three tempos.</h2>
            <p className="lead">One company. Hardware and system integration, under three names.</p>
          </div>
          <ol className="record">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Kuro Gaming</h3>
              <p className="record__line">Rigs, parts, and the shop. <a href="https://kurogaming.com">kurogaming.com</a></p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>RenderEdge</h3>
              <p className="record__line">Workstations, labs, and offices that cannot guess. <a href="https://renderedge.in">renderedge.in</a></p>
            </li>
            <li className="record__row">
              <span className="record__no">03</span>
              <h3>Rebellion</h3>
              <p className="record__line">Café floors, and nights built for competition.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="creed" aria-labelledby="creed-head">
        <div className="container">
          <h2 className="display creed__head" id="creed-head"><span>No generic box.</span><span>No mystery part.</span><span>No vanishing act.</span></h2>
        </div>
      </section>

      <section className="close" aria-labelledby="close-head">
        <div className="container">
          <h2 className="display close__head" id="close-head"><span>Bring the job.</span></h2>
          <div className="band">
            <p>Tell us what has to work together. A current stack, or the one you already run.</p>
            <Link className="btn btn--onred" href="/contact">Open a brief</Link>
          </div>
        </div>
      </section>
    </>
  );
}
