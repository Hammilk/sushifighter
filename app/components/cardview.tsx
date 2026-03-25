import type { Card } from "@/types/card";

export default function CardView({ card }: { card: Card }) {
  return (
    <div className="w-64 rounded-2xl border bg-white p-4 shadow-md">
      <h2 className="text-lg font-bold text-black">{card.name}</h2>
      <p className="mt-2 text-sm text-gray-600">{card.ability}</p>
    </div>
  );
}
