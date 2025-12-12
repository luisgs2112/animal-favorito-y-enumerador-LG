import http from "http";
import fs from "fs";
import path from "path";
import { parse as parseQuery } from "querystring";
import { URL } from "url";

const PORT = 3000;
const viewsDir = path.join(__dirname, "..", "views");

function sendFile(res: http.ServerResponse, filePath: string, contentType = "text/html") {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Error interno del servidor");
      return;
    }
    res.writeHead(200, { "Content-Type": `${contentType}; charset=utf-8` });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  const method = req.method || "GET";
  const reqUrl = req.url || "/";

  if (method === "GET" && (reqUrl === "/" || reqUrl === "/index.html")) {
    const indexPath = path.join(viewsDir, "index.html");
    sendFile(res, indexPath);
    return;
  }

  if (method === "POST" && reqUrl === "/submit") {
    let body = "";
    req.on("data", chunk => { body += chunk.toString(); });
    req.on("end", () => {
      const parsed = parseQuery(body);
      const rawAnimal = Array.isArray(parsed.animal) ? parsed.animal[0] : (parsed.animal ?? "");
      const animal = encodeURIComponent(String(rawAnimal));
      res.writeHead(302, { Location: `/result?animal=${animal}` });
      res.end();
    });
    return;
  }

  if (method === "GET" && reqUrl.startsWith("/result")) {
    const fullUrl = new URL(reqUrl, `http://localhost:${PORT}`);
    const animalParam = fullUrl.searchParams.get("animal") || "";
    const animal = decodeURIComponent(animalParam);

    const resultPath = path.join(viewsDir, "result.html");
    fs.readFile(resultPath, "utf8", (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Error leyendo la vista");
        return;
      }
      const html = data.replace("{{animal}}", escapeHtml(animal || "— ninguno —"));
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(html);
    });
    return;
  }

  if (method === "GET" && reqUrl.startsWith("/static/")) {
    const staticPath = path.join(viewsDir, reqUrl.replace("/static/", ""));
    fs.stat(staticPath, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("No encontrado");
        return;
      }
      const ext = path.extname(staticPath).toLowerCase();
      const ct = ext === ".css" ? "text/css" : ext === ".js" ? "application/javascript" : "application/octet-stream";
      sendFile(res, staticPath, ct);
    });
    return;
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Página no encontrada");
});

function escapeHtml(str: string) {
  return str.replace(/[&<>"']/g, (m) => {
    switch (m) {
      case "&": return "&amp;";
      case "<": return "&lt;";
      case ">": return "&gt;";
      case '"': return "&quot;";
      case "'": return "&#39;";
      default: return m;
    }
  });
}

server.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
