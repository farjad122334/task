import { expertise, shippingMethods } from "../../lib/home-data";
import { AssuranceIcon, PlaneIcon, ShippingIcon } from "./home-icons";

export function TradeExpertise() {
  return (
    <section className="section expertise" id="trade-expertise">
      <div className="section-shell">
        <div className="section-heading expertise__heading">
          <p className="expertise__eyebrow"><PlaneIcon className="expertise__eyebrow-icon" />Trade Expertise</p>
          <h2>5 Years of International <span>Trade Mastery</span></h2>
          <p>Our team has navigated trade compliance, customs procedures and freight logistics across 50+ countries — bringing institutional knowledge to every shipment we handle.</p>
        </div>
        <div className="expertise-grid">
          <div className="expertise-skills">
            {expertise.map(([label,percent]) => (
              <div className="skill" key={label}>
                <div className="skill__label"><span>{label}</span><span>{percent}%</span></div>
                <div className="skill__track" role="progressbar" aria-label={label} aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${percent}%` }} /></div>
              </div>
            ))}
          </div>
          <div className="expertise-assurances">
            <div className="expertise-stats"><div><strong>5+</strong><span>Years Trading</span></div><div><strong>$2M+</strong><span>Trade Volume</span></div><div><strong>50+</strong><span>Countries</span></div></div>
            <ul className="assurance-list">
              <li><AssuranceIcon name="certificate" /><span><strong>ISO 9001:2015 Certified</strong><small>Quality Management System</small></span></li>
              <li><AssuranceIcon name="suppliers" /><span><strong>120+ Vetted Suppliers</strong><small>OEM &amp; certified aftermarket</small></span></li>
              <li><AssuranceIcon name="document" /><span><strong>Full Customs Compliance</strong><small>SONCAP, PVOC, COO Ready</small></span></li>
              <li><AssuranceIcon name="corridors" /><span><strong>50+ Active Trade Corridors</strong><small>Established shipping lanes</small></span></li>
            </ul>
          </div>
        </div>
        <div className="shipping" id="shipping-methods">
          <div className="shipping__heading"><h3>Shipping Methods</h3><span>Choose the right route for your cargo</span></div>
          <div className="shipping-grid">
            {shippingMethods.map((method,index) => (
              <article className="shipping-card" key={method.name}>
                <div className="shipping-card__top"><span className="shipping-card__icon"><ShippingIcon name={method.icon} /></span><span>0{index + 1}</span></div>
                <h4>{method.name}</h4><p>{method.detail}</p><strong>{method.time}</strong>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
