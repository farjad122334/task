"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";

type Faq = {
  question: string;
  answer: string;
};

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <details className="faq-item" key={faq.question}>
          <summary>
            <span>{faq.question}</span>
            <svg
              aria-hidden="true"
              className="faq-item__icon"
              viewBox="0 0 32 32"
            >
              <path
                fill="currentColor"
                d="M15 4v20.063L8.219 17.28L6.78 18.72l8.5 8.5l.719.687l.719-.687l8.5-8.5l-1.438-1.438L17 24.063V4z"
              />
            </svg>
          </summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

const testimonials = [
  {
    quote:
      "3QNEXTGEN has been our go-to supplier for Japanese auto parts for 5 years. Their pricing is consistently competitive and shipments arrive on time, every time. The dedicated account manager makes all the difference.",
    name: "Sarah Jenkins",
    role: "Procurement Director - Gulf Auto Distributors LLC",
    image: "/images/avatar.png",
  },
  {
    quote:
      "Working with 3QNEXTGEN has been a great experience. Their team is knowledgeable, responsive, and always willing to help us find the right parts. We appreciate their reliability and commitment to excellent customer service.",
    name: "Marcus Vance",
    role: "Operations Director - AutoElite USA",
    image: "/images/avatar-2.png",
  },
  {
    quote:
      "I have been using 3QNEXTGEN for a good few months and trades now and can safely say they are one of the best companies for your Logistics needs. They're just amazing to work with and really easily solves problems which don't even reach you due to his pro-activity.",
    name: "Marcus Henning",
    role: "CEO - Henning Automotive Group",
    image: "/images/avatar-3.png",
  },
];

function TestimonialArrowIcon({
  direction,
}: {
  direction: "previous" | "next";
}) {
  return (
    <svg
      aria-hidden="true"
      className={`testimonial__arrow-icon testimonial__arrow-icon--${direction}`}
      viewBox="0 0 24 24"
    >
      <path
        fill="currentColor"
        d="M8.034 22.933L8 22.899l10.608-10.634L8 1.632l.034-.034h5.319L24 12.264L13.353 22.931z"
      />
      <path fill="currentColor" d="M0 10.488h18.666v3.555H0z" />
    </svg>
  );
}

export function TestimonialCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const testimonial = testimonials[activeIndex];

  function move(direction: -1 | 1) {
    setActiveIndex(
      (current) =>
        (current + direction + testimonials.length) % testimonials.length,
    );
  }

  return (
    <figure className="testimonial">
      <span className="testimonial__quote-mark" aria-hidden="true">
        “
      </span>
      <blockquote>{testimonial.quote}</blockquote>
      <figcaption className="testimonial__person">
        <button
          className="testimonial__arrow"
          type="button"
          aria-label="Previous testimonial"
          onClick={() => move(-1)}
        >
          <TestimonialArrowIcon direction="previous" />
        </button>
        <div className="testimonial__profile">
          <Image
            src={testimonial.image}
            alt={testimonial.name}
            width={160}
            height={160}
            className="testimonial__avatar"
          />
          <div className="testimonial__identity">
            <strong>{testimonial.name}</strong>
            <span>{testimonial.role}</span>
          </div>
        </div>
        <button
          className="testimonial__arrow"
          type="button"
          aria-label="Next testimonial"
          onClick={() => move(1)}
        >
          <TestimonialArrowIcon direction="next" />
        </button>
      </figcaption>
      <div className="testimonial__dots" aria-label="Choose a testimonial">
        {testimonials.map((item, index) => (
          <button
            aria-label={`Show testimonial from ${item.name}`}
            aria-current={index === activeIndex}
            className={index === activeIndex ? "is-active" : ""}
            key={item.name}
            onClick={() => setActiveIndex(index)}
            type="button"
          />
        ))}
      </div>
    </figure>
  );
}

const quoteFields = [
  {
    name: "fullName",
    label: "Full Name",
    placeholder: "Your Full Name",
    required: true,
    type: "text",
  },
  {
    name: "companyName",
    label: "Company Name",
    placeholder: "Your Company Name (Optional)",
    required: false,
    type: "text",
  },
  {
    name: "email",
    label: "Email Address",
    placeholder: "Your Email Address",
    required: true,
    type: "email",
  },
  {
    name: "phone",
    label: "Phone / WhatsApp",
    placeholder: "Your Phone Number",
    required: false,
    type: "tel",
  },
  {
    name: "destination",
    label: "Destination",
    placeholder: "United Arab Emirates",
    required: false,
    type: "text",
  },
  {
    name: "quantity",
    label: "Estimated Quantity",
    placeholder: "500 Units / Full Container Load",
    required: false,
    type: "text",
  },
];

export function QuoteForm() {
  const [status, setStatus] = useState("");

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const subject = `Free parts quote request from ${formData.get("fullName")}`;
    const body = Array.from(formData.entries())
      .map(([label, value]) => `${label}: ${value}`)
      .join("\n");

    window.location.href = `mailto:info@3qnextgen.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Your email app should open with your quote request. If it does not, email info@3qnextgen.com.",
    );
  }

  return (
    <form className="quote-form" onSubmit={submitQuote}>
      <div className="quote-form__fields">
        {quoteFields.map((field) => (
          <label className="quote-field" htmlFor={field.name} key={field.name}>
            <span>
              {field.label}
              {field.required && <i aria-hidden="true"> *</i>}
            </span>
            <input
              autoComplete={
                field.name === "fullName"
                  ? "name"
                  : field.name === "companyName"
                    ? "organization"
                    : field.name === "phone"
                      ? "tel"
                      : field.name === "email"
                        ? "email"
                        : undefined
              }
              id={field.name}
              name={field.name}
              placeholder={field.placeholder}
              required={field.required}
              type={field.type}
            />
          </label>
        ))}
      </div>
      <label className="quote-field quote-field--full" htmlFor="description">
        <span>Part Number / Description</span>
        <textarea
          id="description"
          name="partNumberAndDescription"
          placeholder="List your part numbers, OEM codes, or describe the parts you need..."
          rows={4}
        />
      </label>
      <label className="quote-field quote-field--full" htmlFor="notes">
        <span>Additional Notes</span>
        <textarea
          id="notes"
          name="additionalNotes"
          placeholder="Preferred brands, delivery timeline, shipping method..."
          rows={3}
        />
      </label>
      <button className="button button--primary quote-form__submit" type="submit">
        <svg
          aria-hidden="true"
          className="quote-form__submit-icon"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.8"
          viewBox="0 0 24 24"
        >
          <path d="m22 2-7 20-4-9-9-4zM22 2 11 13" />
        </svg>
        Submit Quote Request
      </button>
      <p className="quote-form__note">
        We respond within 24 business hours. Your data is kept confidential.
      </p>
      <p className="quote-form__status" role="status" aria-live="polite">
        {status}
      </p>
    </form>
  );
}
