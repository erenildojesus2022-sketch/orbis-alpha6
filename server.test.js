import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

test("servidor responde health e chat", async t => {
  const port = 3100 + Math.floor(Math.random() * 500);
  const child = spawn(process.execPath, ["src/server.js"], { env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
  t.after(() => child.kill("SIGTERM"));
  let ready = false;
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${port}/api/health`);
      if (r.ok) { ready = true; break; }
    } catch {}
    await new Promise(resolve => setTimeout(resolve, 50));
  }
  assert.equal(ready, true);
  const health = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json();
  assert.equal(health.version, "1.0.0-alpha.6");
  const response = await fetch(`http://127.0.0.1:${port}/api/chat`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: "Quanto é 7 * 8?" })
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).text, "Resultado: 56");
  const home = await fetch(`http://127.0.0.1:${port}/`);
  assert.equal(home.status, 200);
});
