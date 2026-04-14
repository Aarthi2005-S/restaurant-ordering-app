import "./About.css";

// Founder bios are sample copy — swap names and text anytime.
const FOUNDERS = [
  {
    name: "Khalid Rahman",
    role: "Co-founder & Kitchen lead",
    text: "Grew up between Dammam and Chennai. Wanted mandhi that tastes like home, without flying halfway across the map.",
  },
  {
    name: "Ananya Krishnan",
    role: "Co-founder & Operations",
    text: "Runs the floor and the numbers. Makes sure every branch feels the same — quick, clean, and welcoming.",
  },
];

export function About() {
  return (
    <div className="about page-pad">
      <header className="about__head">
        <h1 className="about__title">About Street Arabiya</h1>
        <p className="about__intro">
          We started as a single counter serving chicken mandhi and late-night shawarma rolls. Today we’re a growing
          chain across Tamil Nadu — same recipes, bigger grills, and the same stubborn focus on flavour.
        </p>
      </header>

      <section className="about__section">
        <h2 className="about__h2">Our story</h2>
        <p>
          Street Arabiya began when two friends — one from the Gulf, one from South India — kept complaining that
          “Arabic food” in malls tasted flat. We borrowed family recipes, argued over spice levels for weeks, and
          opened a tiny kitchen with one rice pot and a vertical broiler.
        </p>
        <p>
          Word spread. Queues formed. We added BBQ platters, kunafa, and fresh juices so families could sit down for
          a full meal. The “Indian twist” is simple: we’re not afraid of heat, tang, and bold sides — it’s still
          authentic technique, just tuned for local palates.
        </p>
      </section>

      <section className="about__section">
        <h2 className="about__h2">Founders</h2>
        <div className="about__cards">
          {FOUNDERS.map((f) => (
            <article key={f.name} className="about__card">
              <div className="about__avatar" aria-hidden>
                {f.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </div>
              <h3 className="about__name">{f.name}</h3>
              <p className="about__role">{f.role}</p>
              <p className="about__text">{f.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="about__banner">
        <span className="about__banner-icon" aria-hidden>
          ✦
        </span>
        <p>
          <strong>Mission:</strong> Honest Arabic comfort food — fast enough for a lunch break, special enough for a
          family dinner.
        </p>
      </section>
    </div>
  );
}
