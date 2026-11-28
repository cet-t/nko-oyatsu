export function choice<T>(items: readonly T[]): T | undefined {
  if (items.length !== 0) {
    const index = Math.floor(Math.random() * items.length);
    return items[index];
  }
  return undefined;
}
