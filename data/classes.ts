import type { CharacterClass } from '@/types/class';

export const classes: CharacterClass[] = [
  {
    id: 'fighter',
    name: 'Fighter',
    hp: 13,
    classType: 'Bruiser',
    attack: 5,
    difficulty: 'Easy',
    passive: {
      name: 'Grit',
      description: 'After the first time you take damage before your next turn, all further damage you take is reduced by 1.',
    },
    abilities: [
      {
        id: 'whammo',
        name: 'Whammo',
        description: '(Fast) Next attack deals +3 damage.',
        cooldown: 3,
      },
      {
        id: 'confront',
        name: 'Confront',
        description: '(Fast) Dash to a square in front of someone within 3 squares.',
        cooldown: 2,
      },
      {
        id: 'spin-to-win',
        name: 'Spin to Win',
        description: '(Slow) Deal 5 damage to all units next to you.',
        cooldown: 3,
      },
      {
        id: 'chug',
        name: 'Chug',
        description: '(Slow) Take a drink. Gain 4 hp and also gain +2 bonus damage on your attack or ability next turn.',
        cooldown: 4,
      },
      {
        id: 'action-surge',
        name: 'Action Surge',
        description: '(Instant) If it is your turn, take an additional turn immediately.',
        cooldown: 8,
      }
    ],
  },
  {
    id: 'cleric',
    name: 'Cleric',
    classType: 'Support',
    hp: 12,
    attack: 1,
    difficulty: 'Easy',
    passive: {
      name: 'Medic',
      description: 'You may throw your weapon when attacking. Attacking an ally restores their health by 4.',
    },
    abilities: [
      {
        id: 'move-quick',
        name: 'Move Quick',
        description: '(Fast) Choose a player. On their next turn, they can move 2 additional spaces.',
        cooldown: 3,
      },
      {
        id: 'bless',
        name: 'Bless',
        description: '(Slow) Buff an ally within 5 spaces to reduce their next instance of damage by 5.',
        cooldown: 3,
      },
      {
        id: 'cleanse',
        name: 'Cleanse',
        description: '(Slow) Remove all debuffs from an ally within 5 spaces.',
        cooldown: 3,
      },
      {
        id: 'ambulance',
        name: 'Ambulance',
        description: '(Slow) Revive an adjacent fallen ally and restore them to 1 health.',
        cooldown: 6,
      },
      {
        id: 'divine-intervention',
        name: 'Divine Intervention',
        description: '(Slow) Heal all allies by 10.',
        cooldown: 8,
      },
    ],
  },
  {
    id: 'vanguard',
    name: 'Vanguard',
    classType: 'Tank',
    hp: 15,
    attack: 2,
    difficulty: 'Easy',
    passive: {
      name: 'Debilitating Strike',
      description: 'Basic attacks reduce the target\'s next instance of damage by 2.',
    },
    abilities: [
      {
        id: 'stay-back',
        name: 'Stay Back',
        description: '(Slow) Knock back all adjacent units one space.',
        cooldown: 4,
      },
      {
        id: 'shit-talker',
        name: 'Shit Talker',
        description: '(Slow) Taunt all adjacent enemies. Taunted enemies must attack you before moving if able.',
        cooldown: 3,
      },
      {
        id: 'in-the-fray',
        name: 'In the Fray',
        description: '(Fast) If there are more than three enemies within 2 squares, gain +2 damage reduction.',
        cooldown: 4,
      },
      {
        id: 'earthquake-smash',
        name: 'Earthquake Smash',
        description: '(Fast) Slam the ground, dealing 2 damage to all surrounding units and weakening them, reducing their next instance of damage by 2.',
        cooldown: 4,
      },
      {
        id: 'heroic-leap',
        name: 'Heroic Leap',
        description: '(Fast) You may leap to a square, stun all units within 2 spaces after landing.',
        cooldown: 8,
      }
    ],
  },
  {
    id: 'rogue',
    name: 'Rogue',
    classType: 'Melee DPS',
    hp: 10,
    attack: 4,
    passive: {
      name: 'Backstab',
      description: 'Backstabs do double damage.',
    },
    difficulty: 'Easy',
    abilities: [
      {
        id: 'sneak',
        name: 'Sneak',
        description: '(Fast) Skip your attack. You cannot be attacked until your next turn.',
        cooldown: 3,
      },
      {
        id: 'dash',
        name: 'Dash',
        description: '(Fast) Move twice as far as normal.',
        cooldown: 3,
      },
      {
        id: 'distract',
        name: 'Distract',
        description: '(Fast) Turn target away from you.',
        cooldown: 2,
      },
      {
        id: 'pocket-sand',
        name: 'Pocket Sand',
        description: '(Fast) Throw weapon. If it hits, deal 1 damage and blind until next turn.',
        cooldown: 3,
      },
      {
        id: 'assassinate',
        name: 'Assassinate',
        description: '(Fast) Your next attack will instantly kill if you are behind your opponent.',
        cooldown: 8,
      },
    ],  
  },
  {
    id: 'mage',
    name: 'Mage',
    classType: 'Ranged DPS',
    hp: 10,
    attack: 1,
    passive: {
      name: 'Mystic Study',
      description: 'You may throw your weapon when attacking. On hit, reduce cooldowns by 1.',
    },
    difficulty: 'Easy',
    abilities: [
      {
        id: 'fireball',
        name: 'Fireball',
        description: '(Slow) Throw weapon, deal 5 damage to a unit and everyone adjacent of it.',
        cooldown: 4,
      },
      {
        id: 'lightning-bolt',
        name: 'Lightning Bolt',
        description: '(Slow) Throw weapon, deal 7 damage to unit hit.',
        cooldown: 4,
      },
      {
        id: 'ice-shard',
        name: 'Ice Shard',
        description: '(Slow) Throw weapon, on hit, deal 3 damage and slow them, reducing their next movement roll by 2.',
        cooldown: 4,
      },
      {
        id: 'teleport',
        name: 'Teleport',
        description: '(Fast) Throw weapon. If you successfully hit an ally, teleport to a square adjacent of them.',
        cooldown: 4,
      },
      {
        id: 'mirror-magic',
        name: 'Mirror Magic',
        description: '(Instant) You may cast the next ability twice.',
        cooldown: 8,
      },
    ],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    classType: 'Ranged DPS',
    hp: 10,
    attack: 3,
    difficulty: 'Medium',
    passive: {
      name: 'Sniper',
      description: 'You may throw your weapon when attacking. Deal an additional 1 damage for each square you are away from the target.',
    },
    abilities: [
      {
        id: 'trap',
        name: 'Trap',
        description: '(Fast) Throw a trap. If someone steps on it, they take 5 damage are rooted. Traps may not be thrown on occupied squares',
        cooldown: 3,
      },
      {
        id: 'back-flip',
        name: 'Back Flip',
        description: '(Instant) If you are attacked in melee range, you may negate the damage and move 3 spaces directly away.',
        cooldown: 5,
      },
      {
        id: 'trapping-arrow',
        name: 'Trapping Arrow',
        description: '(Fast) Enhance next attack to root the target.',
        cooldown: 3,
      },
      {
        id: 'double-shot',
        name: 'Double Shot',
        description: '(Fast) You may attack twice in one turn. You must target different units.',
        cooldown: 4,
      }, 
      {
        id: 'take-aim',
        name: 'Take Aim',
        description: '(Fast) Skip your movement roll, your next attack deals double damage.',
        cooldown: 7,
      },
    ],
  },
  {
    id: 'witch',
    name: 'Witch',
    classType: 'Support',
    hp: 12,
    attack: 3,
    difficulty: 'Medium',
    passive: {
      name: 'Lure',
      description: 'You may throw your weapon when attacking. On hit, target must move 1 space toward you, collisions deal 3 damage to each player',
    },
    abilities: [
      {
        id: 'weaken',
        name: 'Weaken',
        description: '(Fast) Enhance next attack to weaken target until end of their next turn. Weakened targets deal 3 less damage.',
        cooldown: 3,
      },
      {
        id: 'silence',
        name: 'Silence',
        description: '(Fast) Enhance next attack to silence until end of their next turn. Silenced targets cannot use abilities.',
        cooldown: 3,
      },
      {
        id: 'demon-mark',
        name: 'Demon Mark',
        description: '(Fast) Enhance next attack to mark target with a demonic curse. Target takes 1 additional damage from all sources until the end of your next turn.',
        cooldown: 4,
      },
      {
        id: 'drain-life',
        name: 'Drain Life',
        description: '(Slow) Next attack deals 5 damage to target and heal yourself for 5 HP.',
        cooldown: 3,
      },
      {
        id: 'demonic-ritual',
        name: 'Demonic Ritual',
        description: '(Slow) Slow all enemies within 4 spaces, adding a -3 modifier to their next movement roll. Apply Demon Mark to all enemies affected.',
        cooldown: 8,
      },
    ],
  },
  {
    id: 'barbarian',
    name: 'Barbarian',
    classType: 'Bruiser',
    hp: 15,
    attack: 4,
    difficulty: 'Medium',
    passive: {
      name: 'Berserker Rage',
      description: 'When you deal damage to an enemy or take damage, gain +1 attack. Reset your attack if you end your turn without dealing or taking damage.',
    },
    abilities: [
      {
        id: 'throw-weapon',
        name: 'Throw Weapon',
        description: '(Slow) Throw your weapon at a target. On hit, target gets -3 movement. You may not attack until you pick up your weapon again. Gain an additional movement die until you pick up your weapon again.',
        cooldown: 3,
      },
      {
        id: 'calm-mind',
        name: 'Calm Mind',
        description: '(Slow) Consume all bonus attack stats and convert it into health.',
        cooldown: 4,
      },
      {
        id: 'fury',
        name: 'Fury',
        description: '(Fast) Deal 3 damage to yourself to gain +2 attack.',
        cooldown: 3,
      },
      {
        id: 'bloodlust',
        name: 'Bloodlust',
        description: '(Instant) Deal 2 damage to yourself and cleanse all status effects.',
        cooldown: 2,
      },
      {
        id: 'decimate',
        name: 'Decimate',
        description: '(Fast) Next attack deals double damage. Reset your attack to its base value after using this ability.',
        cooldown: 8,
      },
    ],
  },
  {
    id: 'paladin',
    name: 'Paladin',
    classType: 'Tank',
    hp: 17,
    attack: 3,
    difficulty: 'Medium',
    passive: {
      name: 'Holy Aura',
      description: 'All allies within 2 spaces reduce instances of damage they take by 1.',
    },
    abilities: [
      {
        id: 'smite',
        name: 'Smite',
        description: '(Fast) Your next attack marks a target. They take 5 additional damage from the next instance of damage.',
        cooldown: 3,
      },
      {
        id: 'stand-united',
        name: 'Stand United',
        description: '(Instant) Immediately move to an ally within 5 spaces.',
        cooldown: 4,
      },
      {
        id: 'healing-aura',
        name: 'Healing Aura',
        description: '(Fast) Heal all allies within 2 spaces by 3 HP.',
        cooldown: 3,
      },
      {
        id: 'steadfast-aura',
        name: 'Steadfast Aura',
        description: '(Fast) Until the end of your next turn, increase the damage reduction value of your passive to 3.',
        cooldown: 4,
      },
      {
        id: 'divine-protection',
        name: 'Divine Protection',
        description: '(Fast) Until the end of your next turn, all allies within 3 spaces cannot be reduced below 1 hp.',
        cooldown: 8,
      },
    ],
  },
  {
    id: 'samurai',
    name: 'Samurai',
    classType: 'Melee DPS',
    hp: 10,
    attack: 3,
    difficulty: 'Hard',
    passive: {
      name: 'Fleet Footed',
      description: 'Gain +2 movement.',
    },
    abilities: [
      {
        id: 'counter-attack',
        name: 'Counter Attack',
        description: '(Instant) If you dodge or block a melee attack, you may move to a square adjacent to your opponent and attack.',
        cooldown: 3,
      },
      {
        id: 'shunpo',
        name: 'Shunpo',
        description: '(Instant) You may immediately move up to 2 spaces. If this movement causes an attack to miss, it counts as a dodge.',
        cooldown: 3,
      },
      {
        id: 'strike-like-lightning',
        name: 'Strike Like Lightning',
        description: '(Fast) Dash 5 spaces. If you land on an occupied space, move behind them or in front of them if they are on the edge of the map. Deal 5 damage to all enemies in your path.',
        cooldown: 3,
      },
      {
        id: 'strike-like-thunder',
        name: 'Strike Like Thunder',
        description: '(Instant) If you moved more than 6 spaces this turn, you may make an additional melee attack.',
        cooldown: 1,
      },
      {
        id: 'blade-storm',
        name: 'Blade Storm',
        description: '(Slow) Deal 6 damage to a unit within 3 spaces and move adjacent to them. If there is an enemy not damaged by this ability within 3 spaces, you may repeat this ability.',
        cooldown: 8,
      },
    ],
  },
  {
    id: 'tavern-brawler',
    name: 'Tavern Brawler',
    classType: 'Bruiser',
    hp: 11,
    attack: 4,
    difficulty: 'Hard',
    passive: {
      name: 'Pub Bouncer',
      description: 'Collisions caused by your abilities deal 5 damage.',
    },
    abilities: [
      {
        id: 'toss',
        name: 'Toss',
        description: '(Slow) Toss an adjacent enemy to a space within 3 spaces.',
        cooldown: 4,
      },
      {
        id: 'face-smasher',
        name: 'Face Smasher',
        description: '(Slow) Can only be used when there are two adjacent units. Collide them into each other.',
        cooldown: 4,
      },
      {
        id: 'hold-my-beer',
        name: 'Hold My Beer',
        description: '(Instant) Gain 3 damage reduction until the end of your next turn. On that turn, take two drinks.',
        cooldown: 5,
      },
      {
        id: 'suplex',
        name: 'Suplex',
        description: '(Slow) Deal 3 damage to an adjacent enemy and move them directly behind you.',
        cooldown: 4,
      },
      {
        id: 'dive-bomber',
        name: 'Dive Bomber',
        description: '(Slow) Carry an adjacent enemy to a square within 3 spaces. Deal half of enemy\'s max health as damage to all other units in a 1 square radius.',
        cooldown: 8,
      }
    ]
  },
  {
    id: 'monk',
    name: 'Monk',
    classType: 'Melee DPS',
    hp: 12,
    attack: 3,
    difficulty: 'Hard',
    passive: {
      name: 'Flow State',
      description: 'Your second ability cast each turn has a bonus effect called "Flow".',
    },
    abilities: [
      {
        id: 'ki-blast/echoing-strike',
        name: 'Ki Blast / Echoing Strike',
        description: '(Slow) Throw your weapon to deal 3 damage. If this hits, you may move adjacent to the target and make a melee attack that deals 3 damage. Flow: This melee attack deals double damage if they are below 50% health.',
        cooldown: 2,
      },
      {
        id: 'palm-strike/unleash-force',
        name: 'Palm Strike / Unleash Force',
        description: '(Slow) Reposition to any square adjacent to an adjacent enemy. Make a melee attack that knocks back 3 squares dealing 3 damage. Flow: Dash in front of the target and deal 3 damage to all units in a 2 square radius.',
        cooldown: 2,
      },
      {
        id: 'guardian-step/iron-will',
        name: 'Guardian Step / Iron Will',
        description: '(Slow) Dash to a square adjacent to an ally within 3 spaces. Flow: Grant ally +2 bonus damage until the end of their next turn.',
        cooldown: 2,
      },
      {
        id: 'serene-mind/zen-fury',
        name: 'Serene Mind / Zen Fury',
        description: '(Slow) Heal 5 HP. Flow: Gain +2 bonus damage until the end of your next turn and reset the cooldown of Perfect Flow.',
        cooldown: 4,
      },
      {
        id: 'perfect-flow',
        name: 'Perfect Flow',
        description: '(Instant) If you cast an ability this turn, you may cast another one.',
        cooldown: 3,
      },
    ]
  },
  {
    id: 'bard',
    name: 'Bard',
    classType: 'Support',
    hp: 10,
    attack: 2,
    difficulty: 'Medium',
    passive: {
      name: 'Inspiring Presence',
      description: 'Your abilities heal allies for 1 HP.',
    },
    abilities: [
      {
        id: 'song-of-friendship',
        name: 'Song of Friendship',
        description: '(Slow) Throw your weapon at an ally. On hit, target and adjacent allies to the target 1 damage reduction for each unit affected.',
        cooldown: 3,
      },
      {
        id: 'ballad-of-bravery',
        name: 'Ballad of Bravery',
        description: '(Slow) Throw your weapon at an ally. On hit, all allies within 3 spaces gain +3 movement if they move towards an enemy.',
        cooldown: 3,
      },
      {
        id: 'melody-of-serenity',
        name: 'Melody of Serenity',
        description: '(Slow) Throw your weapon at an ally. On hit, target and adjacent allies to the target gain 1 redo. Redo: If your attack or ability misses, try again.',
        cooldown: 3,
      },
      {
        id: 'aria-of-might',
        name: 'Aria of Might',
        description: '(Slow) Throw your weapon at an ally. On hit, target and adjacent allies to target +2 bonus damage on their next instance of damage.',
        cooldown: 5,
      },
      {
        id: 'symphony-of-renewal',
        name: 'Symphony of Renewal',
        description: '(Instant) Throw your weapon at an ally. On hit, grant the target a bonus turn.',
        cooldown: 8,
      },
    ]
  },
  {
    id: 'predator',
    name: 'Predator',
    classType: 'Support',
    hp: 13,
    attack: 2,
    difficulty: 'Medium',
    passive: {
      name: 'Find Weakness',
      description: 'Your attacks and abilities apply a debuff that increases the next damage taken by 3. This does not stack with itself.',
    },
    abilities: [
      {
        id: 'yoink',
        name: 'Yoink',
        description: '(Slow) Throw weapon, on hit pull target to a square adjacent to you.',
        cooldown: 4,
      },
      {
        id: 'coming-with-me',
        name: 'Coming with Me',
        description: '(Slow) Roll a dice. You may drag a unit with you a number of spaces equal to the roll.',
        cooldown: 3,
      },
      {
        id: 'hunt',
        name: 'Hunt',
        description: '(Instant) Gain +2 movement towards an enemy.',
        cooldown: 4,  
    },
      {
        id: 'trap-prey',
        name: 'Trap Prey',
        description: '(Instant) On your turn, make an additional melee attack that deals 1 damage and roots.',
        cooldown: 6,
      },
      {
        id: 'nowhere-to-hide',
        name: 'Nowhere to Hide',
        description: '(Fast) Enhance your next attack to mark an enemy until the end of your next turn. Allies can dash to the marked enemy instead of moving normally.',
        cooldown: 8,
      }
    ]
  },
  {
    id: 'Masochist',
    name: 'Masochist',
    classType: 'Tank',
    hp: 20,
    attack: 3,
    difficulty: 'Medium',
    passive: {
      name: 'Taunting Blows',
      description: 'Your basic attacks taunts on hit. Taunted enemies must attack you if able.',
    },
    abilities: [
      {
        id: 'mocking-shout',
        name: 'Mocking Shout',
        description: '(Slow) Throw your weapon at an enemy. If it hits, they are taunted.',
        cooldown: 3,
      },
      {
        id: 'share-the-pain',
        name: 'Share the Pain',
        description: '(Fast) Until the end of your next turn, enemies who attack you also take 3 damage.',
        cooldown: 5,
      },
      {
        id: 'revel-in-suffering',
        name: 'Revel in Suffering',
        description: '(Fast) Enhance your next attack to deal damage equal to the damage you took last turn.',
        cooldown: 4,
      },
      {
        id: 'masochism',
        name: 'Masochism',
        description: '(Instant) Take one instance of damage for an ally within 4 spaces.',
        cooldown: 5,
      },
      {
        id: 'embrace-the-pain',
        name: 'Embrace the Pain',
        description: '(Slow) On your turn, taunt all enemies within 5 spaces.',
        cooldown: 8,
      },
    ]
  },
  {
    id: 'card-shark',
    name: 'Card Shark',
    classType: 'Specialist',
    hp: 10,
    attack: 3,
    difficulty: 'Hard',
    passive: {
      name: 'Gambler\'s Instinct',
      description: 'When you draw an augment card, you may draw another'
    },
    abilities: [
      {
        id: 'loaded-dice',
        name: 'Loaded Dice',
        description: '(Instant) You may reroll a dice throw.',
        cooldown: 3,
      },
      {
        id: 'roll-the-dice',
        name: 'Roll the Dice',
        description: '(Fast) Throw your weapon at a target. On hit, roll a dice and deal damage equal to the result.',
        cooldown: 3,
      },
      {
        id: 'dubious-aid',
        name: 'Dubious Aid',
        description: '(Instant) Throw your weapon at an ally. On hit, roll a dice. If the result is 1-3, the ally takes 7 damage. If the result is 4-6, the ally heals 7 HP.',
        cooldown: 4,
      },
      {
        id: 'chaotic-shenanigans',
        name: 'Chaotic Shenanigans',
        description: '(Slow) Throw your weapon at a target. On hit, roll a dice. If the result is 1 or 2, deal 1 damage. If the result is 3-4, the target is blinded. If the result of 5-6, the target is rooted.',
        cooldown: 4,
      },
      {
        id: 'all-in',
        name: 'All In',
        description: '(Slow) Throw your weapon. On hit, you may discard any number of augment cards. Roll a dice and deal damage equal to the result times the number of augment cards you discarded.',
        cooldown: 8,
      },
    ],

  }
]