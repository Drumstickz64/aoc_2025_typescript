import { splitLines } from "../utils.ts";

export function solution(input: string): number {
  let sum = 0;

  for (const bank of splitLines(input)) {
    let slots = bank
      .slice(0, 12)
      .split("")
      .map((char) => parseInt(char));

    for (const batteryStr of bank.slice(12)) {
      const battery = parseInt(batteryStr);

      let shiftedSlots = false;
      for (let i = 0; i < 11; i++) {
        if (slots[i + 1] > slots[i]) {
          slots = [...slots.slice(0, i), ...slots.slice(i + 1)];
          slots.push(battery);
          shiftedSlots = true;
          break;
        }
      }

      if (!shiftedSlots && battery > slots[11]) {
        slots[11] = battery;
      }
    }

    // I _can_ do this stringification, but I'm too lazy to do that
    sum += parseInt(slots.join(""));
  }

  return sum;
}

export const expectedTestOutput = 3121910778619;
export const testInput = `
987654321111111
811111111111119
234234234234278
818181911112111
`.trim();
