/** Seeded random numbers: the same seed always gives the same layout,
    so the strawberries don't jump around between page loads. */
export function seededRandom(seed: number) {
  let s = seed >>> 0;
  return () => {
    // mulberry32
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Random number between min and max using a seeded generator. */
export const range = (rand: () => number, min: number, max: number) => min + rand() * (max - min);
