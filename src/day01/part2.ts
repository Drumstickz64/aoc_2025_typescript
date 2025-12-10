import { splitLines } from "../utils.ts";

export function solution(input: string): number {
  let password = 0;
  let dial = 50;

  splitLines(input).forEach((line) => {
    const direction = line.charAt(0) === "L" ? -1 : 1;

    let amount = parseInt(line.slice(1));
    password += Math.floor(amount / 100);
    amount -= 100 * Math.floor(amount / 100);

    const rotation = amount * direction;
    let nextDial = dial + rotation;

    if (nextDial === 0 || (dial !== 0 && nextDial < 0) || nextDial > 99) {
      password += 1;
    }

    if (nextDial < 0) {
      nextDial = 100 + nextDial;
    }
    nextDial %= 100;

    dial = nextDial;
  });

  return password;
}

export const expectedTestOutput = 6;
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
