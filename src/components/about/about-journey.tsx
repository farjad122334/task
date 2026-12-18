import { aboutJourney } from "../../lib/aboutus-data";
import { PlaneIcon } from "../home/home-icons";

export function AboutJourney() {
  return (
    <section className="about-journey" id="about-journey">
      <div className="about-journey__shell">
        <p className="about-journey__eyebrow">
          <PlaneIcon className="about-journey__eyebrow-icon" />
          Our Journey
        </p>
        <h2>From 2020 to Global Trade Movement</h2>
        <div className="about-journey__timeline">
          {aboutJourney.map((milestone) => (
            <article className="about-journey__milestone" key={milestone.year}>
              <div className="about-journey__year">{milestone.year}</div>
              <div className="about-journey__point" aria-hidden="true" />
              <h3>{milestone.title}</h3>
              <p>{milestone.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
