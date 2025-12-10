import { splitLines } from "../utils.ts";

export function solution(input: string): number {
  let password = 0;
  let dial = 50;

  splitLines(input).forEach((line) => {
    const direction = line.charAt(0) === "L" ? -1 : 1;
    const amount = parseInt(line.slice(1));
    const rotation = amount * direction;

    dial += rotation;
    if (dial > 99) {
      dial = dial % 100;
    } else if (dial < 0) {
      dial = ((dial % 100) + 100) % 100;
    }
    if (dial === 0) {
      password += 1;
    }
  });

  return password;
}

export const expectedTestOutput = 3;
export const testInput = `
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`.trim();
