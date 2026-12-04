import Link from "next/link";

export default function NotFound() {
  return (
    <section className="ledge missing">
      <div className="container">
        <h1 className="display"><span>This one</span><span className="hot">left.</span></h1>
        <p className="lead">That page is not on this site.</p>
        <div className="hero__actions">
          <Link className="btn btn--primary" href="/">Back to the top</Link>
          <Link className="btn btn--secondary" href="/contact">Open a brief</Link>
        </div>
      </div>
    </section>
  );
}
