"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { classes } from "@/data/classes";
import { augmentDeck } from "@/data/augmentDeck";
import Deck from "@/app/components/deck";
import Inventory from "@/app/components/inventory";
import type { CharacterClass } from "@/types/class";
import type { Card } from "@/types/card";
import { rules } from "@/data/rulesSection";
import RulesModal from "@/app/components/RulesModal";

type Cooldowns = Record<string, number>;

export default function GamePage() {
  const router = useRouter();

  const [selectedClassId, setSelectedClassId] = useState("");
  const [turn, setTurn] = useState(1);
  const [currentHp, setCurrentHp] = useState(0);
  const [currentAttack, setCurrentAttack] = useState(0);
  const [cooldowns, setCooldowns] = useState<Cooldowns>({});
  const [deck, setDeck] = useState<Card[]>(() => shuffle(augmentDeck));
  const [inventory, setInventory] = useState<Card[]>([]);
  const [isRulesOpen, setIsRulesOpen] = useState(false);
  const [deathTimer, setDeathTimer] = useState(0);
  const [turnOrder, setTurnOrder] = useState("");

  useEffect(() => {
    const storedClassId = localStorage.getItem("selectedClassId");

    if (!storedClassId) {
      router.push("/");
      return;
    }

    const chosenClass = classes.find((c) => c.id === storedClassId);

    if (!chosenClass) {
      router.push("/");
      return;
    }

    setSelectedClassId(chosenClass.id);
    setCurrentHp(chosenClass.hp);
    setCurrentAttack(chosenClass.attack);

    const initialCooldowns: Cooldowns = {};
    for (const ability of chosenClass.abilities) {
      initialCooldowns[ability.id] = 0;
    }
    setCooldowns(initialCooldowns);
  }, [router]);

  const selectedClass: CharacterClass | undefined = useMemo(
    () => classes.find((c) => c.id === selectedClassId),
    [selectedClassId],
  );

  function shuffle<T>(array: T[]): T[] {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  }

  function handleUseAbility(abilityId: string, baseCooldown: number) {
    setCooldowns((prev) => {
      if ((prev[abilityId] ?? 0) > 0) return prev;

      return {
        ...prev,
        [abilityId]: baseCooldown,
      };
    });
  }

  function handleEndTurn() {
    setTurn((prev) => prev + 1);

    setCooldowns((prev) => {
      const updated: Cooldowns = {};

      for (const key in prev) {
        updated[key] = Math.max(prev[key] - 1, 0);
      }

      return updated;
    });

    setDeathTimer((prev) => Math.max(prev - 1, 0));
  }

  function adjustCooldown(abilityId: string, amount: number) {
    setCooldowns((prev) => ({
      ...prev,
      [abilityId]: Math.max((prev[abilityId] ?? 0) + amount, 0),
    }));
  }

  function drawCard() {
    if (deck.length === 0) return;

    const newDeck = [...deck];
    const drawnCard = newDeck.pop();

    if (!drawnCard) return;

    setDeck(newDeck);
    setInventory((prev) => [...prev, drawnCard]);
  }

  function returnCardToDeck(cardId: string) {
    const cardToReturn = inventory.find((card) => card.id === cardId);

    if (!cardToReturn) return;

    setInventory((prev) => prev.filter((card) => card.id !== cardId));
    setDeck((prev) => [cardToReturn, ...prev]);
  }

  if (!selectedClass) {
    return (
      <main className="min-h-screen bg-neutral-100 px-6 py-10">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-neutral-600">Loading class...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-3xl bg-black/70 p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl text-white font-bold">
                {selectedClass.name}
              </h1>
              <p className="mt-2 text-white">
                Turn {turn} • Sushi Jiba Player Dashboard
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span>Turn Order:</span>
                <input
                  type="number"
                  value={turnOrder}
                  onChange={(e) => setTurnOrder(e.target.value)}
                  className="w-20 rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm text-black"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="rounded-2xl bg-white border border-neutral-300 px-4 py-2 text-sm text-black font-semibold"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setIsRulesOpen(true)}
                className="rounded-2xl bg-white border border-neutral-300 px-4 py-2 text-sm text-black font-semibold"
              >
                Rules
              </button>
            </div>
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-6">
            <div className="rounded-3xl bg-black/70 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-white">
                Current Stats
              </h2>

              <div className="mt-5 flex flex-col gap-5">
                <div>
                  <div className="flex items-center justify-between text-white">
                    <span className="font-medium">HP</span>
                    <span className="text-lg font-bold">{currentHp}</span>
                  </div>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCurrentHp((prev) => prev - 1)}
                      className="rounded-xl border px-3 py-2 bg-white text-black"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentHp((prev) => prev + 1)}
                      className="rounded-xl border px-3 py-2 bg-white text-black"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentHp(selectedClass.hp)}
                      className="rounded-xl border px-3 py-2 bg-white text-black"
                    >
                      Reset
                    </button>
                  </div>
                </div>
                <div className="mt-4 rounded-2xl">
                  <div className="flex items-center justify-between text-white">
                    <span className="font-medium">Death Timer</span>
                    <span className="text-lg font-bold">{deathTimer}</span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2 text-black">
                    <button
                      type="button"
                      onClick={() =>
                        setDeathTimer((prev) => Math.max(prev - 1, 0))
                      }
                      className="rounded-xl border bg-white px-3 py-2"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeathTimer((prev) => prev + 1)}
                      className="rounded-xl border bg-white px-3 py-2"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeathTimer(2)}
                      className="rounded-xl border bg-white px-3 py-2"
                    >
                      Set Death Timer
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeathTimer(0)}
                      className="rounded-xl border bg-white px-3 py-2"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">Attack</span>
                    <span className="text-lg font-bold text-white">
                      {currentAttack}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-2 text-black">
                    <button
                      type="button"
                      onClick={() => setCurrentAttack((prev) => prev - 1)}
                      className="rounded-xl border px-3 py-2 bg-white"
                    >
                      -1
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentAttack((prev) => prev + 1)}
                      className="rounded-xl border px-3 py-2 bg-white"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentAttack(selectedClass.attack)}
                      className="rounded-xl border px-3 py-2 bg-white"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-black/70 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-white">Passive</h2>
              <p className="mt-3 font-medium text-white">
                {selectedClass.passive.name}
              </p>
              <p className="mt-2 text-sm leading-6 text-gray-300">
                {selectedClass.passive.description}
              </p>
            </div>

            {/* Deck moved below Abilities - removed from here */}
          </div>

          <div className="flex flex-col gap-8">
            <div className="rounded-3xl bg-black/70 p-6 shadow-sm">
              <h2 className="text-xl font-semibold text-white">Abilities</h2>

              <div className="mt-5 grid gap-4 md:grid-cols-2 text-black">
                {selectedClass.abilities.map((ability) => {
                  const currentCooldown = cooldowns[ability.id] ?? 0;
                  const isOnCooldown = currentCooldown > 0;

                  return (
                    <div
                      key={ability.id}
                      className="rounded-2xl border border-neutral-200 p-5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-semibold text-white">
                            {ability.name}
                          </h3>
                          <p className="mt-2 text-sm leading-6 text-gray-300">
                            {ability.description}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium">
                          CD {currentCooldown}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleUseAbility(ability.id, ability.cooldown)
                          }
                          disabled={isOnCooldown}
                          className="rounded-xl bg-black px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isOnCooldown ? "On Cooldown" : "Use Ability"}
                        </button>

                        <button
                          type="button"
                          onClick={() => adjustCooldown(ability.id, -1)}
                          className="rounded-xl border px-3 py-2 bg-white text-sm"
                        >
                          CD -1
                        </button>

                        <button
                          type="button"
                          onClick={() => adjustCooldown(ability.id, 1)}
                          className="rounded-xl border px-3 py-2 bg-white text-sm"
                        >
                          CD +1
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setCooldowns((prev) => ({
                              ...prev,
                              [ability.id]: 0,
                            }))
                          }
                          className="rounded-xl border px-3 py-2 bg-white text-sm"
                        >
                          Reset CD
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <Deck deckCount={deck.length} onDrawCard={drawCard} />

            <Inventory cards={inventory} onReturnCard={returnCardToDeck} />
          </div>
        </section>
      </div>

      {/* Sticky End Turn footer */}
      <div className="fixed left-0 right-0 bottom-4 z-50 flex justify-center pointer-events-none">
        <div className="mx-auto max-w-6xl px-6 pointer-events-auto">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleEndTurn}
              className="rounded-2xl bg-black px-4 py-2 text-sm font-semibold text-white"
            >
              End Turn
            </button>
          </div>
        </div>
      </div>
      <RulesModal
        open={isRulesOpen}
        onClose={() => setIsRulesOpen(false)}
        sections={rules}
      />
    </main>
  );
}
