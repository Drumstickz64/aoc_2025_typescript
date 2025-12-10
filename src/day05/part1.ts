import { Range, splitLines } from "../utils.ts";

export function solution(input: string): number {
  const [freshIdsSection, ingredientSection] = input.split("\n\n");
  const freshIds = splitLines(freshIdsSection).map(parseRange);
  const ingredients = splitLines(ingredientSection).map((str) => parseInt(str));

  let freshIngredientCount = 0;
  for (const ingredient of ingredients) {
    if (freshIds.find((range) => range.includes(ingredient))) {
      freshIngredientCount++;
    }
  }

  return freshIngredientCount;
}

function parseRange(str: string) {
  const [min, max] = str.split("-");

  return Range.newInclusive(parseInt(min), parseInt(max));
}

export const expectedTestOutput = 3;
export const testInput = `
3-5
10-14
16-20
12-18

1
5
8
11
17
32
`.trim();
