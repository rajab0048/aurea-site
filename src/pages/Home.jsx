import { Link } from "react-router-dom";
import * as Icons from "lucide-react";
import { categories } from "../data/categories";

const steps = [
  { icon: "Search", title: "Choose a Dress", text: "Browse by occasion and pick your favourite." },
  { icon: "MessageCircle", title: "Message Us", text: "Tap Order on WhatsApp, the dress name is sent automatically." },
  { icon: "Ruler", title: "Get It Customized", text: "Share your size and details, we'll make it just for you." },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-ink text-center px-4 py-16 md:py-24">
        <p className="tracking-[0.3em] text-xs text-gold">AUREA BY A&amp;A</p>
        <h1 className="font-heading text-4xl md:text-6xl text-white mt-4">
          Dressed for Every Celebration
        </h1>
        <p className="text-white/70 mt-4 max-w-xl mx-auto">
          Beautifully crafted outfits, customized to your size.
        </p>
        <a href="#occasions"
           className="inline-block mt-8 bg-emerald text-white px-8 py-3 tracking-wide">
          Explore Collection
        </a>
      </section>

      {/* Categories */}
      <section id="occasions" className="max-w-5xl mx-auto px-4 py-14">
        <h2 className="font-heading text-3xl md:text-4xl text-center">Shop by Occasion</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {categories.map((c) => {
            const Icon = Icons[c.icon];
            return (
              <Link key={c.slug} to={`/${c.slug}`}
                className="border border-gold/40 py-8 flex flex-col items-center gap-3 hover:bg-white transition">
                <Icon className="text-emerald" size={32} />
                <span className="font-heading text-xl">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* How to Order */}
      <section className="bg-white py-14 px-4">
        <h2 className="font-heading text-3xl md:text-4xl text-center">How to Order</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 mt-10 text-center">
          {steps.map((s, i) => {
            const Icon = Icons[s.icon];
            return (
              <div key={i} className="flex flex-col items-center">
                <div className="w-14 h-14 rounded-full border border-gold flex items-center justify-center">
                  <Icon className="text-emerald" size={26} />
                </div>
                <h3 className="font-heading text-xl mt-4">{i + 1}. {s.title}</h3>
                <p className="text-sm text-ink/70 mt-2 max-w-xs">{s.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}