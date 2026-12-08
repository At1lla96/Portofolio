const items = [
  "7 projects shipped",
  "React · Node · PostgreSQL",
  "Booking systems",
  "Dashboards",
  "Landing pages",
  "Fixed price",
  "Code handover",
];

function Half() {
  return (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="whitespace-nowrap px-6 text-[clamp(1rem,2.1vw,1.6rem)] uppercase tracking-[-0.01em] text-ivory/85">
            {item}
          </span>
          <span aria-hidden="true" className="text-accent">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee overflow-hidden border-y border-line py-5"
      role="presentation"
      aria-hidden="true"
    >
      <div className="marquee-track">
        <Half />
        <Half />
      </div>
    </div>
  );
}
