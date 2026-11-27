import { readFile } from "node:fs/promises";

export const POOL = ["お", "ち", "ん", "こ", "ま", "う"];

export class Candy {
  word: string[];
  point: number;

  constructor(word: string, point: number) {
    this.word = [...word];
    this.point = point;
  }
}

export async function loadCandies(): Promise<Candy[]> {
  let f = await readFile("./cands.csv");
  const records = f.toString().split(/\r?\n/).slice(1);

  const out: Candy[] = [];

  records.forEach((record) => {
    var vars = record.split(",");
    var word = vars[0]?.trim();
    var point = Number(vars[1]);
    if (!word || Number.isNaN(point)) {
      return;
    }
    out.push(new Candy(word, point));
  });

  return out;
}
