import { aboutLeadership } from "../../lib/aboutus-data";
import { FramedCarousel } from "../ui/framed-carousel";
import { PlaneIcon } from "../home/home-icons";

export function AboutLeadership() {
  return (
    <section className="about-leadership" id="about-leadership">
      <div className="about-leadership__shell">
        <p className="about-leadership__eyebrow">
          <PlaneIcon className="about-leadership__eyebrow-icon" />
          The People Behind 3QNEXTGEN
        </p>
        <h2>Meet Our Leadership Team</h2>
        <FramedCarousel
          items={aboutLeadership}
          ariaLabel="leadership profile"
          className="about-leadership__carousel"
        />
      </div>
    </section>
  );
}
