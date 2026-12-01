import { waLink } from "./WhatsAppButton";

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80 mt-16 border-t border-gold/40">
      <div className="max-w-5xl mx-auto px-4 py-10 text-center">
        <p className="font-heading text-2xl text-gold">Aurea by A&amp;A</p>
        <p className="mt-2 text-sm">Custom-made outfits for every celebration</p>
        <div className="flex justify-center gap-6 mt-5 text-sm">
          <a href={waLink("Hi Aurea by A&A!")} target="_blank" rel="noreferrer"
             className="hover:text-gold">WhatsApp</a>
          <a href="https://instagram.com/YOUR_HANDLE" target="_blank" rel="noreferrer"
             className="hover:text-gold">Instagram</a>
        </div>
        <p className="mt-6 text-xs text-white/50">
          © {new Date().getFullYear()} Aurea by A&amp;A. All rights reserved.
        </p>
      </div>
    </footer>
  );
}