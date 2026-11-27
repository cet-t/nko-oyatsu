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

async function readCsvRaw(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw `HTTP error: ${response.status}`;
  }
  return await response.text();
}

export async function loadCandies(): Promise<Candy[]> {
  let raw = await readCsvRaw(
    "https://raw.githubusercontent.com/cet-t/nko-bot/refs/heads/main/cands.csv",
  );
  const records = raw.split(/\r?\n/).slice(1);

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
