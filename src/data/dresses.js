import { categories } from "./categories";

export const dresses = categories.flatMap((c) =>
  Array.from({ length: 15 }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return {
      id: `${c.slug}-${n}`,
      category: c.slug,
      name: `${c.name} Dress ${n}`,
      price: 15000,
      image: `/dresses/${c.slug}/${n}.webp`,
    };
  })
);