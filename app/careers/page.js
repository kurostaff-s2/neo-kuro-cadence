import { Lockup } from "../../components/mark";

export const metadata = {
  title: "Careers",
  description: "Kuro Cadence hires people pulled toward hardware, integration, and technology. Equal opportunity, a safe room, Hyderabad. Send a resume to careers@kurocadence.com.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="careers-head">
        <div className="container">
          <Lockup />
          <h1 className="display" id="careers-head"><span>Hardware and</span><span className="hot">technology.</span></h1>
          <p className="lead">We keep looking for people pulled toward hardware, integration, and technology. Equal opportunity. A safe room. A creative one.</p>
        </div>
      </section>
      <section aria-labelledby="door-head">
        <div className="container">
          <h2 id="door-head">The email is the door.</h2>
          <p className="lead follow">The desk is in Hyderabad. There is no portal. Send a resume and a plain note on why this place.</p>
          <p className="lead"><a href="mailto:careers@kurocadence.com">careers@kurocadence.com</a></p>
          <ol className="record follow">
            <li className="record__row">
              <span className="record__no">01</span>
              <h3>Stay with it</h3>
              <p className="record__line">You can sit with a build until it is actually finished.</p>
            </li>
            <li className="record__row">
              <span className="record__no">02</span>
              <h3>Talk straight</h3>
              <p className="record__line">You can speak to a client without a script.</p>
            </li>
            <li className="record__row">
              <span className="record__no">03</span>
              <h3>Finish</h3>
              <p className="record__line">You write, you design, or you run the desk. Pep talks are not the product.</p>
            </li>
          </ol>
        </div>
      </section>
    </>
  );
}
