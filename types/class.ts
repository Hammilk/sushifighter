export type Ability = {
  id: string
  name: string
  description: string
  cooldown: number
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type CharacterClass = {
  id: string
  name: string
  classType: string
  hp: number
  attack: number
  difficulty: Difficulty
  passive: {
    name: string
    description: string
  }
  abilities: Ability[]
}