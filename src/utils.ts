export function* chunks(str: string, size: number): Generator<string> {
  for (let i = 0; i < str.length; i += size) {
    yield str.slice(i, i + size);
  }
}

export function* chunksExact(str: string, size: number): Generator<string> {
  for (let i = 0; i + size <= str.length; i += size) {
    yield str.slice(i, i + size);
  }
}

export function* enumerate<T>(seq: Iterable<T>): Generator<[number, T]> {
  let i = 0;
  for (const item of seq) {
    yield [i, item];
    i++;
  }
}

export function parseGrid<T>(
  str: string,
  rowDelimiter: string,
  cellParser: (cell: string) => T,
): [T[], number, number] {
  const rows = str.split(rowDelimiter);
  const width = rows[0].length;
  const height = rows.length;

  const cells = rows.join("").split("").map(cellParser);
  return [cells, width, height];
}

export function calculateAdjacentCells(
  cell: number,
  width: number,
  height: number,
): number[] {
  const neighbors: number[] = [];

  // Convert 1D index to 2D coordinates
  const x = cell % width;
  const y = Math.floor(cell / width);

  // Check Up
  if (y > 0) {
    neighbors.push(cell - width);
  }

  // Check Down
  if (y < height - 1) {
    neighbors.push(cell + width);
  }

  // Check Left
  if (x > 0) {
    neighbors.push(cell - 1);
  }

  // Check Right
  if (x < width - 1) {
    neighbors.push(cell + 1);
  }

  return neighbors;
}

export function calculateSurroundingCells(
  cell: number,
  width: number,
  height: number,
): number[] {
  const neighbors: number[] = [];

  // Convert 1D index to 2D coordinates
  const x = cell % width;
  const y = Math.floor(cell / width);

  // Relative coordinates for all 8 neighbors: [dx, dy]
  const offsets = [
    [-1, -1],
    [0, -1],
    [1, -1], // Top-Left,   Top,    Top-Right
    [-1, 0],
    [1, 0], // Left,               Right
    [-1, 1],
    [0, 1],
    [1, 1], // Bottom-Left, Bottom, Bottom-Right
  ];

  for (const [dx, dy] of offsets) {
    const nx = x + dx;
    const ny = y + dy;

    // Check if the neighbor is within grid bounds
    if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
      // Convert back to 1D index
      neighbors.push(ny * width + nx);
    }
  }

  return neighbors;
}

export class Range {
  min: number;
  max: number;

  constructor(min: number, max: number) {
    this.min = min;
    this.max = max;
  }

  includes(num: number): boolean {
    return num >= this.min && num < this.max;
  }
}

export class RangeInclusive {
  min: number;
  max: number;

  constructor(min: number, max: number) {
    this.min = min;
    this.max = max;
  }

  includes(num: number): boolean {
    return num >= this.min && num <= this.max;
  }
}
