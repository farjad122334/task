export type AssuranceIconName = "certificate" | "suppliers" | "document" | "corridors";
export type ShippingIconName = "ship" | "plane" | "package" | "clock";
export type CoverageIconName =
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

export function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 32 32">
      <path clipRule="evenodd" fillRule="evenodd" d="M3.406 3.969L3.344 5.25L3 14.031l-.031.781l.75.22l6.406 1.937l-5.438 3.781l-1.53 1.063l1.718.687l2.844 1.125l.375.156l.375-.156l10-4.156l6.406 1.937c1.688.508 3.492-.472 4-2.156c.508-1.688-.473-3.492-2.156-4L21.03 13.5l-3.78-6.25l-.219-.344l-.375-.125L14 6.063l-1.469-.375l.219 1.5l.531 3.906l-4.25-1.313l-1.625-4.187l-.187-.469l-.469-.156l-2.125-.625zm1.875 2.656l.438.125l1.593 4.188l.157.468l.468.125l18.188 5.625a1.19 1.19 0 0 1 .813 1.5a1.19 1.19 0 0 1-1.5.813l-6.75-2.032l-.344-.093l-.313.125l-9.937 4.156l-.75-.313l5.625-3.875l1.719-1.187l-2-.594l-7.657-2.312zm9.625 1.781l.813.219l2.437 3.969l-2.812-.844zM20.5 21a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3M3 26v2h26v-2z" />
    </svg>
  );
}

export function AssuranceIcon({ name }: { name: AssuranceIconName }) {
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
      return <svg {...props}><rect x="5" y="5" width="34" height="29" rx="3" /><path d="M12 13h20M12 20h15M12 27h10" /><circle cx="30" cy="31" r="7" /><path d="M26 36v8l4-2 4 2v-8" /></svg>;
    case "suppliers":
      return <svg {...props}><circle cx="24" cy="12" r="4" /><circle cx="10" cy="16" r="3" /><circle cx="38" cy="16" r="3" /><path d="M15 34c.5-8 3.5-13 9-13s8.5 5 9 13H15ZM3 35c.3-6 2.5-10 7-10 2.3 0 4 1 5.2 3M45 35c-.3-6-2.5-10-7-10-2.3 0-4 1-5.2 3M4 39h40" /></svg>;
    case "document":
      return <svg {...props}><path d="M11 4h18l8 8v32H11z" /><path d="M29 4v9h8M17 23h14M17 31h14" /></svg>;
    case "corridors":
      return <svg {...props}><path d="M5 42h38M10 40V29h7v11M22 40V21h7v19M34 40V14h7v26M6 22 17 13l9 5L41 6M33 6h8v8" /></svg>;
  }
}

export function ShippingIcon({ name }: { name: ShippingIconName }) {
  if (name === "plane") return <PlaneIcon className="shipping-card__symbol" />;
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
  if (name === "ship") return <svg {...props}><path d="M7 25h34l-5 11H15z" /><path d="M18 25V11h12l8 14M24 11V5M5 40c4-3 7-3 11 0s7 3 11 0 7 3 11 0" /></svg>;
  if (name === "package") return <svg {...props}><path d="m24 5 17 9v20l-17 9-17-9V14zM7 14l17 10 17-10M24 24v19M16 10l17 10" /></svg>;
  return <svg {...props}><circle cx="24" cy="24" r="18" /><path d="M24 13v12l8 5" /></svg>;
}

export function CoverageIcon({ name }: { name: CoverageIconName }) {
  const props = { className: "coverage__icon", viewBox: "0 0 120 120", "aria-hidden": true as const };
  switch (name) {
    case "container-ship":
      return <svg {...props} fill="currentColor"><path d="M20 17h20v22H20zM43 17h20v22H43zM66 17h20v22H66zM89 17h15v22H89zM20 42h20v22H20zM43 42h20v22H43zM66 42h20v22H66zM89 42h15v22H89zM12 69h98L95 96H34z" /><path d="M8 105c9-7 16-7 25 0s16 7 25 0 16-7 25 0 16 7 25 0" fill="none" stroke="currentColor" strokeWidth="6" /></svg>;
    case "document":
      return <svg {...props} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7"><path d="M34 12h38l18 18v78H34zM71 13v20h18M50 57h28M50 77h28" /></svg>;
    case "pallet":
      return <svg {...props} fill="currentColor"><rect x="55" y="16" width="48" height="42" rx="8" transform="rotate(-14 55 16)" /><path d="M27 21l18 69h65M39 86h70" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="8" /><circle cx="43" cy="99" r="13" /></svg>;
    case "forklift":
      return <svg {...props} fill="currentColor"><path d="M29 61V36h35l20 25zM25 62h65v25H25zM18 84h82v13H18zM91 39h7v44h-7zM96 80h18v6H96z" /><circle cx="41" cy="99" r="10" /><circle cx="82" cy="99" r="10" /></svg>;
    case "plane":
      return <PlaneIcon className="coverage__icon" />;
    case "globe":
      return <svg {...props} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7"><circle cx="60" cy="60" r="45" /><ellipse cx="60" cy="60" rx="20" ry="45" /><path d="M18 45h84M18 75h84" /></svg>;
    case "car":
      return <svg {...props} fill="currentColor"><path d="m20 70 8-27c2-7 7-11 15-11h34c8 0 13 4 16 11l8 27 7 7v17h-9a12 12 0 0 1-24 0H43a12 12 0 0 1-24 0h-8V77z" /><path d="m37 43-7 23h61l-7-23z" fill="var(--coverage-band)" /><circle cx="31" cy="84" r="7" fill="var(--coverage-band)" /><circle cx="91" cy="84" r="7" fill="var(--coverage-band)" /></svg>;
    case "ship":
      return <svg {...props} fill="currentColor"><path d="M51 18h18v43H51zM23 60h74L84 83H37z" /><path d="M9 96c9-7 16-7 25 0s16 7 25 0 16-7 25 0 16 7 25 0" fill="none" stroke="currentColor" strokeWidth="7" /></svg>;
    case "waves":
      return <svg {...props} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="8"><path d="M12 39c12 0 15-17 27-17s15 17 27 17 15-17 27-17 15 17 27 17M12 78c12 0 15-17 27-17s15 17 27 17 15-17 27-17 15 17 27 17" /></svg>;
    case "crane":
      return <svg {...props} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="7"><path d="M60 12v23M60 15h37M97 15v31M60 35 26 58M60 35l34 23M60 35v19" /><path d="M40 61h42v40H40zM46 69v24M58 69v24M70 69v24M82 69v24" /><path d="M17 106h86" /></svg>;
  }
}
