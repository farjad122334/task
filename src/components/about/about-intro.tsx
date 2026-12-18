import { aboutIntro } from "../../lib/aboutus-data";

export function AboutIntro() {
  return (
    <div className="intro-track about-intro-track">
      <div className="intro-track__content">
        <section className="hero about-intro" id="about">
          <div className="hero__image" aria-hidden="true" />
          <div className="hero__content">
            <h1>{aboutIntro.heading}</h1>
            <p>
              <strong>3QNEXTGEN</strong> {aboutIntro.lead}
            </p>
          </div>
          <section className="about-intro__focus" aria-label="Areas of focus">
            {aboutIntro.focusAreas.map(([title, description]) => (
              <div className="about-intro__focus-item" key={title}>
                <strong>{title}</strong>
                <span>{description}</span>
              </div>
            ))}
          </section>
        </section>
      </div>
    </div>
  );
}
