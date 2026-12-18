import Image from "next/image";
import { PlaneIcon } from "../home/home-icons";

export function AboutContent() {
  return (
    <section className="section who" id="about-content">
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
          <span className="who__image-mark" aria-hidden="true">3Q / 01</span>
        </div>
        <div className="who__copy">
          <p className="who__eyebrow">
            <PlaneIcon className="who__eyebrow-icon" />
            Who We Are
          </p>
          <h2>Global Logistics &amp; Auto Parts Supply Partner</h2>
          <p>
            3QNEXTGEN provides reliable air freight, sea freight, and
            international auto spare parts distribution across the Middle East
            and global markets.
          </p>
          <p>
            We support importers, distributors, and businesses with fast
            sourcing, smooth shipping, cargo consolidation, and complete
            documentation support.
          </p>
          <div className="who__footnote">
            <span className="who__footnote-mark">3Q</span>
            <span>Connecting businesses to the world, one shipment at a time.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
