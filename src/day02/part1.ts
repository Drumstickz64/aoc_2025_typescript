export function solution(input: string): number {
  let sum = 0;

  input.split(",").forEach((range) => {
    const [min, max] = range.split("-").map((numStr) => parseInt(numStr));
    for (let id = min; id <= max; id++) {
      const str = id.toString();
      if (str.length % 2 !== 0) {
        continue;
      }

      const halves = [str.slice(0, str.length / 2), str.slice(str.length / 2)];

      if (halves[0] === halves[1]) {
        sum += id;
      }
    }
  });

  return sum;
}

export const expected_test_output = 1227775554;
export const test_input = `
11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124
`.trim();
