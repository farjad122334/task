import Image from "next/image";
import { ArrowIcon } from "../ui/arrow-icon";
import { audiences, differences } from "../../lib/home-data";
import { PlaneIcon } from "./home-icons";

export function WhoWeServe() {
  return (
    <section className="section audiences" id="who-we-serve">
      <div className="section-shell">
        <div className="section-heading section-heading--center">
          <p className="audiences__eyebrow"><PlaneIcon className="audiences__eyebrow-icon" />Who We Serve</p>
          <h2>Global Industrial Supply &amp; Trade Network</h2>
          <p><strong>3QNEXTGEN</strong> supports businesses involved in international industrial supply, freight movement, and bulk product distribution, with a secondary focus on auto spare parts sourcing and delivery across the Middle East and global markets.</p>
        </div>
        <div className="audience-grid">
          {audiences.map((audience, index) => (
            <article className="audience-card" key={audience.title}>
              <div className="audience-card__image"><Image src={audience.image} alt="" fill sizes="(max-width: 640px) 90vw, (max-width: 1000px) 44vw, 24vw" /><div className="audience-card__shade" /><span className="audience-card__number">0{index + 1} <span>— / —</span></span></div>
              <div className="audience-card__copy"><h3>{audience.title}</h3><p>{audience.description}</p><a className="audience-card__link" href="#contact" aria-label={`Learn how we serve ${audience.title}`}><ArrowIcon diagonal /></a></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Difference() {
  return (
    <section className="section difference" id="difference">
      <div className="section-shell">
        <div className="section-heading section-heading--center difference__heading">
          <p className="difference__eyebrow"><PlaneIcon className="difference__eyebrow-icon" /><span className="difference__eyebrow-text">The <span className="difference__brand">3QNEXTGEN</span> Difference</span></p>
          <h2 className="difference__tagline">Trade with Confidence. Ship with Certainty.</h2>
        </div>
        <div className="difference-grid">
          {differences.map((item, index) => (
            <article className="difference-card" key={item.title}>
              <div className="difference-card__image"><Image src={item.image} alt="" fill sizes="(max-width: 700px) 90vw, (max-width: 1000px) 44vw, 23vw" /><span className="difference-card__number"><span className="difference-card__number-prefix">0</span>{index + 1}</span></div>
              <div className="difference-card__copy"><h3>{item.title}</h3><p>{item.description}</p></div>
            </article>
          ))}
        </div>
        <div className="difference__action"><a className="button button--outline" href="#contact">Start Your First Order <ArrowIcon /></a></div>
      </div>
    </section>
  );
}
