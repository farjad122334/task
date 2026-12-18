import Image from "next/image";
import { PlaneIcon } from "../home/home-icons";

const reasons = [
  {
    title: "We Guarantee What We Supply",
    description:
      "Every product shipped by 3QNEXTGEN passes a documented quality inspection. We work only with certified OEM and ISO-compliant manufacturers. If a part fails our quality inspection, we replace it — full stop. Our 97%+ client retention rate is built on this promise.",
    image: "/images/difference-3.jpg",
    stats: [
      ["ISO 9001", "Quality Certification"],
      ["97%+", "Client Retention"],
      ["Zero", "Grey-Market Sourcing"],
    ],
  },
  {
    title: "Speed That Matches Your Business",
    description:
      "In the auto parts business, every hour of delay costs money. Our turnaround from RFQ submission to confirmed availability and pricing is under 24 hours. We track every shipment proactively so you don’t have to chase us. Every track, every shipment proactively so you don’t have to chase us.",
    image: "/images/whoweare-3.jpg",
    stats: [
      ["<24h", "RFQ Response Time"],
      ["Weekly", "Sea Freight Sailings"],
      ["48h", "Air Dispatch SLA"],
    ],
  },
  {
    title: "A Partner, Not Just a Supplier",
    description:
      "We don’t do anonymous B2B. Every 3QNEXTGEN client — from a single workshop to a multi-country distributor — gets a named account manager who knows their sourcing, pricing, shipping, and after-sales tickets inside out. No contact roulette.",
    image: "/images/difference-1.jpg",
    stats: [
      ["1-on-1", "Dedicated Manager"],
      ["Multi-lingual", "Support Team"],
      ["5,000+", "Business Served"],
    ],
  },
];

export function WhyWorkWithUs() {
  return (
    <section className="why-work-with-us" id="why-work-with-us">
      <div className="why-work-with-us__shell">
        <p className="why-work-with-us__eyebrow">
          <PlaneIcon className="why-work-with-us__eyebrow-icon" />
          Why Work With Us
        </p>
        <h2>
          Reasons <span>Businesses Stay</span> With Us
        </h2>

        <div className="why-work-with-us__list">
          {reasons.map((reason, index) => (
            <article
              className={`why-work-with-us__item ${
                index % 2 ? "why-work-with-us__item--reverse" : ""
              }`}
              key={reason.title}
            >
              <div className="why-work-with-us__image">
                <Image
                  src={reason.image}
                  alt=""
                  fill
                  sizes="(max-width: 760px) 220px, (max-width: 1199px) 260px, 320px"
                />
              </div>
              <div className="why-work-with-us__copy">
                <h3>{reason.title}</h3>
                <p>{reason.description}</p>
                <div className="why-work-with-us__stats">
                  {reason.stats.map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
