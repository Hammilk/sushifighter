import type { Card } from '@/types/card'

export const augmentDeck: Card[] = [
  {
    id: '1',
    name: 'Sword',
    ability: '+2 attack',
  },
  {
    id: '2',
    name: 'Shield',
    ability: '+5 hp',
  },
  {
    id: '3',
    name: 'Boots',
    ability: '+1 ms',
  },
  {
    id: '4',
    name: 'Enabler',
    ability:
      '(Rule) If someone takes a drink because of your actions, they must take another drink.',
  },
  {
    id: '5',
    name: 'Questionmaster',
    ability: '(Rule) If someone answers your question, they must drink.',
  },
  {
    id: '6',
    name: 'Answermaster',
    ability:
      "(Rule) If you say someone's name and they respond, they must take a drink.",
  },
  {
    id: '7',
    name: 'Rulemaster',
    ability:
      '(Rule) Make a new non-game rule. If they violate it, they must drink.',
  },
  {
    id: '8',
    name: 'Touchyfeely',
    ability:
      'After your move, you may try to touch someone. If you do, they must drink.',
  },
  {
    id: '9',
    name: 'Singer',
    ability:
      '(Rule) Designate someone as a singer. Whenever they talk, they must sing or else they take a drink.',
  },
  {
    id: '10',
    name: "President's Aid",
    ability:
      '(Rule) Designate someone as the president’s aid. If they do not start a sentence with "I work for the president", they must drink.',
  },
  {
    id: '11',
    name: 'Buddy',
    ability: 'Choose a buddy. When you drink, they must also drink.',
  },
  {
    id: '12',
    name: 'Cirrhosis',
    ability:
      'Choose a player to have liver disease. When they drink due to non-combat reasons, they take an additional 1 damage.',
  },
  {
    id: '13',
    name: 'Devious',
    ability: 'Choose a victim. Whenever they drink, they must drink again.',
  },
  {
    id: '14',
    name: 'Edgelord',
    ability:
      '(Rule) Choose an edgelord. If they do not shout out an attack name before attacking or casting a spell, they must drink.',
  },
  {
    id: '15',
    name: 'Forbidden Name',
    ability: '(Rule) If anyone says your name, they must drink.',
  },
  {
    id: '16',
    name: 'Executioner',
    ability: 'If you kill a player, take an additional turn. On your additional turn, your movement is halved.',
  },
  {
    id: '17',
    name: 'Double Casting',
    ability: 'You may cast two ability cards per turn. When you do this, reshuffle this augment card back into the deck instead of discarding it.'
  },
  {
    id: '18',
    name: 'Lucky Movement',
    ability: 'You may reroll your movement dice once per turn'
  },
  {
    id: '19',
    name: 'Picky',
    ability: 'When you draw an augment card, you may choose to put it back and draw a different one. You must keep the second card drawn.'
  },
  {
    id: '20',
    name: 'Slick Attacker',
    ability: 'You may move an additional time after attacking'
  },
  {
    id: '21',
    name: 'Slick Defender',
    ability: 'You may immediately move after being attacked'
  },
  {
    id: '22',
    name: 'Undodgable',
    ability: 'Your attacks cannot be dodged. If you die, reshuffle this card back into the deck.'
  },
  {
    id: '23',
    name: 'Sober phase',
    ability: 'When you take damage, you no longer have to drink. When you heal or die, you must take a shot or chug a beer'
  },
  {
    id: '24',
    name: 'Vampirism',
    ability: 'When you deal damage, you heal the same amount of hp. You cannot be healed by other players. If you die, reshuffle this card back into your deck.'
  },
  {
    id: '25',
    name: 'Glass Cannon',
    ability: 'Your attacks deal +3 damage, but you take +3 damage from all sources.'  
  },
  {
    id: '26',
    name: 'Hard to look at',
    ability: 'If someone makes eye contact with you, they must take a drink'
  },
  {
    id: '27',
    name: 'Shotcaller',
    ability: 'Once per turn, when someone takes a drink, you may turn it into a shot.'
  },
  {
    id: '28',
    name: 'Good Christian',
    ability: '(Rule) If anyone swears in front of you, they must take a drink.'
  },
  {
    id: '29',
    name: 'Impregnate',
    ability: 'Choose a player to impregnante. They must play the rest of the game with a pillow under their shirt.'
  },
  {
    id: '30',
    name: 'Edward 40 Hands',
    ability: 'Choose a player to take two cans of beer to their hands. They cannot move until they finish them.'
  },
  {
    id: '31',
    name: 'Last Stand',
    ability: 'If you would be reduced to 0 health, you may choose to take a shot to remain at 1 hp instead. If you do, reshuffle this card back into the deck.'
  },
  {
    id: '32',
    name: 'Twitchy Caster',
    ability: 'When you cast a spell, you may reduce another spell\'s cooldown by 1.'
  },
  {
    id: '33',
    name: 'Renewed Vigor',
    ability: 'When you are healed by another player, gain 1 attack until death.'
  },
  {
    id: '34',
    name: 'Power of Friendship',
    ability: 'Take 1 less damage for each ally adjacent to you.'
  },
  {
    id: '35',
    name: 'Immovable Object',
    ability: 'You cannot be pushed or pulled by abilities.'
  },
  {
    id: '36',
    name: 'Overkill',
    ability: 'When you kill a player, deal 3 damage to all enemies adjacent to that player.'
  },
  {
    id: '37',
    name: 'Augment Collector',
    ability: 'Deal 1 extra damage for each two augments you have.'
  },
  {
    id: '38',
    name: 'Spoils of War',
    ability: 'When you kill a player, draw an additional augment card.'
  },
  {
    id: '39',
    name: 'Revenge',
    ability: 'When an enemy kills you, gain 5 attack against that player untili you kill them. This bonus does not stack with itself.'
  },
  {
    id: '40',
    name: 'Hemophiliac',
    ability: 'When you kill someone, heal 5 health'
  },
  {
    id: '41',
    name: 'Baseball Bat',
    ability: 'Your attacks and abilities have an additional 1 knock back'
  },
  {
    id: '42',
    name: 'Perfect Parry',
    ability: 'You can no longer dodge. If you block an attack, deal 4 damage to the attacker. When you draw this card, you may reshuffle this card and draw a new one'
  },
  {
    id: '43',
    name: 'Blood fued',
    ability: 'Choose a rival. You and the rival deal 2 extra damage to each other'
  },
  {
    id: '44',
    name: 'Avenger',
    ability: 'Choose someone to protect. If they are harmed, gain 3 attack until the end of the turn'
  },
  {
    id: '45',
    name: 'Very Important Person',
    ability: 'Grant +2 damage to all allies. If you die, reshuffle this card'
  },
  {
    id: '46',
    name: 'Last Laugh',
    ability: 'When you die, deal 5 damage to all units within 2 spaces.'
  }
]