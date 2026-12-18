import Image from "next/image";
import { ArrowIcon } from "../ui/arrow-icon";
import { QuoteForm } from "./home-interactions";
import { PlaneIcon } from "./home-icons";

function ContactWorldMap() {
  return (
    <svg aria-hidden="true" className="contact-map__art" preserveAspectRatio="none" viewBox="0 0 1000 560">
      <defs>
        <pattern height="18" id="contact-map-hexagons" patternUnits="userSpaceOnUse" width="20"><path d="M5 1h10l4 8-4 8H5L1 9z" fill="#d9dbdc" stroke="#f7f8f8" strokeWidth="1.5" /></pattern>
        <clipPath id="contact-map-world">
          <path d="m75 137 27-24 34-8 39 9 23 19 34 7 28 20 21 29-10 18-31 13-9 24-27 6-14 24-18 17-11 34-18 5-11-25-24-9-8-27-25-4-7-28-24-12-10-28-24-14-10-25z" />
          <path d="m279 294 32-7 27 18 10 34-10 35-13 38-16 40-12 30-15-19-4-28-11-25-8-36-14-30 3-29z" />
          <path d="m415 137 30-14 26 6 17-5 26 12-1 18-17 13-21-5-16 10-19-7-20 1-13-14z" />
          <path d="m435 181 44-3 30 19 6 32-9 31-16 32-16 32-18 24-16-13-6-27-12-28-11-25-13-31 4-24z" />
          <path d="m493 131 33-24 52-9 36 13 40-10 32 13 45-4 41 17 26 21-4 22-18 17-28 1-15 17-27-3-18 19-28-4-17 20-26-8-21-18-26-2-24-16-25 3-19-16-26-3-17-20-25 2-17-19z" />
          <path d="m560 235 26 8 13 19-13 30-14 19-11-22-9-27z" /><path d="m666 335 35-12 39 9 27 19-4 25-26 16-33-4-26-17-18-20z" />
          <path d="m247 55 31-16 34 7 18 23-11 27-26 11-27-9-18-19z" /><path d="m603 245 14 9 8 15-12 5-13-11z" /><path d="m633 274 13 8 8 10-13 5-13-11z" />
        </clipPath>
      </defs>
      <rect width="1000" height="560" fill="url(#contact-map-hexagons)" clipPath="url(#contact-map-world)" />
      <g fill="#d9dbdc" opacity="0.8"><circle cx="337" cy="106" r="3" /><circle cx="365" cy="95" r="4" /><circle cx="380" cy="115" r="3" /><circle cx="393" cy="102" r="2.5" /><circle cx="334" cy="133" r="2.5" /><circle cx="469" cy="105" r="3" /><circle cx="486" cy="94" r="2.5" /><circle cx="807" cy="245" r="3" /><circle cx="831" cy="259" r="4" /><circle cx="845" cy="281" r="3" /><circle cx="821" cy="301" r="2.5" /><circle cx="775" cy="281" r="2.5" /><circle cx="735" cy="381" r="3" /><circle cx="759" cy="399" r="4" /><circle cx="783" cy="389" r="2.5" /><circle cx="217" cy="278" r="3" /><circle cx="198" cy="291" r="2.5" /></g>
    </svg>
  );
}

function ContactCountryFlag({ country }: { country: "uk" | "australia" }) {
  const clipPathId = `contact-flag-${country}`;
  return (
    <svg aria-hidden="true" className="contact-map__flag-graphic" viewBox="0 0 60 60">
      <defs><clipPath id={clipPathId}><circle cx="30" cy="30" r="30" /></clipPath></defs>
      <g clipPath={`url(#${clipPathId})`}>
        {country === "uk" ? (
          <><rect width="60" height="60" fill="#012169" /><path d="M-5-5 65 65M65-5-5 65" stroke="#fff" strokeWidth="16" /><path d="M-5-5 65 65M65-5-5 65" stroke="#c8102e" strokeWidth="7" /><path d="M30 0v60M0 30h60" stroke="#fff" strokeWidth="20" /><path d="M30 0v60M0 30h60" stroke="#c8102e" strokeWidth="10" /></>
        ) : (
          <><rect width="60" height="60" fill="#012169" /><path d="M0 0 30 30M30 0 0 30" stroke="#fff" strokeWidth="7" /><path d="M0 0 30 30M30 0 0 30" stroke="#c8102e" strokeWidth="3" /><path d="M15 0v30M0 15h30" stroke="#fff" strokeWidth="9" /><path d="M15 0v30M0 15h30" stroke="#c8102e" strokeWidth="4" />
          <path d="m45 33 1.5 3.1 3.4.5-2.5 2.4.6 3.4-3-1.6-3.1 1.6.6-3.4-2.5-2.4 3.4-.5zM35 44l1.2 2.5 2.8.4-2 2 .5 2.7-2.5-1.3-2.5 1.3.5-2.7-2-2 2.8-.4zM51 48l1 2.1 2.4.4-1.7 1.6.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.7-1.6 2.4-.4zM50 25l1 2.1 2.4.4-1.7 1.6.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.7-1.6 2.4-.4zM38 31l1 2.1 2.4.4-1.7 1.6.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.7-1.6 2.4-.4z" fill="#fff" /></>
        )}
      </g>
    </svg>
  );
}

export function ContactSection() {
  return (
    <section className="section contact" id="contact">
      <div className="section-shell">
        <div className="section-heading contact__heading"><p className="contact__eyebrow"><PlaneIcon className="contact__eyebrow-icon" />Get In Touch</p><h2>Request a <span>Free</span> Parts Quote</h2></div>
        <div className="contact__grid">
          <QuoteForm />
          <div className="contact-map" role="group" aria-label="Global service locations">
            <ContactWorldMap />
            <div className="contact-map__marker contact-map__marker--uk"><ContactCountryFlag country="uk" /><strong>UK</strong></div>
            <div className="contact-map__marker contact-map__marker--ksa"><Image src="/images/ksa-flag.png" alt="" width={48} height={48} className="contact-map__flag" /><strong>KSA</strong></div>
            <div className="contact-map__marker contact-map__marker--india"><Image src="/images/india-flag.jpg" alt="" width={48} height={48} className="contact-map__flag" /><strong>India</strong></div>
            <div className="contact-map__marker contact-map__marker--australia"><ContactCountryFlag country="australia" /><strong>Australia</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final-cta">
      <div className="final-cta__image" aria-hidden="true" />
      <div className="section-shell final-cta__inner">
        <div><span className="final-cta__eyebrow">READY TO ORDER?</span><h2>Get a Free Quote on Any Part — Within 24 Hours</h2><p>Whether you need 1 unit or a full container — our sourcing team responds fast with competitive pricing, availability, and shipping options. No obligation. No delays.</p></div>
        <div className="final-cta__side"><div className="final-cta__actions"><a className="button button--primary" href="#contact">Submit An FRQ <ArrowIcon /></a><a className="button button--light-outline" href="tel:+917702476432">Call Us Now</a></div><ul className="final-cta__promises"><li>Response within 24 hours</li><li>No minimum order quantity</li><li>Worldwide delivery</li></ul></div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__image" aria-hidden="true" />
      <div className="section-shell footer__inner">
        <div className="footer__brand">
          <a className="footer__logo" href="#home" aria-label="3QNextGen home"><span className="footer__logo-main" aria-hidden="true"><span className="footer__logo-three">3</span><Image src="/images/logo.svg" alt="" width={120} height={120} /></span><span className="footer__logo-rule" /><span className="footer__logo-wordmark">NEXTGEN</span></a>
          <p>Your trusted global partner for automobile spare parts import &amp; export. Serving distributors, wholesalers, and workshops in 50+ countries since 2009.</p>
        </div>
        <div className="footer__column"><h3>Company</h3><a href="#who-we-are">About 3QNEXTGEN</a><a href="#global-operations">Global Network</a><a href="/blogs">Blogs</a></div>
        <div className="footer__column"><h3>Services</h3><a href="#who-we-serve">Automobile Spare Parts</a><a href="#shipping-methods">Logistic Solutions</a><a href="#trade-expertise">Import &amp; Export</a></div>
        <div className="footer__column footer__column--contact">
          <h3>Contact</h3>
          <a className="footer__contact-link" href="tel:+917702476432"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a15 15 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" /></svg><span>+91 (770) 247 6432</span></a>
          <a className="footer__contact-link" href="mailto:info@3qnextgen.com"><svg aria-hidden="true" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1.5" /><path d="m4 7 8 6 8-6" /></svg><span>info@3qnextgen.com</span></a>
          <span className="footer__contact-link"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg><span>India, KSA, UK, Aus</span></span>
        </div>
      </div>
      <div className="footer__bottom"><div className="section-shell footer__bottom-inner"><span>© 2026 3QNEXTGEN Global Trade LLC. All rights reserved.</span><nav className="footer__legal" aria-label="Legal"><a href="/privacy-policy">Privacy Policy</a><a href="/terms-and-conditions">Terms &amp; Conditions</a><a href="/export-compliance">Export Compliance</a></nav></div></div>
    </footer>
  );
}
