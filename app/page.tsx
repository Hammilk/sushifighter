"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { classes } from "@/data/classes";
import type { CharacterClass } from "@/types/class";

export default function Home() {
  const [selectedClassId, setSelectedClassId] = useState(classes[0]?.id ?? "");
  const router = useRouter();

  const selectedClass: CharacterClass | undefined = useMemo(
    () => classes.find((c) => c.id === selectedClassId),
    [selectedClassId],
  );

  function renderDifficultyBadge(difficulty: CharacterClass["difficulty"]) {
    const d = (difficulty ?? "").toString().toLowerCase();
    let base = "rounded-full px-3 py-1 text-sm font-medium";
    if (d === "easy") {
      base += " bg-green-200 text-green-800";
    } else if (d === "medium") {
      base += " bg-yellow-200 text-yellow-800";
    } else if (d === "hard") {
      base += " bg-red-200 text-red-800";
    } else {
      base += " bg-neutral-200 text-neutral-800";
    }

    return <span className={base}>{difficulty}</span>;
  }

  function handleStartGame() {
    if (!selectedClass) return;

    localStorage.setItem("selectedClassId", selectedClass.id);
    router.push("/game");
  }

  return (
    <main className="min-h-screen px-6 py-10 text-neutral-900">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <section className="rounded-3xl bg-black/70 p-8 shadow-sm text-white">
          <h1 className="text-4xl font-bold tracking-tight">Sushi Jiba</h1>
          <p className="mt-3 max-w-2xl text-base text-white-700">
            Welcome to Sushi Jiba. Choose your class, review your passive and
            abilities, and get ready to play.
          </p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[320px_1fr]">
          {/* LEFT PANEL */}
          <div className="rounded-3xl bg-black/70 p-6 shadow-sm text-white">
            <h2 className="text-xl font-semibold">Choose Your Class</h2>

            <div className="mt-4 flex flex-col gap-3">
              {classes.map((characterClass) => {
                const isSelected = characterClass.id === selectedClassId;

                return (
                  <button
                    key={characterClass.id}
                    type="button"
                    onClick={() => setSelectedClassId(characterClass.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? "border-black bg-black text-white"
                        : "border-neutral-300 bg-white text-neutral-900 hover:border-neutral-500"
                    }`}
                  >
                    <div className="font-semibold text-base">
                      <span>
                        {characterClass.name} - {characterClass.classType}
                      </span>
                    </div>
                    <div
                      className={`mt-1 flex items-center gap-3 text-sm ${isSelected ? "text-neutral-200" : "text-neutral-700"}`}
                    >
                      <span>
                        HP {characterClass.hp} • ATK {characterClass.attack}
                      </span>
                      {renderDifficultyBadge(characterClass.difficulty)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT PANEL */}
          <div className="rounded-3xl bg-black/70 p-6 shadow-sm text-white">
            {!selectedClass ? (
              <p className="text-neutral-600">No class selected.</p>
            ) : (
              <div className="flex flex-col gap-6">
                {/* HEADER */}
                <div>
                  <h2 className="text-3xl font-bold">{selectedClass.name}</h2>
                  <div className="mt-3 flex flex-wrap gap-3 text-sm">
                    <span className="rounded-full bg-neutral-200 px-3 py-1 font-medium text-black">
                      HP: {selectedClass.hp}
                    </span>
                    <span className="rounded-full bg-neutral-200 px-3 py-1 font-medium text-black">
                      Attack: {selectedClass.attack}
                    </span>
                    {renderDifficultyBadge(selectedClass.difficulty)}
                  </div>
                </div>

                {/* PASSIVE */}
                <div className="rounded-2xl border border-neutral-300 bg-neutral-100 p-5 text-black">
                  <h3 className="text-lg font-semibold">Class Passive</h3>
                  <p className="mt-2 font-semibold">
                    {selectedClass.passive.name}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-neutral-700">
                    {selectedClass.passive.description}
                  </p>
                </div>

                {/* ABILITIES */}
                <div>
                  <h3 className="text-lg font-semibold">Abilities</h3>

                  <div className="mt-4 grid gap-4 md:grid-cols-2 text-black">
                    {selectedClass.abilities.map((ability) => (
                      <div
                        key={ability.id}
                        className="rounded-2xl border border-neutral-300 p-5 bg-white"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="font-semibold text-base">
                            {ability.name}
                          </h4>
                          <span className="shrink-0 rounded-full bg-neutral-200 px-3 py-1 text-xs font-semibold">
                            CD {ability.cooldown}
                          </span>
                        </div>

                        <p className="mt-3 text-sm leading-6 text-neutral-700">
                          {ability.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* BUTTON */}
                <div>
                  <button
                    type="button"
                    onClick={handleStartGame}
                    className="rounded-2xl bg-black px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
                  >
                    Start Game
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
