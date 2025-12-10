import { splitLines } from "../utils.ts";

export function solution(input: string): number {
  let grandTotal = 0;

  const lines = splitLines(input);

  let numbers: number[] = [];
  for (let x = lines[0].length - 1; x >= 0; x--) {
    numbers.push(
      parseInt(
        lines
          .slice(0, -1)
          .map((line) => line[x])
          .join("")
          .trim()
      )
    );

    const operation = lines.at(-1)![x];
    if (operation !== " ") {
      if (operation === "+") {
        grandTotal += numbers.reduce((total, num) => total + num);
      } else if (operation === "*") {
        grandTotal += numbers.reduce((total, num) => total * num);
      }

      numbers = [];
      x--;
    }
  }

  return grandTotal;
}

export const expectedTestOutput = 3263827;
export const testInput = `123 328  51 64 \n 45 64  387 23 \n  6 98  215 314\n*   +   *   +  `;
export const shouldTrimInput = false;
