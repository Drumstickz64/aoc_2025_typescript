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
