import fs from "node:fs/promises";
import process from "node:process";

type SolutionModule = {
  solution: (input: string) => number;
  expectedTestOutput: number;
  testInput: string;
  shouldTrimInput?: string;
};

const args = process.argv.slice(2);
const day = args[0];
const partStr = args[1] ?? "1";

if (!day) {
  throw new Error("you need to provide a 'day' argument");
}

const part = parseInt(partStr);
if (isNaN(part) || part < 1 || part > 2) {
  throw new Error(
    `invalid value '${partStr}' for argument 'part', must provide either 1 or 2`,
  );
}

const module: SolutionModule = await import(`../src/${day}/part${part}.ts`);
const input = await fs.readFile(`src/${day}/input.txt`, {
  encoding: "utf-8",
});

const output = module.solution(
  (module.shouldTrimInput ?? true) ? input.trim() : input,
);
console.log("Your answer was: " + output);
