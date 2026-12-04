export function Mark({ className = "mark" }) {
  return (
    <img className={className} src="/kuro-mark.png" alt="Kuro" width={2348} height={994} />
  );
}

export function Lockup() {
  return (
    <div className="lockup">
      <Mark />
      <p className="tagline">Break The Meta</p>
    </div>
  );
}
