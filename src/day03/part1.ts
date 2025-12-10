import { splitLines } from "../utils.ts";

export function solution(input: string): number {
  let sum = 0;

  for (const bank of splitLines(input)) {
    let slot1 = parseInt(bank[0]);
    let slot2 = parseInt(bank[1]);

    for (const batteryStr of bank.slice(2)) {
      const battery = parseInt(batteryStr);
      if (slot2 > slot1) {
        slot1 = slot2;
        slot2 = battery;
      } else if (battery > slot2) {
        slot2 = battery;
      }
    }

    sum += slot1 * 10 + slot2;
  }

  return sum;
}

export const expectedTestOutput = 357;
export const testInput = `
987654321111111
811111111111119
234234234234278
818181911112111
`.trim();
