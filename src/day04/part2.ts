import { calculateSurroundingCells, enumerate, parseGrid } from "../utils.ts";

type CellValue = "@" | ".";

export function solution(input: string): number {
  const [cells, width, height] = parseGrid(
    input,
    "\n",
    (str) => str as CellValue,
  );

  let accessibleRollCount = 0;
  let rollsToRemove: number[] = [];
  do {
    for (const rollPosition of rollsToRemove) {
      cells[rollPosition] = ".";
    }
    rollsToRemove = [];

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
        rollsToRemove.push(cellPosition);
      }
    }
  } while (rollsToRemove.length > 0);

  return accessibleRollCount;
}

export const expected_test_output = 43;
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
