import { Range, splitLines } from "../utils.ts";

export function solution(input: string): number {
  const [freshIdsSection, _] = input.split("\n\n");
  const freshIds = mergeRanges(splitLines(freshIdsSection).map(parseRange));

  return freshIds.reduce((sum, range) => sum + range.size(), 0);
}

function parseRange(str: string) {
  const [min, max] = str.split("-");

  return Range.newInclusive(parseInt(min), parseInt(max));
}

function mergeRanges(ranges: Range[]): Range[] {
  let buf1: Range[] = [...ranges.map((range) => range.clone())];
  let buf2: Range[] = [];
  let finalRanges: Range[] = [];
  buf1.sort((a, b) => b.size() - a.size());

  let currentRange: Range | undefined;
  while ((currentRange = buf1.pop())) {
    let didMerge = false;

    let otherRange: Range | undefined;
    while ((otherRange = buf1.pop())) {
      const mergedRange: Range | null = currentRange.merge(otherRange);
      if (!mergedRange) {
        buf2.push(otherRange);
      } else {
        currentRange = mergedRange;
        didMerge = true;
      }
    }

    buf1 = buf2;
    buf2 = [];
    if (didMerge) {
      buf1.push(currentRange);
    } else {
      finalRanges.push(currentRange);
    }
  }

  return finalRanges;
}

export const expectedTestOutput = 14;
export const testInput = `
3-5
10-14
12-18
16-20

1
5
8
11
17
32
`.trim();
