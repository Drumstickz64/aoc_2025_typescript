import { splitLines } from "../utils.ts";

type Operation = "+" | "*";

export function solution(input: string): number {
  const [equationGrid, operations] = parseInput(input);

  let grandTotal = 0;

  for (let x = 0; x < equationGrid[0].length; x++) {
    const operation: Operation = operations[x];
    let total = operation === "+" ? 0 : 1;

    for (let y = 0; y < equationGrid.length; y++) {
      const num = equationGrid[y][x];
      if (operation === "+") {
        total += num;
      } else {
        total *= num;
      }
    }

    grandTotal += total;
  }

  return grandTotal;
}

function parseInput(input: string): [number[][], Operation[]] {
  const lines = splitLines(input);
  const lastLine = lines.pop()!;
  const operations = lastLine.trim().split(/ +/) as Operation[];
  const equationGrid = lines.map((line) =>
    line
      .trim()
      .split(/ +/)
      .map((numStr) => parseInt(numStr))
  );

  return [equationGrid, operations];
}

export const expectedTestOutput = 4277556;
export const testInput = `123 328  51 64
 45 64  387 23
  6 98  215 314
*   +   *   +  `;
