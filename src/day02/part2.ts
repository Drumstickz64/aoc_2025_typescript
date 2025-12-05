import { chunksExact } from "../utils.ts";

export function solution(input: string): number {
  let sum = 0;

  input
    .split(",")
    .map((range) => range.split("-").map((numStr) => parseInt(numStr)))
    .forEach((range) => {
      const [min, max] = range;

      for (let id = min; id <= max; id++) {
        const str = id.toString();

        for (
          let testSequenceLength = 1;
          testSequenceLength <= str.length / 2;
          testSequenceLength++
        ) {
          const testSequence = str.slice(0, testSequenceLength);

          if (tryTestSequence(testSequence, str)) {
            sum += id;
            break;
          }
        }
      }
    });

  return sum;
}

function tryTestSequence(testSequence: string, str: string): boolean {
  if (str.length % testSequence.length !== 0) {
    return false;
  }

  for (const chunk of chunksExact(str, testSequence.length)) {
    if (chunk !== testSequence) {
      return false;
    }
  }

  return true;
}

export const expected_test_output = 4174379265;
export const test_input = `
11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124
`.trim();
