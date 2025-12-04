export function solution(input: string): number {
  let password = 0;
  let dial = 50;

  input.split("\n").forEach((line) => {
    console.log("line => " + line);
    const direction = line.charAt(0) === "L" ? -1 : 1;

    let amount = parseInt(line.slice(1));
    password += Math.floor(amount / 100);
    console.log("full rotations => " + Math.floor(amount / 100));
    amount -= 100 * Math.floor(amount / 100);

    const rotation = amount * direction;
    console.log("rotation => " + rotation);
    let nextDial = dial + rotation;
    console.log(`dial,nextDial => ${dial},${nextDial}`);

    if (nextDial === 0 || (dial !== 0 && nextDial < 0) || nextDial > 99) {
      console.log("+1");
      password += 1;
    }

    if (nextDial < 0) {
      nextDial = 100 + nextDial;
    }
    nextDial %= 100;

    console.log(`true dial,nextDial => ${dial},${nextDial}`);

    dial = nextDial;
  });

  return password;
}

export const expected_test_output = 6;
export const test_input = `
L68
L30
R48
L5
R60
L55
L1
L99
R14
L82
`.trim();
