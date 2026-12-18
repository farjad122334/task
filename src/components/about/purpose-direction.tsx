import Image from "next/image";
import { PlaneIcon } from "../home/home-icons";

export function PurposeDirection() {
  return (
    <section className="purpose-direction" id="purpose-direction">
      <div className="purpose-direction__shell">
        <div className="purpose-direction__heading">
          <p className="purpose-direction__eyebrow">
            <PlaneIcon className="purpose-direction__eyebrow-icon" />
            Purpose and Direction
          </p>
          <h2>What Drives Us Every Day</h2>
        </div>

        <div className="purpose-direction__grid">
          <div className="purpose-direction__copy">
            <article className="purpose-direction__card purpose-direction__card--vision">
              <h3>Vision</h3>
              <p>
                &ldquo;To become a trusted global logistics and industrial supply
                partner, connecting businesses across borders through reliable
                air freight, sea freight, and seamless trade movement.&rdquo;
              </p>
              <p>
                We envision a future where businesses can move industrial goods,
                project materials, machinery parts, and commercial supplies across
                international markets with confidence, transparency, and speed.
              </p>
            </article>

            <article className="purpose-direction__card purpose-direction__card--mission">
              <h3>Mission</h3>
              <p>
                &ldquo;To deliver dependable freight, sourcing, and movement solutions
                with professional coordination, clear documentation, and
                customer-focused service.&rdquo;
              </p>
              <ul>
                <li>Provide reliable air freight and sea freight solutions for international cargo.</li>
                <li>Support industrial supply movement, project materials, trading goods, and commercial shipments.</li>
                <li>Offer cargo consolidation, export documentation, and international shipping support.</li>
                <li>Assist selected auto spare parts sourcing as a secondary support service.</li>
                <li>Build long-term business relationships through trust, transparency, and timely delivery.</li>
              </ul>
            </article>
          </div>

          <div className="purpose-direction__image">
            <Image
              src="/images/whoweare-3.jpg"
              alt="Aircraft and logistics operations"
              fill
              sizes="(max-width: 760px) calc(100vw - 32px), (max-width: 1199px) 45vw, 38vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
