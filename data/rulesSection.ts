import type { Rules } from "../types/rules";

export const rules: Rules[] = [
  {
    id: "overview",
    title: "Overview",
    content: [
      "This is a team-based LARP combat game with drinking mechanics.",
      "Players choose a class with unique abilities.",
      "Teams take alternating turns.",
      "The goal is to defeat the opposing team through combat and chaos."
    ]
  },
  {
    id: "setup",
    title: "Setup",
    content: [
      "Divide players into two teams.",
      "Each player selects a class.",
      "Each player starts with their class's base HP and attack.",
      "Determine starting positions.",
      "Each player starts with no augments."
    ]
  },

  {
    id: "turn-order",
    title: "Turn Order",
    content: [
      "Teams alternate turns.",
      "On your turn, you may move and then attack or use an ability.",
      "You normally cannot use more than one ability per turn.",
      "Some abilities are Instant and may be used outside your turn."
    ]
  },
  {
  id: "collisions",
  title: "Collisions",
  content: [
    "A collision occurs when a player is moved into a space occupied by another player.",
    "When a collision happens, both players take collision damage.",
    "Collision damage is 3 by default, but some effects (like Tavern Brawler) may increase it.",
    "The player who caused the movement chooses a surrounding empty square for the moved player.",
    "Collisions do not chain. Only the two players involved take damage.",
    "If multiple players are moved at once, resolve collisions simultaneously.",
    "Surrounding spaces are orthogonal (up, down, left, right) and diagonal."
  ]
},
  {
    id: "movement",
    title: "Movement",
    content: [
      "Movement is determined by rolling a d6.",
      "You may move up to the number rolled.",
      "Some abilities and augments modify movement.",
      "You cannot move through other players unless an ability allows it."
    ]
  },

  {
    id: "attacking",
    title: "Attacking",
    content: [
      "You may attack a target in range (usually adjacent unless specified).",
      "Attacks deal damage equal to your attack stat unless modified.",
      "Some abilities enhance or replace attacks.",
      "Throwing your weapon counts as a ranged attack where applicable."
    ]
  },
  {
    id: "abilities",
    title: "Abilities",
    content: [
    "Abilities have a speed: Fast, Slow, or Instant.",
    "You may normally only use one ability per turn unless something allows otherwise.",
    "Fast: You may use a Fast ability at any point during your turn. You may still attack after using a Fast ability.",
    "Slow: If you use a Slow ability, you cannot attack for the rest of your turn.",
    "Instant: You may use an Instant ability at any time, including during your opponent’s turn.",
    "If multiple effects would occur at the same time, resolve them in the simplest order agreed upon by the players."
  ]
  },

  {
    id: "damage",
    title: "Damage & Instances",
    content: [
      "Damage is applied in instances.",
      "An instance of damage is one resolved effect, even if it hits multiple targets.",
      "Modifiers that affect an instance apply once to the entire effect.",
      "Damage cannot be reduced below 0 unless otherwise stated."
    ]
  },

  {
    id: "status-effects",
    title: "Status Effects",
    content: [
      "Root: Target cannot move.",
      "Slow: Target's next movement roll is reduced.",
      "Silence: Target cannot use abilities.",
      "Weaken: Target deals reduced damage.",
      "Stun: Target cannot act on their next turn."
    ]
  },

  {
    id: "death",
    title: "Death & Respawn",
    content: [
      "When your HP reaches 0, you die.",
      "You draw an augment card.",
      "You return to the respawn zone.",
      "You miss two turns.",
      "After that, you return to play at full HP."
    ]
  },

  {
    id: "drinking",
    title: "Drinking Rules",
    content: [
      "If you drink due to non-combat reasons, you take 1 damage.",
      "Combat-related drinks do not deal damage unless specified.",
      "Some augments force drinking, which can indirectly deal damage."
    ]
  },

  {
    id: "augments",
    title: "Augments",
    content: [
      "You gain an augment every 3 turns.",
      "You also gain an augment on kill and on death.",
      "Augments are permanent unless stated otherwise.",
      "You may only have one rule-based augment at a time.",
      "If you draw another rule-based augment, you may replace your current one or reshuffle it.",
      "Some augments are one-time use and reshuffle back into the deck after activation."
    ]
  },
  {
    id: "positioning",
    title: "Positioning",
    content: [
      "Adjacent means directly next to a player.",
      "Diagonal does not count as adjacent unless specified.",
      "Behind means positioning on the opposite side of where a player is facing.",
      "Some abilities manipulate positioning through pushing, pulling, or teleporting.",
      "Collisions deal damage when players are forced into each other."
    ]
  },
  {
  id: "nexus",
  title: "Nexus",
  content: [
    "Each team has a Nexus that serves as their objective.",
    "The Nexus has 5 HP and does not attack or move.",
    "The goal is to destroy the enemy Nexus.",
    "Players must be adjacent to the Nexus to attack it.",
    "Nexus deals 5 damage to any player that ends their turn adjacent to it.",
  ]
  },
  {
    id: "general-rules",
    title: "General Rules",
    content: [
      "If something is unclear, resolve it in the simplest way possible.",
      "The game is designed to be chaotic and fun—favor gameplay over strict rules lawyering.",
      "If a rule or augment causes confusion, agree on a quick ruling and continue."
    ]
  }
];