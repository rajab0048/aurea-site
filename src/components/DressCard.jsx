import { waLink } from "./WhatsAppButton";

export default function DressCard({ dress }) {
  const msg = `Hi Aurea by A&A! I'm interested in "${dress.name}". I'd like to customize my size.`;
  return (
    <div className="bg-white border border-gold/30">
      <div className="aspect-[3/4] bg-gradient-to-b from-cream to-emerald/10">
        <img
          src={dress.image}
          alt={dress.name}
          loading="lazy"
          className="w-full h-full object-cover"
          onError={(e) => (e.currentTarget.style.display = "none")}
        />
      </div>
      <div className="p-3 text-center">
        <h3 className="font-heading text-lg">{dress.name}</h3>
        <p className="text-sm text-ink/70">
          Starting from Rs {dress.price.toLocaleString()}
        </p>
        <a
          href={waLink(msg)}
          target="_blank"
          rel="noreferrer"
          className="mt-3 block bg-emerald text-white py-2 text-sm tracking-wide"
        >
          Order / Customize
        </a>
      </div>
    </div>
  );
}