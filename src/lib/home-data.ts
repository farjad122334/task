import type { CoverageIconName, ShippingIconName } from "../components/home/home-icons";

export const whoServices = ["Air freight for urgent shipments","Sea freight for bulk cargo","OEM & aftermarket auto spare parts","Middle East & global supply network","Cargo consolidation and packing","Customs & export documentation","B2B support for traders and distributors"];
export const audiences = [
  { title: "Industrial Importers & Distributors", description: "Bulk supply movement for industrial goods, machinery parts, equipment, and trading materials.", image: "/images/whoweserve-1.jpg" },
  { title: "Global Traders & Wholesalers", description: "Air and sea freight solutions for regular stock movement, consolidation, and export shipments.", image: "/images/whoweserve-2.jpg" },
  { title: "Manufacturers & Project Suppliers", description: "Reliable freight and sourcing support for factories, contractors, and industrial projects.", image: "/images/whoweserve-3.jpg" },
  { title: "Auto Spare Parts Buyers", description: "OEM and aftermarket spare parts sourcing with international shipping and documentation support.", image: "/images/whoweserve-4.jpg" },
];
export const differences = [
  { title: "Verified Global Sourcing", description: "We source industrial goods, machinery items, trading materials, and selected auto spare parts through trusted suppliers and verified trade partners.", image: "/images/difference-1.jpg" },
  { title: "Competitive International Pricing", description: "Our global supply network helps businesses get better pricing, bulk order support, and transparent quotations for industrial and spare parts requirements.", image: "/images/difference-2.jpg" },
  { title: "Reliable Air & Sea Freight", description: "From urgent air shipments to bulk sea freight movement, we coordinate cargo smoothly across international markets, especially the Middle East.", image: "/images/difference-3.jpg" },
  { title: "Complete Documentation Support", description: "We support invoices, packing lists, certificates, shipping documents, customs paperwork, and export compliance for hassle-free trade.", image: "/images/difference-4.jpg" },
];
export const regions = [
  { name: "Middle East", note: "Primary hub — Dubai warehouse", image: "/images/middle-east.jpg" },
  { name: "Africa", note: "Fastest-growing market", image: "/images/africa.jpg" },
  { name: "Europe", note: "Frankfurt branch office", image: "/images/europe.jpg" },
  { name: "Asia Pacific", note: "High-volume export corridor", image: "/images/asia-pacific.jpg" },
  { name: "Americas", note: "Primary hub — Dubai warehouse", image: "/images/americas.jpg" },
  { name: "Oceania", note: "Air express available", image: "/images/oceania.jpg" },
];
export const expertise = [["International Trade Law",95],["HS Code & Tariff Classification",90],["Customs Documentation",85],["Freight Negotiation",93],["Supply Chain Optimisation",95]] as const;
export const shippingMethods: { icon: ShippingIconName; name: string; detail: string; time: string }[] = [
  { icon: "ship", name: "Sea Freight", detail: "FCL & LCL — weekly sailings", time: "15–35 days" },
  { icon: "plane", name: "Air Freight", detail: "Express & standard options", time: "3–7 days" },
  { icon: "package", name: "Courier / DHL", detail: "Door-to-door, small parcels", time: "2–5 days" },
  { icon: "clock", name: "Processing Time", detail: "Order confirmation to dispatch", time: "24–72 hours" },
];
export const coverageIconRows: CoverageIconName[][] = [
  ["container-ship","document","pallet","forklift","plane","globe"],
  ["car","ship","waves","container-ship","crane","forklift"],
];
export const faqs = [
  { question: "What services does 3QNEXTGEN provide?", answer: "We provide air freight, sea freight, cargo consolidation, industrial supply movement, export coordination, and documentation support for international trade." },
  { question: "Do you handle both air and sea shipments?", answer: "Yes, we provide flexible logistics solutions, coordinating both urgent air freight cargo and cost-effective sea freight (FCL and LCL) based on your budget and timeline." },
  { question: "Do you support shipments to the Middle East?", answer: "Yes, the Middle East is our primary hub. We run frequent shipments and trade lanes across the region, backed by our local logistics network and warehouse operations." },
  { question: "Can you manage documentation and customs paperwork?", answer: "Yes, we handle the full suite of documentation including commercial invoices, packing lists, customs declaration, SABER certificates, and export compliance." },
  { question: "Do you provide auto spare parts also?", answer: "Yes, we have a dedicated sourcing network for OEM and high-quality aftermarket auto spare parts, delivering them globally with complete shipping support." },
];

export const testimonials = [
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
