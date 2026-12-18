"use client";

import { useState, type FormEvent } from "react";
import { testimonials } from "../../lib/home-data";
import { FramedCarousel } from "../ui/framed-carousel";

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

export function TestimonialCarousel() {
  return (
    <FramedCarousel
      items={testimonials.map((testimonial) => ({
        description: testimonial.quote,
        name: testimonial.name,
        role: testimonial.role,
        image: testimonial.image,
      }))}
      ariaLabel="testimonial"
      className="testimonial"
    />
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
