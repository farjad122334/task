import Image from "next/image";
import {
  FaqAccordion,
  QuoteForm,
  TestimonialCarousel,
} from "./components/home-interactions";
import { ArrowIcon } from "./components/arrow-icon";
import { HomeIntro } from "./components/home-intro";
import { SiteHeader } from "./components/site-header";

const whoServices = [
  "Air freight for urgent shipments",
  "Sea freight for bulk cargo",
  "OEM & aftermarket auto spare parts",
  "Middle East & global supply network",
  "Cargo consolidation and packing",
  "Customs & export documentation",
  "B2B support for traders and distributors",
];

const audiences = [
  {
    title: "Industrial Importers & Distributors",
    description:
      "Bulk supply movement for industrial goods, machinery parts, equipment, and trading materials.",
    image: "/images/whoweserve-1.jpg",
  },
  {
    title: "Global Traders & Wholesalers",
    description:
      "Air and sea freight solutions for regular stock movement, consolidation, and export shipments.",
    image: "/images/whoweserve-2.jpg",
  },
  {
    title: "Manufacturers & Project Suppliers",
    description:
      "Reliable freight and sourcing support for factories, contractors, and industrial projects.",
    image: "/images/whoweserve-3.jpg",
  },
  {
    title: "Auto Spare Parts Buyers",
    description:
      "OEM and aftermarket spare parts sourcing with international shipping and documentation support.",
    image: "/images/whoweserve-4.jpg",
  },
];

const differences = [
  {
    title: "Verified Global Sourcing",
    description:
      "We source industrial goods, machinery items, trading materials, and selected auto spare parts through trusted suppliers and verified trade partners.",
    image: "/images/difference-1.jpg",
  },
  {
    title: "Competitive International Pricing",
    description:
      "Our global supply network helps businesses get better pricing, bulk order support, and transparent quotations for industrial and spare parts requirements.",
    image: "/images/difference-2.jpg",
  },
  {
    title: "Reliable Air & Sea Freight",
    description:
      "From urgent air shipments to bulk sea freight movement, we coordinate cargo smoothly across international markets, especially the Middle East.",
    image: "/images/difference-3.jpg",
  },
  {
    title: "Complete Documentation Support",
    description:
      "We support invoices, packing lists, certificates, shipping documents, customs paperwork, and export compliance for hassle-free trade.",
    image: "/images/difference-4.jpg",
  },
];

const regions = [
  {
    name: "Middle East",
    note: "Primary hub — Dubai warehouse",
    image: "/images/middle-east.jpg",
  },
  {
    name: "Africa",
    note: "Fastest-growing market",
    image: "/images/africa.jpg",
  },
  {
    name: "Europe",
    note: "Frankfurt branch office",
    image: "/images/europe.jpg",
  },
  {
    name: "Asia Pacific",
    note: "High-volume export corridor",
    image: "/images/asia-pacific.jpg",
  },
  {
    name: "Americas",
    note: "Primary hub — Dubai warehouse",
    image: "/images/americas.jpg",
  },
  {
    name: "Oceania",
    note: "Air express available",
    image: "/images/oceania.jpg",
  },
];

const expertise = [
  ["International Trade Law", 95],
  ["HS Code & Tariff Classification", 90],
  ["Customs Documentation", 85],
  ["Freight Negotiation", 93],
  ["Supply Chain Optimisation", 95],
] as const;

type AssuranceIconName = "certificate" | "suppliers" | "document" | "corridors";
type ShippingIconName = "ship" | "plane" | "package" | "clock";
type CoverageIconName =
  | "container-ship"
  | "document"
  | "pallet"
  | "forklift"
  | "plane"
  | "globe"
  | "car"
  | "ship"
  | "waves"
  | "crane";

const shippingMethods: {
  icon: ShippingIconName;
  name: string;
  detail: string;
  time: string;
}[] = [
  {
    icon: "ship",
    name: "Sea Freight",
    detail: "FCL & LCL — weekly sailings",
    time: "15–35 days",
  },
  {
    icon: "plane",
    name: "Air Freight",
    detail: "Express & standard options",
    time: "3–7 days",
  },
  {
    icon: "package",
    name: "Courier / DHL",
    detail: "Door-to-door, small parcels",
    time: "2–5 days",
  },
  {
    icon: "clock",
    name: "Processing Time",
    detail: "Order confirmation to dispatch",
    time: "24–72 hours",
  },
];

const coverageIconRows: CoverageIconName[][] = [
  ["container-ship", "document", "pallet", "forklift", "plane", "globe"],
  ["car", "ship", "waves", "container-ship", "crane", "forklift"],
];

const faqs = [
  {
    question: "What services does 3QNEXTGEN provide?",
    answer:
      "We provide air freight, sea freight, cargo consolidation, industrial supply movement, export coordination, and documentation support for international trade.",
  },
  {
    question: "Do you handle both air and sea shipments?",
    answer:
      "Yes, we provide flexible logistics solutions, coordinating both urgent air freight cargo and cost-effective sea freight (FCL and LCL) based on your budget and timeline.",
  },
  {
    question: "Do you support shipments to the Middle East?",
    answer:
      "Yes, the Middle East is our primary hub. We run frequent shipments and trade lanes across the region, backed by our local logistics network and warehouse operations.",
  },
  {
    question: "Can you manage documentation and customs paperwork?",
    answer:
      "Yes, we handle the full suite of documentation including commercial invoices, packing lists, customs declaration, SABER certificates, and export compliance.",
  },
  {
    question: "Do you provide auto spare parts also?",
    answer:
      "Yes, we have a dedicated sourcing network for OEM and high-quality aftermarket auto spare parts, delivering them globally with complete shipping support.",
  },
];

function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="currentColor"
      viewBox="0 0 32 32"
    >
      <path
        clipRule="evenodd"
        fillRule="evenodd"
        d="M3.406 3.969L3.344 5.25L3 14.031l-.031.781l.75.22l6.406 1.937l-5.438 3.781l-1.53 1.063l1.718.687l2.844 1.125l.375.156l.375-.156l10-4.156l6.406 1.937c1.688.508 3.492-.472 4-2.156c.508-1.688-.473-3.492-2.156-4L21.03 13.5l-3.78-6.25l-.219-.344l-.375-.125L14 6.063l-1.469-.375l.219 1.5l.531 3.906l-4.25-1.313l-1.625-4.187l-.187-.469l-.469-.156l-2.125-.625zm1.875 2.656l.438.125l1.593 4.188l.157.468l.468.125l18.188 5.625a1.19 1.19 0 0 1 .813 1.5a1.19 1.19 0 0 1-1.5.813l-6.75-2.032l-.344-.093l-.313.125l-9.937 4.156l-.75-.313l5.625-3.875l1.719-1.187l-2-.594l-7.657-2.312zm9.625 1.781l.813.219l2.437 3.969l-2.812-.844zM20.5 21a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3M3 26v2h26v-2z"
      />
    </svg>
  );
}

function AssuranceIcon({ name }: { name: AssuranceIconName }) {
  const props = {
    className: "assurance-list__icon",
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (name) {
    case "certificate":
      return (
        <svg {...props}>
          <rect x="5" y="5" width="34" height="29" rx="3" />
          <path d="M12 13h20M12 20h15M12 27h10" />
          <circle cx="30" cy="31" r="7" />
          <path d="M26 36v8l4-2 4 2v-8" />
        </svg>
      );
    case "suppliers":
      return (
        <svg {...props}>
          <circle cx="24" cy="12" r="4" />
          <circle cx="10" cy="16" r="3" />
          <circle cx="38" cy="16" r="3" />
          <path d="M15 34c.5-8 3.5-13 9-13s8.5 5 9 13H15ZM3 35c.3-6 2.5-10 7-10 2.3 0 4 1 5.2 3M45 35c-.3-6-2.5-10-7-10-2.3 0-4 1-5.2 3M4 39h40" />
        </svg>
      );
    case "document":
      return (
        <svg {...props}>
          <path d="M11 4h18l8 8v32H11z" />
          <path d="M29 4v9h8M17 23h14M17 31h14" />
        </svg>
      );
    case "corridors":
      return (
        <svg {...props}>
          <path d="M5 42h38M10 40V29h7v11M22 40V21h7v19M34 40V14h7v26M6 22 17 13l9 5L41 6M33 6h8v8" />
        </svg>
      );
  }
}

function ShippingIcon({ name }: { name: ShippingIconName }) {
  if (name === "plane") {
    return <PlaneIcon className="shipping-card__symbol" />;
  }

  const props = {
    className: "shipping-card__symbol",
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "ship") {
    return (
      <svg {...props}>
        <path d="M7 25h34l-5 11H15z" />
        <path d="M18 25V11h12l8 14M24 11V5M5 40c4-3 7-3 11 0s7 3 11 0 7 3 11 0" />
      </svg>
    );
  }

  if (name === "package") {
    return (
      <svg {...props}>
        <path d="m24 5 17 9v20l-17 9-17-9V14zM7 14l17 10 17-10M24 24v19M16 10l17 10" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <circle cx="24" cy="24" r="18" />
      <path d="M24 13v12l8 5" />
    </svg>
  );
}

function CoverageIcon({ name }: { name: CoverageIconName }) {
  const props = {
    className: "coverage__icon",
    viewBox: "0 0 120 120",
    "aria-hidden": true as const,
  };

  switch (name) {
    case "container-ship":
      return (
        <svg {...props} fill="currentColor">
          <path d="M20 17h20v22H20zM43 17h20v22H43zM66 17h20v22H66zM89 17h15v22H89zM20 42h20v22H20zM43 42h20v22H43zM66 42h20v22H66zM89 42h15v22H89zM12 69h98L95 96H34z" />
          <path
            d="M8 105c9-7 16-7 25 0s16 7 25 0 16-7 25 0 16 7 25 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
          />
        </svg>
      );
    case "document":
      return (
        <svg
          {...props}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="7"
        >
          <path d="M34 12h38l18 18v78H34zM71 13v20h18M50 57h28M50 77h28" />
        </svg>
      );
    case "pallet":
      return (
        <svg {...props} fill="currentColor">
          <rect
            x="55"
            y="16"
            width="48"
            height="42"
            rx="8"
            transform="rotate(-14 55 16)"
          />
          <path
            d="M27 21l18 69h65M39 86h70"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <circle cx="43" cy="99" r="13" />
        </svg>
      );
    case "forklift":
      return (
        <svg {...props} fill="currentColor">
          <path d="M29 61V36h35l20 25zM25 62h65v25H25zM18 84h82v13H18zM91 39h7v44h-7zM96 80h18v6H96z" />
          <circle cx="41" cy="99" r="10" />
          <circle cx="82" cy="99" r="10" />
        </svg>
      );
    case "plane":
      return <PlaneIcon className="coverage__icon" />;
    case "globe":
      return (
        <svg
          {...props}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="7"
        >
          <circle cx="60" cy="60" r="45" />
          <ellipse cx="60" cy="60" rx="20" ry="45" />
          <path d="M18 45h84M18 75h84" />
        </svg>
      );
    case "car":
      return (
        <svg {...props} fill="currentColor">
          <path d="m20 70 8-27c2-7 7-11 15-11h34c8 0 13 4 16 11l8 27 7 7v17h-9a12 12 0 0 1-24 0H43a12 12 0 0 1-24 0h-8V77z" />
          <path d="m37 43-7 23h61l-7-23z" fill="var(--coverage-band)" />
          <circle cx="31" cy="84" r="7" fill="var(--coverage-band)" />
          <circle cx="91" cy="84" r="7" fill="var(--coverage-band)" />
        </svg>
      );
    case "ship":
      return (
        <svg {...props} fill="currentColor">
          <path d="M51 18h18v43H51zM23 60h74L84 83H37z" />
          <path
            d="M9 96c9-7 16-7 25 0s16 7 25 0 16-7 25 0 16 7 25 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="7"
          />
        </svg>
      );
    case "waves":
      return (
        <svg
          {...props}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="8"
        >
          <path d="M12 39c12 0 15-17 27-17s15 17 27 17 15-17 27-17 15 17 27 17M12 78c12 0 15-17 27-17s15 17 27 17 15-17 27-17 15 17 27 17" />
        </svg>
      );
    case "crane":
      return (
        <svg
          {...props}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="7"
        >
          <path d="M60 12v23M60 15h37M97 15v31M60 35 26 58M60 35l34 23M60 35v19" />
          <path d="M40 61h42v40H40zM46 69v24M58 69v24M70 69v24M82 69v24" />
          <path d="M17 106h86" />
        </svg>
      );
  }
}

function ContactWorldMap() {
  return (
    <svg
      aria-hidden="true"
      className="contact-map__art"
      preserveAspectRatio="none"
      viewBox="0 0 1000 560"
    >
      <defs>
        <pattern
          height="18"
          id="contact-map-hexagons"
          patternUnits="userSpaceOnUse"
          width="20"
        >
          <path
            d="M5 1h10l4 8-4 8H5L1 9z"
            fill="#d9dbdc"
            stroke="#f7f8f8"
            strokeWidth="1.5"
          />
        </pattern>
        <clipPath id="contact-map-world">
          <path d="m75 137 27-24 34-8 39 9 23 19 34 7 28 20 21 29-10 18-31 13-9 24-27 6-14 24-18 17-11 34-18 5-11-25-24-9-8-27-25-4-7-28-24-12-10-28-24-14-10-25z" />
          <path d="m279 294 32-7 27 18 10 34-10 35-13 38-16 40-12 30-15-19-4-28-11-25-8-36-14-30 3-29z" />
          <path d="m415 137 30-14 26 6 17-5 26 12-1 18-17 13-21-5-16 10-19-7-20 1-13-14z" />
          <path d="m435 181 44-3 30 19 6 32-9 31-16 32-16 32-18 24-16-13-6-27-12-28-11-25-13-31 4-24z" />
          <path d="m493 131 33-24 52-9 36 13 40-10 32 13 45-4 41 17 26 21-4 22-18 17-28 1-15 17-27-3-18 19-28-4-17 20-26-8-21-18-26-2-24-16-25 3-19-16-26-3-17-20-25 2-17-19z" />
          <path d="m560 235 26 8 13 19-13 30-14 19-11-22-9-27z" />
          <path d="m666 335 35-12 39 9 27 19-4 25-26 16-33-4-26-17-18-20z" />
          <path d="m247 55 31-16 34 7 18 23-11 27-26 11-27-9-18-19z" />
          <path d="m603 245 14 9 8 15-12 5-13-11z" />
          <path d="m633 274 13 8 8 10-13 5-13-11z" />
        </clipPath>
      </defs>
      <rect
        width="1000"
        height="560"
        fill="url(#contact-map-hexagons)"
        clipPath="url(#contact-map-world)"
      />
      <g fill="#d9dbdc" opacity="0.8">
        <circle cx="337" cy="106" r="3" />
        <circle cx="365" cy="95" r="4" />
        <circle cx="380" cy="115" r="3" />
        <circle cx="393" cy="102" r="2.5" />
        <circle cx="334" cy="133" r="2.5" />
        <circle cx="469" cy="105" r="3" />
        <circle cx="486" cy="94" r="2.5" />
        <circle cx="807" cy="245" r="3" />
        <circle cx="831" cy="259" r="4" />
        <circle cx="845" cy="281" r="3" />
        <circle cx="821" cy="301" r="2.5" />
        <circle cx="775" cy="281" r="2.5" />
        <circle cx="735" cy="381" r="3" />
        <circle cx="759" cy="399" r="4" />
        <circle cx="783" cy="389" r="2.5" />
        <circle cx="217" cy="278" r="3" />
        <circle cx="198" cy="291" r="2.5" />
      </g>
    </svg>
  );
}

function ContactCountryFlag({
  country,
}: {
  country: "uk" | "australia";
}) {
  const clipPathId = `contact-flag-${country}`;

  return (
    <svg
      aria-hidden="true"
      className="contact-map__flag-graphic"
      viewBox="0 0 60 60"
    >
      <defs>
        <clipPath id={clipPathId}>
          <circle cx="30" cy="30" r="30" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipPathId})`}>
        {country === "uk" ? (
          <>
            <rect width="60" height="60" fill="#012169" />
            <path
              d="M-5-5 65 65M65-5-5 65"
              stroke="#fff"
              strokeWidth="16"
            />
            <path
              d="M-5-5 65 65M65-5-5 65"
              stroke="#c8102e"
              strokeWidth="7"
            />
            <path d="M30 0v60M0 30h60" stroke="#fff" strokeWidth="20" />
            <path d="M30 0v60M0 30h60" stroke="#c8102e" strokeWidth="10" />
          </>
        ) : (
          <>
            <rect width="60" height="60" fill="#012169" />
            <path d="M0 0 30 30M30 0 0 30" stroke="#fff" strokeWidth="7" />
            <path
              d="M0 0 30 30M30 0 0 30"
              stroke="#c8102e"
              strokeWidth="3"
            />
            <path d="M15 0v30M0 15h30" stroke="#fff" strokeWidth="9" />
            <path d="M15 0v30M0 15h30" stroke="#c8102e" strokeWidth="4" />
            <path
              d="m45 33 1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3.1 1.6.6-3.4-2.5-2.4 3.4-.5zM35 44l1.2 2.5 2.8.4-2 2 .5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-2 2.8-.4zM51 48l1 2.1 2.4.4-1.7 1.6.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.7-1.6 2.4-.4zM50 25l1 2.1 2.4.4-1.7 1.6.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.7-1.6 2.4-.4zM38 31l1 2.1 2.4.4-1.7 1.6.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.7-1.6 2.4-.4z"
              fill="#fff"
            />
          </>
        )}
      </g>
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <HomeIntro />

      <section className="section who" id="who-we-are">
        <div className="section-shell who__grid">
          <div className="who__visual">
            <div className="who__image-main">
              <Image
                src="/images/whoweare-2.jpg"
                alt="Aerial view of a shipping container port"
                fill
                sizes="(max-width: 760px) 90vw, 44vw"
              />
            </div>
            <div className="who__image-secondary">
              <Image
                src="/images/whoweare-1.jpg"
                alt="Truck carrying freight along a highway"
                fill
                sizes="(max-width: 760px) 44vw, 20vw"
              />
            </div>
            <div className="who__image-aircraft">
              <Image
                src="/images/whoweare-3.jpg"
                alt="Cargo aircraft at an airport gate"
                fill
                sizes="(max-width: 760px) 44vw, 25vw"
              />
            </div>
            <div className="who__experience">
              <span>5+</span>
              <span>Years of<br />industry experience</span>
            </div>
            <span className="who__image-mark" aria-hidden="true">
              3Q / 01
            </span>
          </div>
          <div className="who__copy">
            <p className="who__eyebrow">
              <PlaneIcon className="who__eyebrow-icon" />
              Who We Are
            </p>
            <h2>Global Logistics &amp; Auto Parts Supply Partner</h2>
            <p>
              3QNEXTGEN provides reliable air freight, sea freight, and
              international auto spare parts distribution across the Middle
              East and global markets. We support importers, distributors, and
              businesses with fast sourcing, smooth shipping, cargo
              consolidation, and complete documentation support.
            </p>
            <p>
              From urgent spare parts by air to bulk shipments by sea, we ensure
              every order is handled with accuracy, transparency, and
              professional care.
            </p>
            <ul className="who__services">
              {whoServices.map((service) => (
              <li key={service}>
                <PlaneIcon className="who__service-icon" />
                <span>{service}</span>
              </li>
              ))}
            </ul>
            <a className="who__button" href="#global-operations">
              Learn More
            </a>
            <div className="who__footnote">
              <span className="who__footnote-mark">3Q</span>
              <span>Connecting businesses to the world, one shipment at a time.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section audiences" id="who-we-serve">
        <div className="section-shell">
          <div className="section-heading section-heading--center">
            <p className="audiences__eyebrow">
              <PlaneIcon className="audiences__eyebrow-icon" />
              Who We Serve
            </p>
            <h2>Global Industrial Supply &amp; Trade Network</h2>
            <p>
              <strong>3QNEXTGEN</strong> supports businesses involved in
              international industrial supply, freight movement, and bulk
              product distribution, with a secondary focus on auto spare parts
              sourcing and delivery across the Middle East and global markets.
            </p>
          </div>
          <div className="audience-grid">
            {audiences.map((audience, index) => (
              <article className="audience-card" key={audience.title}>
                <div className="audience-card__image">
                  <Image
                    src={audience.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 90vw, (max-width: 1000px) 44vw, 24vw"
                  />
                  <div className="audience-card__shade" />
                  <span className="audience-card__number">
                    0{index + 1} <span>— / —</span>
                  </span>
                </div>
                <div className="audience-card__copy">
                  <h3>{audience.title}</h3>
                  <p>{audience.description}</p>
                  <a
                    className="audience-card__link"
                    href="#contact"
                    aria-label={`Learn how we serve ${audience.title}`}
                  >
                    <ArrowIcon diagonal />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section difference" id="difference">
        <div className="section-shell">
          <div className="section-heading section-heading--center difference__heading">
            <p className="difference__eyebrow">
              <PlaneIcon className="difference__eyebrow-icon" />
              The <span className="difference__brand">3QNEXTGEN</span>{" "}
              Difference
            </p>
            <h2 className="difference__tagline">
              Trade with Confidence. Ship with Certainty.
            </h2>
          </div>
          <div className="difference-grid">
            {differences.map((item, index) => (
              <article className="difference-card" key={item.title}>
                <div className="difference-card__image">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 90vw, (max-width: 1000px) 44vw, 23vw"
                  />
                  <span className="difference-card__number">
                    <span className="difference-card__number-prefix">0</span>
                    {index + 1}
                  </span>
                </div>
                <div className="difference-card__copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="difference__action">
            <a className="button button--outline" href="#contact">
              Start Your First Order <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="section global" id="global-operations">
        <div className="section-shell">
          <div className="section-heading global__heading">
            <p className="global__eyebrow">
              <PlaneIcon className="global__eyebrow-icon" />
              Global Operations
            </p>
            <h2>
              Our Global Reach <span>— 50+ Countries</span>
            </h2>
          </div>
          <div className="global-feature">
            <Image
              src="/images/shipment.jpg"
              alt="Container ship carrying freight across the ocean"
              fill
              sizes="(max-width: 760px) 92vw, 1200px"
            />
            <div className="global-feature__shade" />
            <div className="global-feature__caption">
              <span>BUILT FOR GLOBAL MOVEMENT</span>
              <strong>From local pick-up to worldwide delivery.</strong>
            </div>
            <div className="global-stats">
              {[
                ["6", "Continents"],
                ["20+", "Country"],
                ["3", "Office Locations"],
                ["Weekly", "Sea Departures"],
              ].map(([value, label]) => (
                <div className="global-stats__item" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="regions-heading">
            <h3>Regions we Export to</h3>
            <span>01 — 06</span>
          </div>
          <div className="region-grid">
            {regions.map((region, index) => (
              <article className="region-card" key={region.name}>
                <div className="region-card__image">
                  <Image
                    src={region.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 42vw, (max-width: 1000px) 28vw, 17vw"
                  />
                </div>
                <div className="region-card__copy">
                  <span>0{index + 1}</span>
                  <div>
                    <h4>{region.name}</h4>
                    <p>{region.note}</p>
                  </div>
                  <ArrowIcon diagonal />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section expertise" id="trade-expertise">
        <div className="section-shell">
          <div className="section-heading expertise__heading">
            <p className="expertise__eyebrow">
              <PlaneIcon className="expertise__eyebrow-icon" />
              Trade Expertise
            </p>
            <h2>
              5 Years of International <span>Trade Mastery</span>
            </h2>
            <p>
              Our team has navigated trade compliance, customs procedures and
              freight logistics across 50+ countries — bringing institutional
              knowledge to every shipment we handle.
            </p>
          </div>
          <div className="expertise-grid">
            <div className="expertise-skills">
              {expertise.map(([label, percent]) => (
                <div className="skill" key={label}>
                  <div className="skill__label">
                    <span>{label}</span>
                    <span>{percent}%</span>
                  </div>
                  <div
                    className="skill__track"
                    role="progressbar"
                    aria-label={label}
                    aria-valuenow={percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span style={{ width: `${percent}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="expertise-assurances">
              <div className="expertise-stats">
                <div>
                  <strong>5+</strong>
                  <span>Years Trading</span>
                </div>
                <div>
                  <strong>$2M+</strong>
                  <span>Trade Volume</span>
                </div>
                <div>
                  <strong>50+</strong>
                  <span>Countries</span>
                </div>
              </div>
              <ul className="assurance-list">
                <li>
                  <AssuranceIcon name="certificate" />
                  <span>
                    <strong>ISO 9001:2015 Certified</strong>
                    <small>Quality Management System</small>
                  </span>
                </li>
                <li>
                  <AssuranceIcon name="suppliers" />
                  <span>
                    <strong>120+ Vetted Suppliers</strong>
                    <small>OEM &amp; certified aftermarket</small>
                  </span>
                </li>
                <li>
                  <AssuranceIcon name="document" />
                  <span>
                    <strong>Full Customs Compliance</strong>
                    <small>SONCAP, PVOC, COO Ready</small>
                  </span>
                </li>
                <li>
                  <AssuranceIcon name="corridors" />
                  <span>
                    <strong>50+ Active Trade Corridors</strong>
                    <small>Established shipping lanes</small>
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="shipping" id="shipping-methods">
            <div className="shipping__heading">
              <h3>Shipping Methods</h3>
              <span>Choose the right route for your cargo</span>
            </div>
            <div className="shipping-grid">
              {shippingMethods.map((method, index) => (
                <article className="shipping-card" key={method.name}>
                  <div className="shipping-card__top">
                    <span className="shipping-card__icon">
                      <ShippingIcon name={method.icon} />
                    </span>
                    <span>0{index + 1}</span>
                  </div>
                  <h4>{method.name}</h4>
                  <p>{method.detail}</p>
                  <strong>{method.time}</strong>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section faq" id="faq">
        <div className="section-shell faq__layout">
          <div className="faq__heading">
            <p className="faq__eyebrow">
              <PlaneIcon className="faq__eyebrow-icon" />
              FAQs
            </p>
          </div>
          <FaqAccordion faqs={faqs} />
        </div>
      </section>

      <section className="coverage" aria-label="Global freight solutions">
        <div className="coverage__inner">
          <div className="coverage__copy">
            <p className="coverage__eyebrow">
              <PlaneIcon className="coverage__eyebrow-icon" />
              Global Logistics Coverage
            </p>
            <h2>Air &amp; Sea Freight Solutions for Industrial Supply</h2>
          </div>
        </div>
        {coverageIconRows.map((row, rowIndex) => (
          <div
            className={`coverage__ticker coverage__ticker--${rowIndex + 1}`}
            aria-hidden="true"
            key={rowIndex}
          >
            <div className="coverage__ticker-track">
              {Array.from({ length: 2 }).map((_, copyIndex) => (
                <div className="coverage__ticker-group" key={copyIndex}>
                  {row.map((name, iconIndex) => (
                    <CoverageIcon
                      key={`${name}-${iconIndex}`}
                      name={name}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="section testimonials" id="testimonials">
        <div className="section-shell">
          <div className="section-heading section-heading--center testimonials__heading">
            <p className="testimonials__eyebrow">
              <PlaneIcon className="testimonials__eyebrow-icon" />
              Client Testimonials
            </p>
            <h2>Trusted by Businesses Worldwide</h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="section-shell">
          <div className="section-heading contact__heading">
            <p className="contact__eyebrow">
              <PlaneIcon className="contact__eyebrow-icon" />
              Get In Touch
            </p>
            <h2>
              Request a <span>Free</span> Parts Quote
            </h2>
          </div>
          <div className="contact__grid">
            <QuoteForm />
            <div
              className="contact-map"
              role="group"
              aria-label="Global service locations"
            >
              <ContactWorldMap />
              <div className="contact-map__marker contact-map__marker--uk">
                <ContactCountryFlag country="uk" />
                <strong>UK</strong>
              </div>
              <div className="contact-map__marker contact-map__marker--ksa">
                <Image
                  src="/images/ksa-flag.png"
                  alt=""
                  width={48}
                  height={48}
                  className="contact-map__flag"
                />
                <strong>KSA</strong>
              </div>
              <div className="contact-map__marker contact-map__marker--india">
                <Image
                  src="/images/india-flag.jpg"
                  alt=""
                  width={48}
                  height={48}
                  className="contact-map__flag"
                />
                <strong>India</strong>
              </div>
              <div className="contact-map__marker contact-map__marker--australia">
                <ContactCountryFlag country="australia" />
                <strong>Australia</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="final-cta">
        <div className="final-cta__image" aria-hidden="true" />
        <div className="section-shell final-cta__inner">
          <div>
            <span className="final-cta__eyebrow">READY TO ORDER?</span>
            <h2>Get a Free Quote on Any Part — Within 24 Hours</h2>
            <p>
              Whether you need 1 unit or a full container — our sourcing team
              responds fast with competitive pricing, availability, and
              shipping options. No obligation. No delays.
            </p>
          </div>
          <div className="final-cta__side">
            <div className="final-cta__actions">
              <a className="button button--primary" href="#contact">
                Submit An FRQ <ArrowIcon />
              </a>
              <a className="button button--light-outline" href="tel:+917702476432">
                Call Us Now
              </a>
            </div>
            <ul className="final-cta__promises">
              <li>Response within 24 hours</li>
              <li>No minimum order quantity</li>
              <li>Worldwide delivery</li>
            </ul>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer__image" aria-hidden="true" />
        <div className="section-shell footer__inner">
          <div className="footer__brand">
            <a className="footer__logo" href="#home" aria-label="3QNextGen home">
              <span className="footer__logo-main" aria-hidden="true">
                <span className="footer__logo-three">3</span>
                <Image src="/images/logo.svg" alt="" width={120} height={120} />
              </span>
              <span className="footer__logo-rule" />
              <span className="footer__logo-wordmark">NEXTGEN</span>
            </a>
            <p>
              Your trusted global partner for automobile spare parts import
              &amp; export. Serving distributors, wholesalers, and workshops in
              50+ countries since 2009.
            </p>
          </div>
          <div className="footer__column">
            <h3>Company</h3>
            <a href="#who-we-are">About 3QNEXTGEN</a>
            <a href="#global-operations">Global Network</a>
            <a href="/blogs">Blogs</a>
          </div>
          <div className="footer__column">
            <h3>Services</h3>
            <a href="#who-we-serve">Automobile Spare Parts</a>
            <a href="#shipping-methods">Logistic Solutions</a>
            <a href="#trade-expertise">Import &amp; Export</a>
          </div>
          <div className="footer__column footer__column--contact">
            <h3>Contact</h3>
            <a className="footer__contact-link" href="tel:+917702476432">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
              </svg>
              <span>+91 (770) 247 6432</span>
            </a>
            <a className="footer__contact-link" href="mailto:info@3qnextgen.com">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="1.5" />
                <path d="m4 7 8 6 8-6" />
              </svg>
              <span>info@3qnextgen.com</span>
            </a>
            <span className="footer__contact-link">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              <span>India, KSA, UK, Aus</span>
            </span>
          </div>
        </div>
        <div className="footer__bottom">
          <div className="section-shell footer__bottom-inner">
            <span>© 2026 3QNEXTGEN Global Trade LLC. All rights reserved.</span>
            <nav className="footer__legal" aria-label="Legal">
              <a href="/privacy-policy">Privacy Policy</a>
              <a href="/terms-and-conditions">Terms &amp; Conditions</a>
              <a href="/export-compliance">Export Compliance</a>
            </nav>
          </div>
        </div>
      </footer>
    </main>
  );
}
