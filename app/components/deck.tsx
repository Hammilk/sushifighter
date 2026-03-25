"use client";

import React from "react";
import type { Card } from "@/types/card";
import CardView from "@/app/components/cardview";

type DeckProps = {
  deckCount: number;
  onDrawCard: () => void;
};

const Deck: React.FC<DeckProps> = ({ deckCount, onDrawCard }) => {
  return (
    <div className="rounded-3xl bg-black/70 p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Augment Deck</h2>
        <span className="rounded-full bg-white px-3 py-1 text-sm text-black">
          {deckCount} left
        </span>
      </div>

      <button
        type="button"
        onClick={onDrawCard}
        disabled={deckCount === 0}
        className="mt-4 rounded-2xl bg-white px-4 py-2 text-black disabled:cursor-not-allowed disabled:opacity-50"
      >
        {deckCount === 0 ? "Deck Empty" : "Draw Card"}
      </button>
    </div>
  );
};

export default Deck;
