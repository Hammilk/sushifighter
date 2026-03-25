import CardView from "@/app/components/cardview";
import type { Card } from "@/types/card";

type InventoryProps = {
  cards: Card[];
  onReturnCard?: (cardId: string) => void;
};

export default function Inventory({ cards, onReturnCard }: InventoryProps) {
  return (
    <div className="min-h-55 rounded-2xl bg-black/70 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Inventory</h2>
        <span className="rounded-full bg-white px-3 py-1 text-sm text-black">
          {cards.length} card{cards.length === 1 ? "" : "s"}
        </span>
      </div>

      {cards.length === 0 ? (
        <div className="mt-6 flex min-h-30 items-center justify-center rounded-2xl border border-dashed border-neutral-300 bg-neutral-50">
          <p className="text-sm text-neutral-500">Your inventory is empty.</p>
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-4">
          {cards.map((card) => (
            <div key={card.id} className="flex flex-col items-start gap-2">
              <CardView card={card} />
              {onReturnCard ? (
                <button
                  type="button"
                  onClick={() => onReturnCard(card.id)}
                  className="text-sm text-gray-300 hover:underline"
                >
                  Return to deck
                </button>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
