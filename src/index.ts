import { Hono } from "hono";
import { calc } from "./nko/engine";
import { POOL } from "./nko/candy";
import { choice } from "./rand";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/nko", async (c) => {
  const n = Number(c.req.query("n") || "3");
  const chars: string[] = [];
  for (let i = 0; i < n; ++i) {
    chars.push(choice(POOL) || "-");
  }
  const s = chars.toString();

  const res = await calc(s);
  const results = Array.from(res, ([w, c]) => {
    return `${w}: ${c}`;
  });
  console.log(res.entries().toArray().length);

  return c.text(`${s}\n${results.join("\n")}`);
});

export default {
  port: Number(process.env.PORT) || 3002,
  fetch: app.fetch,
};
