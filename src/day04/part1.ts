import { calculateSurroundingCells, enumerate, parseGrid } from "../utils.ts";

type CellValue = "@" | ".";

export function solution(input: string): number {
  const [cells, width, height] = parseGrid(
    input,
    "\n",
    (str) => str as CellValue,
  );

  let accessibleRollCount = 0;
  for (let cellPosition = 0; cellPosition < cells.length; cellPosition++) {
    if (cells[cellPosition] === ".") {
      continue;
    }

    const surroundingCellPositions = calculateSurroundingCells(
      cellPosition,
      width,
      height,
    );

    let surroundingRollCount = 0;
    for (const surroundingCellPosition of surroundingCellPositions) {
      if (cells[surroundingCellPosition] === "@") {
        surroundingRollCount++;
      }
    }

    if (surroundingRollCount < 4) {
      accessibleRollCount++;
    }
  }

  return accessibleRollCount;
}

export const expected_test_output = 13;
export const test_input = `
..@@.@@@@.
@@@.@.@.@@
@@@@@.@.@@
@.@@@@..@.
@@.@@@@.@@
.@@@@@@@.@
.@.@.@.@@@
@.@@@.@@@@
.@@@@@@@@.
@.@.@@@.@.
`.trim();
