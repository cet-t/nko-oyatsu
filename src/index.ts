import { Hono } from "hono";
import { calc } from "./nko/engine";
import { POOL } from "./nko/candy";

const app = new Hono();

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get("/nko", async (c) => {
  const n = c.req.query("n") || 3;
  const res = await calc("おちんこまう");
  const results = Array.from(res, ([w, c]) => {
    return `${w}: ${c}`;
  });
  console.log(res.entries().toArray().length);
  return c.text(results.join("\n"));
});

export default {
  port: Number(process.env.PORT) || 3002,
  fetch: app.fetch,
};
