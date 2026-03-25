export type PlayerState = {
  classId: string;
  currentHp: number;
  currentAttack: number;
  turn: number;
  cooldowns: Record<string, number>;
}