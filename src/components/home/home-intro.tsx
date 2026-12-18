import { ArrowIcon } from "../ui/arrow-icon";

const metrics = [
  ["50+", "Countries Served"],
  ["200+", "Parts in Catalog"],
  ["5+", "Years of Industry Experience"],
  ["10,000+", "Shipments Delivered"],
];

export function HomeIntro() {
  return (
    <div className="intro-track">
      <div className="intro-track__content">
        <section className="hero" id="home">
          <div className="hero__image" aria-hidden="true" />
          <div className="hero__content">
            <h1>Comprehensive Solutions for Every Business Need</h1>
            <p>
              From Air and Sea Freight to Auto Spare Parts Distribution,{" "}
              <strong>3QNEXTGEN</strong> provides end-to-end logistics solutions
              that keep your supply chain moving efficiently across global
              markets.
            </p>
            <a className="button button--primary hero__button" href="#contact">
              Get Free Quote
              <ArrowIcon />
            </a>
          </div>
        </section>

        <section className="metrics" aria-label="3QNextGen in numbers">
          <div className="metrics__inner">
            {metrics.map(([value, label]) => (
              <div className="metric" key={label}>
                <span className="metric__value">{value}</span>
                <span className="metric__label">{label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
