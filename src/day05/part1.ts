import { RangeInclusive } from "../utils.ts";

export function solution(input: string): number {
  const [freshIdsSection, ingredientSection] = input.split("\n\n");
  const freshIds = freshIdsSection.split("\n").map(parseRange);
  const ingredients = ingredientSection.split("\n").map((str) => parseInt(str));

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

  return new RangeInclusive(parseInt(min), parseInt(max));
}

export const expected_test_output = 3;
export const test_input = `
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
