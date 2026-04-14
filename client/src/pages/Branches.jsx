import "./Branches.css";

const BRANCHES = [
  {
    city: "Coimbatore",
    address: "RS Puram — 142, Diwan Bahadur Road (sample address)",
    hours: "11:00 am – 11:00 pm",
    phone: "+91 98765 43210",
  },
  {
    city: "Trichy",
    address: "Thillai Nagar — near Main Bus Stand (sample address)",
    hours: "11:00 am – 10:30 pm",
    phone: "+91 98765 43211",
  },
  {
    city: "Erode",
    address: "EVN Road — opposite textile hub (sample address)",
    hours: "12:00 pm – 10:00 pm",
    phone: "+91 98765 43212",
  },
  {
    city: "Palakkad",
    address: "Olavakkode — highway-facing outlet (sample address)",
    hours: "11:30 am – 10:30 pm",
    phone: "+91 98765 43213",
  },
];

export function Branches() {
  return (
    <div className="branches page-pad-wide">
      <header className="branches__head">
        <h1 className="branches__title">Our branches</h1>
        <p className="branches__sub">Walk in, order from the table QR, or takeaway — same menu everywhere.</p>
      </header>

      <div className="branches__grid">
        {BRANCHES.map((b) => (
          <article key={b.city} className="branches__card">
            <h2 className="branches__city">{b.city}</h2>
            <p className="branches__addr">{b.address}</p>
            <p className="branches__row">
              <span className="branches__icon" aria-hidden>
                🕐
              </span>
              {b.hours}
            </p>
            <p className="branches__row">
              <span className="branches__icon" aria-hidden>
                📞
              </span>
              <a href={`tel:${b.phone.replace(/\s/g, "")}`}>{b.phone}</a>
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
