import { Tagline } from "../../components/mark";

export const metadata = {
  title: "Careers",
  description: "Kuro Cadence hires people pulled toward hardware, integration, and technology in Hyderabad. Equal opportunity, a safe room, and direct craft. Send a resume to careers@kurocadence.com.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="careers-head">
        <div className="container">
          <Tagline className="tagline ledge__tag" />
          <h1 className="display" id="careers-head"><span>Hardware and</span><span className="hot">technology.</span></h1>
          <p className="lead">We keep looking for people pulled toward physical hardware, clean integration, and practical systems software. Equal opportunity. A safe room to work, a creative one to think in.</p>
        </div>
      </section>
      <section aria-labelledby="door-head">
        <div className="container">
          <h2 id="door-head">The email is the door.</h2>
          <p className="lead follow">The bench is in Madhapur, Hyderabad. There is no automated portal and no keyword screening. Send a resume and a plain note on something you built, debugged, or kept running—and why this place fits.</p>
          <p className="lead"><a href="mailto:careers@kurocadence.com">careers@kurocadence.com</a></p>
          <ol className="record follow">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Stay with it</h3>
              <p className="record__line">You can sit with a stubborn build, thermal snag, or intermittent fault until you find the root cause rather than hiding it.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>Talk straight</h3>
              <p className="record__line">You can explain technical trade-offs to a client, a supplier, or a teammate clearly—without hiding behind buzzwords or a script.</p>
            </li>
            <li className="record__row">
              <span className="record__no">03</span>
              <h3>Finish clean</h3>
              <p className="record__line">You build hardware, write software, design spaces, or run operations. Quality is measured by what ships reliable—pep talks are not the product.</p>
            </li>
          </ol>
          <div className="follow">
            <h3 className="subhead">Tracks we keep open.</h3>
            <dl className="facts">
              <div><dt>Integration bench</dt><dd>Assembly, cable routing, thermal tuning, burn-in testing, and site installs</dd></div>
              <div><dt>Systems &amp; tooling</dt><dd>Internal software, diagnostics, inventory workflows, and web engineering</dd></div>
              <div><dt>Operations &amp; desk</dt><dd>Procurement, vendor coordination, client briefs, and warranty triage</dd></div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
