import { FaqAccordion, TestimonialCarousel } from "./home-interactions";
import { coverageIconRows, faqs } from "../../lib/home-data";
import { CoverageIcon, PlaneIcon } from "./home-icons";

export function FaqSection() {
  return (
    <section className="section faq" id="faq">
      <div className="section-shell faq__layout">
        <div className="faq__heading"><p className="faq__eyebrow"><PlaneIcon className="faq__eyebrow-icon" />FAQs</p></div>
        <FaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}

export function CoverageTicker() {
  return (
    <section className="coverage" aria-label="Global freight solutions">
      <div className="coverage__inner"><div className="coverage__copy"><p className="coverage__eyebrow"><PlaneIcon className="coverage__eyebrow-icon" />Global Logistics Coverage</p><h2>Air &amp; Sea Freight Solutions for Industrial Supply</h2></div></div>
      {coverageIconRows.map((row,rowIndex) => (
        <div className={`coverage__ticker coverage__ticker--${rowIndex + 1}`} aria-hidden="true" key={rowIndex}>
          <div className="coverage__ticker-track">
            {Array.from({ length: 8 }).map((_,copyIndex) => (
              <div className="coverage__ticker-group" key={copyIndex}>{row.map((name,iconIndex) => <CoverageIcon key={`${name}-${iconIndex}`} name={name} />)}</div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}

export function TestimonialsSection() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="section-shell">
        <div className="section-heading section-heading--center testimonials__heading"><p className="testimonials__eyebrow"><PlaneIcon className="testimonials__eyebrow-icon" />Client Testimonials</p><h2>Trusted by Businesses Worldwide</h2></div>
        <TestimonialCarousel />
      </div>
    </section>
  );
}
