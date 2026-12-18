import Image from "next/image";
import { ArrowIcon } from "../ui/arrow-icon";
import { regions } from "../../lib/home-data";
import { PlaneIcon } from "./home-icons";

export function GlobalOperations() {
  return (
    <section className="section global" id="global-operations">
      <div className="section-shell">
        <div className="section-heading global__heading">
          <p className="global__eyebrow"><PlaneIcon className="global__eyebrow-icon" />Global Operations</p>
          <h2>Our Global Reach <span>— 50+ Countries</span></h2>
        </div>
        <div className="global-feature">
          <Image src="/images/shipment.jpg" alt="Container ship carrying freight across the ocean" fill sizes="(max-width: 760px) 92vw, 1200px" />
          <div className="global-feature__shade" />
          <div className="global-feature__caption"><span>BUILT FOR GLOBAL MOVEMENT</span><strong>From local pick-up to worldwide delivery.</strong></div>
          <div className="global-stats">
            {[["6","Continents"],["20+","Country"],["3","Office Locations"],["Weekly","Sea Departures"]].map(([value,label]) => <div className="global-stats__item" key={label}><strong>{value}</strong><span>{label}</span></div>)}
          </div>
        </div>
        <div className="regions-heading"><h3>Regions we Export to</h3><span>01 — 06</span></div>
        <div className="region-grid">
          {regions.map((region,index) => (
            <article className="region-card" key={region.name}>
              <div className="region-card__image"><Image src={region.image} alt="" fill sizes="(max-width: 640px) 42vw, (max-width: 1000px) 28vw, 17vw" /></div>
              <div className="region-card__copy"><span>0{index + 1}</span><div><h4>{region.name}</h4><p>{region.note}</p></div><ArrowIcon diagonal /></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
