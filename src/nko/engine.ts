import { loadCandies } from "./candy";

export async function calc(src: string): Promise<Map<string, number>> {
  if (src.length <= 0) {
    throw "src is empty";
  }

  const chars = [...src];
  const ava = new Map<string, number>();
  chars.forEach((c) => {
    const v = ava.get(c);
    if (v !== undefined) {
      ava.set(c, v + 1);
    } else {
      ava.set(c, 1); // ratio, division by 0
    }
  });

  var out = new Map<string, number>();
  (await loadCandies()).forEach((candy) => {
    const required = new Map<string, number>();
    candy.word.forEach((ch) => {
      const counter = required.get(ch);
      if (counter !== undefined) {
        required.set(ch, counter + 1);
      } else {
        required.set(ch, 1);
      }
    });

    const counts = Array.from(required.entries(), ([ch, n]) => {
      const ava_c = ava.get(ch) || 0;
      return Math.floor(ava_c / n);
    });
    const count = counts.length > 0 ? Math.min(...counts) : 0;

    if (count > 0) {
      out.set(candy.word.join(""), count);
    }
  });

  return out;
}
