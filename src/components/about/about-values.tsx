import Image from "next/image";
import { aboutValues } from "../../lib/aboutus-data";
import { PlaneIcon } from "../home/home-icons";

export function AboutValues() {
  return (
    <section className="about-values" id="about-values">
      <div className="about-values__shell">
        <p className="about-values__eyebrow">
          <PlaneIcon className="about-values__eyebrow-icon" />
          What Drives Us Every Day
        </p>
        <div className="about-values__list">
          {aboutValues.map((value, index) => (
            <article
              className={`about-values__item ${index % 2 ? "about-values__item--right" : ""}`}
              key={value.title}
            >
              <div className="about-values__image">
                <Image
                  src={value.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 140px, (max-width: 1199px) 180px, 220px"
                />
                <span>{index + 1}</span>
              </div>
              <div className="about-values__copy">
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
