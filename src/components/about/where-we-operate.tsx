import Image from "next/image";
import { PlaneIcon } from "../home/home-icons";

const offices = [
  {
    country: "India",
    flag: "/images/india-flag.jpg",
    address: "30 Tower, Al Quoz Industrial Area 3, India",
  },
  {
    country: "KSA",
    flag: "/images/ksa-flag.png",
    address: "30 Tower, Al Quoz Industrial Area 3, India",
  },
];

export function WhereWeOperate() {
  return (
    <section className="where-we-operate" id="where-we-operate">
      <div className="where-we-operate__shell">
        <p className="where-we-operate__eyebrow">
          <PlaneIcon className="where-we-operate__eyebrow-icon" />
          Where We Operate
        </p>
        <h2>
          Our <span>Global Presence</span>
        </h2>
        <p className="where-we-operate__intro">
          Three strategically located offices. One global mission. Wherever
          your business is, 3QNEXTGEN has a team in your time zone ready to
          serve you.
        </p>

        <div className="where-we-operate__grid">
          <div className="where-we-operate__offices">
            {offices.map((office) => (
              <article className="where-we-operate__office" key={office.country}>
                <div className="where-we-operate__office-image">
                  <Image
                    src={office.flag}
                    alt={`${office.country} flag`}
                    fill
                    sizes="140px"
                  />
                </div>
                <div className="where-we-operate__office-copy">
                  <p>
                    <span aria-hidden="true">⌖</span>
                    {office.address}
                  </p>
                  <p>
                    <span aria-hidden="true">☎</span>
                    +971 4 XXX XXXX
                  </p>
                  <p>
                    <span aria-hidden="true">✉</span>
                    dubai@3qnextgen.com
                  </p>
                  <p>
                    <span aria-hidden="true">◷</span>
                    Sun–Thu: 8:00 AM – 6:00 PM GST
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="where-we-operate__map" aria-hidden="true">
            <div className="where-we-operate__map-dots" />
            <span className="where-we-operate__pin where-we-operate__pin--one" />
            <span className="where-we-operate__pin where-we-operate__pin--two" />
            <span className="where-we-operate__pin where-we-operate__pin--three" />
            <span className="where-we-operate__pin where-we-operate__pin--four" />
            <span className="where-we-operate__pin where-we-operate__pin--five" />
            <div className="where-we-operate__country-cards">
              <div className="where-we-operate__country-card where-we-operate__country-card--ksa">
                <div className="where-we-operate__country-image">
                  <Image src="/images/ksa-flag.png" alt="" fill sizes="70px" />
                </div>
                <span>KSA</span>
              </div>
              <div className="where-we-operate__country-card where-we-operate__country-card--india">
                <div className="where-we-operate__country-image">
                  <Image src="/images/india-flag.jpg" alt="" fill sizes="70px" />
                </div>
                <span>India</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
