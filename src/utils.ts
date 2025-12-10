export function splitLines(str: string): string[] {
  return str.split(/\r?\n/);
}

export type Vec = {
  x: number;
  y: number;
};

export function vec(x: number, y: number): Vec {
  return { x, y };
}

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

export function dedupe<T, K>(arr: T[], keySelector: (item: T) => K): T[] {
  const seen = new Set<K>();
  return arr.filter((item) => {
    const key = keySelector(item);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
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

  static newInclusive(min: number, max: number): Range {
    return new Range(min, max + 1);
  }

  clone(): Range {
    return new Range(this.min, this.max);
  }

  includes(num: number): boolean {
    return num >= this.min && num < this.max;
  }

  size(): number {
    return this.max - this.min;
  }

  /**
   * merges two ranges if they overlap
   */
  merge(other: Range): Range | null {
    if (this.min <= other.min && this.max > other.max) {
      return this;
    }

    if (other.min <= this.min && other.max > this.max) {
      return other;
    }

    if (this.min < other.min && this.max < other.max && this.max > other.min) {
      return new Range(this.min, other.max);
    }

    if (other.min < this.min && other.max < this.max && other.max > this.min) {
      return new Range(other.min, this.max);
    }
    return null;
  }

  midpoint(): number {
    return (this.max - 1 + this.min) / 2;
  }
}
