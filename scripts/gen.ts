import fs from "node:fs/promises";
import process from "node:process";

import * as dotenv from "dotenv";
dotenv.config();

const day = process.argv[2];
const session = process.env.SESSION;

if (!day.startsWith("day")) {
  throw new Error("argument 'day' should have the following form: day{n}");
}

const dayNumber = parseInt(day.slice(3));

const template = `export function solution(input: string): number {
    return 0;
}

export const expected_test_output = ???;
export const test_input = \`\`.trim();
`;

const inputFetchPromise = fetch(
  `https://adventofcode.com/2025/day/${dayNumber}/input`,
  {
    headers: {
      cookie: `session=${session}`,
    },
  }
).then((resp) => resp.text());

await fs.mkdir(`src/${day}`);

[1, 2].forEach(
  async (part) =>
    await fs.writeFile(`src/${day}/part${part}.ts`, template, {
      encoding: "utf-8",
    })
);

const input = await inputFetchPromise;
await fs.writeFile(`src/${day}/input.txt`, input, {
  encoding: "utf-8",
});
