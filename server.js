import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { ORBISEngine } from "./orbis-engine.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../public");
const engine = new ORBISEngine();
const windowMs = 60_000;
const maxRequests = 30;
const hits = new Map();

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "Content-Type": type,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    "Content-Security-Policy": "default-src 'self'; style-src 'self'; script-src 'self'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'"
  });
  res.end(body);
}

function allowed(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter(t => now - t < windowMs);
  if (recent.length >= maxRequests) return false;
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

async function body(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 24_000) throw new Error("Corpo da solicitação muito grande.");
  }
  return JSON.parse(data || "{}");
}

const server = http.createServer(async (req, res) => {
  const ip = req.socket.remoteAddress || "unknown";
  if (!allowed(ip)) return send(res, 429, JSON.stringify({ error: "Muitas solicitações. Aguarde um minuto." }));
  const url = new URL(req.url, "http://localhost");

  if (req.method === "GET" && url.pathname === "/api/health")
    return send(res, 200, JSON.stringify({ status: "ok", version: engine.version, engine: "local", externalProvider: false }));

  if (req.method === "POST" && url.pathname === "/api/chat") {
    try {
      const data = await body(req);
      if (typeof data.message !== "string" || data.message.length > 8000)
        return send(res, 400, JSON.stringify({ error: "Mensagem inválida ou muito longa." }));
      const history = Array.isArray(data.history) ? data.history.slice(-8) : [];
      return send(res, 200, JSON.stringify(engine.respond(data.message, history)));
    } catch {
      return send(res, 400, JSON.stringify({ error: "Não foi possível ler a solicitação." }));
    }
  }

  if (req.method === "GET") {
    const requested = url.pathname === "/" ? "index.html" : url.pathname.slice(1);
    const file = path.resolve(root, requested);
    if (!file.startsWith(root + path.sep)) return send(res, 403, "Forbidden", "text/plain");
    try {
      const data = await readFile(file);
      const type = file.endsWith(".css") ? "text/css; charset=utf-8" : file.endsWith(".js") ? "text/javascript; charset=utf-8" : "text/html; charset=utf-8";
      return send(res, 200, data, type);
    } catch {
      return send(res, 404, "Not found", "text/plain; charset=utf-8");
    }
  }
  return send(res, 405, JSON.stringify({ error: "Método não permitido." }));
});

const port = Number(process.env.PORT || 3000);
server.listen(port, "0.0.0.0", () => console.log(`ORBIS Alpha 6 disponível em http://localhost:${port}`));
