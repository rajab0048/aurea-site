import { useParams, Link } from "react-router-dom";
import { categories } from "../data/categories";
import { dresses } from "../data/dresses";
import DressCard from "../components/DressCard";

export default function Category() {
  const { slug } = useParams();
  const cat = categories.find((c) => c.slug === slug);
  if (!cat) return <p className="p-10 text-center">Category not found.</p>;
  const items = dresses.filter((d) => d.category === slug);

  return (
    <main className="max-w-5xl mx-auto px-4 py-10 pb-24">
      <Link to="/" className="text-sm text-emerald">← All occasions</Link>
      <h1 className="font-heading text-4xl text-center my-6">{cat.name}</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {items.map((d) => (
          <DressCard key={d.id} dress={d} />
        ))}
      </div>
    </main>
  );
}