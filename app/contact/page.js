import BriefForm from "../../components/brief-form";
import { Lockup } from "../../components/mark";

export const metadata = {
  title: "Make contact",
  description: "Hardware, system integration, and the technology around them. Hyderabad. Mon–Fri 8:30–18:00 and Sat 9:30–15:00 IST.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="ledge" aria-labelledby="contact-head">
        <div className="container">
          <Lockup />
          <h1 className="display" id="contact-head"><span>Make</span><span className="hot">contact.</span></h1>
          <p className="lead">Hardware, system integration, and the technology around them. Suppliers, distributors, brand partners, and agencies use the same form. Mon–Fri 8:30–18:00 IST. Saturday 9:30–15:00.</p>
          <div className="desk">
            <p><span>Phone</span><a href="tel:+919346892312">+91 93468 92312</a></p>
            <p><span>WhatsApp</span><a href="https://api.whatsapp.com/send?phone=919346892312&text=Hello!%20I%20have%20a%20query%20on%20Kuro%20Cadence">Same number</a></p>
            <p><span>LinkedIn</span><a href="https://www.linkedin.com/company/kuro-cadence">Kuro Cadence</a></p>
          </div>
        </div>
      </section>
      <section aria-labelledby="form-head">
        <div className="container">
          <h2 className="visually-hidden" id="form-head">The note</h2>
          <BriefForm />
          <div className="routes">
            <h2>Other desks.</h2>
            <ol className="record">
              <li className="record__row">
                <span className="record__no">01</span>
                <h3>The desk</h3>
                <p className="record__line"><a href="mailto:info@kurocadence.com">info@kurocadence.com</a></p>
              </li>
              <li className="record__row">
                <span className="record__no">02</span>
                <h3>A system</h3>
                <p className="record__line"><a href="mailto:sales@kurocadence.com">sales@kurocadence.com</a></p>
              </li>
              <li className="record__row">
                <span className="record__no">03</span>
                <h3>Trade</h3>
                <p className="record__line">Supply, distribution, brands, and agencies. <a href="mailto:corporate@kurocadence.com">corporate@kurocadence.com</a></p>
              </li>
              <li className="record__row">
                <span className="record__no">04</span>
                <h3>Press</h3>
                <p className="record__line"><a href="mailto:media@kurocadence.com">media@kurocadence.com</a></p>
              </li>
              <li className="record__row">
                <span className="record__no">05</span>
                <h3>Careers</h3>
                <p className="record__line"><a href="mailto:careers@kurocadence.com">careers@kurocadence.com</a></p>
              </li>
            </ol>
          </div>
          <div className="visit">
            <h2>Walk in.</h2>
            <p>4th floor, Ayyappa Society Main Road, Madhapur, Hyderabad 500081. Come for the hardware. Write first if the system is a strange one.</p>
          </div>
        </div>
      </section>
    </>
  );
}
