"use client";

import Image from "next/image";
import { useState } from "react";

export type FramedCarouselItem = {
  description: string;
  name: string;
  role: string;
  image: string;
};

function CarouselArrow({ direction }: { direction: "previous" | "next" }) {
  return (
    <svg
      aria-hidden="true"
      className={`framed-carousel__arrow-icon framed-carousel__arrow-icon--${direction}`}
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

export function FramedCarousel({
  items,
  ariaLabel,
  className = "",
}: {
  items: FramedCarouselItem[];
  ariaLabel: string;
  className?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const item = items[activeIndex];

  function move(direction: -1 | 1) {
    setActiveIndex(
      (current) => (current + direction + items.length) % items.length,
    );
  }

  return (
    <figure className={`framed-carousel ${className}`}>
      <span className="framed-carousel__quote-mark" aria-hidden="true">“</span>
      <blockquote>{item.description}</blockquote>
      <figcaption className="framed-carousel__person">
        <button
          className="framed-carousel__arrow"
          type="button"
          aria-label={`Previous ${ariaLabel}`}
          onClick={() => move(-1)}
        >
          <CarouselArrow direction="previous" />
        </button>
        <div className="framed-carousel__profile">
          <div className="framed-carousel__avatar">
            <Image
              src={item.image}
              alt={item.name}
              fill
              sizes="150px"
            />
          </div>
          <strong>{item.name}</strong>
          <span>{item.role}</span>
        </div>
        <button
          className="framed-carousel__arrow"
          type="button"
          aria-label={`Next ${ariaLabel}`}
          onClick={() => move(1)}
        >
          <CarouselArrow direction="next" />
        </button>
      </figcaption>
      <div className="framed-carousel__dots" aria-label={`Choose ${ariaLabel}`}>
        {items.map((dotItem, index) => (
          <button
            type="button"
            aria-label={`Show ${dotItem.name}`}
            aria-current={index === activeIndex}
            className={index === activeIndex ? "is-active" : ""}
            key={dotItem.name}
            onClick={() => setActiveIndex(index)}
          />
        ))}
      </div>
    </figure>
  );
}
