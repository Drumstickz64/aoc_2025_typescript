import { splitLines } from "../utils.ts";

export function solution(input: string): number {
  const grid = splitLines(input);
  const gridWidth = grid[0].length;
  const gridHeight = grid.length;

  let splits = 0;

  const startingPos = grid[0].indexOf("S");
  let beams = [startingPos];
  let depth = 0;

  while (depth < gridHeight - 1) {
    let nextBeams = [];
    depth++;

    for (const beam of beams) {
      if (grid[depth][beam] === "^") {
        nextBeams.push(beam - 1, beam + 1);
        splits++;
      } else {
        nextBeams.push(beam);
      }
    }

    beams = nextBeams;
    nextBeams = [];

    beams = beams.filter((beam) => beam >= 0 && beam < gridWidth);

    beams = [...new Set(beams)];
  }

  return splits;
}

export const expectedTestOutput = 21;
export const testInput = `
.......S.......
...............
.......^.......
...............
......^.^......
...............
.....^.^.^.....
...............
....^.^...^....
...............
...^.^...^.^...
...............
..^...^.....^..
...............
.^.^.^.^.^...^.
...............
`.trim();
