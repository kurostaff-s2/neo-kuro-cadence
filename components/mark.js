export function Mark({ className = "mark" }) {
  return (
    <img className={className} src="/kuro-mark.png" alt="Kuro" width={2348} height={994} />
  );
}

export function Tagline({ className = "tagline" }) {
  return <p className={className}>Break The Meta</p>;
}

export function Lockup() {
  return (
    <div className="lockup">
      <Mark />
      <Tagline />
    </div>
  );
}
