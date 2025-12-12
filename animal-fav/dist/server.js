"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const querystring_1 = require("querystring");
const url_1 = require("url");
const PORT = 3000;
const viewsDir = path_1.default.join(__dirname, "..", "views");
function sendFile(res, filePath, contentType = "text/html") {
    fs_1.default.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
            res.end("Error interno del servidor");
            return;
        }
        res.writeHead(200, { "Content-Type": `${contentType}; charset=utf-8` });
        res.end(data);
    });
}
const server = http_1.default.createServer((req, res) => {
    const method = req.method || "GET";
    const reqUrl = req.url || "/";
    if (method === "GET" && (reqUrl === "/" || reqUrl === "/index.html")) {
        const indexPath = path_1.default.join(viewsDir, "index.html");
        sendFile(res, indexPath);
        return;
    }
    if (method === "POST" && reqUrl === "/submit") {
        let body = "";
        req.on("data", chunk => { body += chunk.toString(); });
        req.on("end", () => {
            var _a;
            const parsed = (0, querystring_1.parse)(body);
            const rawAnimal = Array.isArray(parsed.animal) ? parsed.animal[0] : ((_a = parsed.animal) !== null && _a !== void 0 ? _a : "");
            const animal = encodeURIComponent(String(rawAnimal));
            res.writeHead(302, { Location: `/result?animal=${animal}` });
            res.end();
        });
        return;
    }
    if (method === "GET" && reqUrl.startsWith("/result")) {
        const fullUrl = new url_1.URL(reqUrl, `http://localhost:${PORT}`);
        const animalParam = fullUrl.searchParams.get("animal") || "";
        const animal = decodeURIComponent(animalParam);
        const resultPath = path_1.default.join(viewsDir, "result.html");
        fs_1.default.readFile(resultPath, "utf8", (err, data) => {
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
        const staticPath = path_1.default.join(viewsDir, reqUrl.replace("/static/", ""));
        fs_1.default.stat(staticPath, (err, stats) => {
            if (err || !stats.isFile()) {
                res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
                res.end("No encontrado");
                return;
            }
            const ext = path_1.default.extname(staticPath).toLowerCase();
            const ct = ext === ".css" ? "text/css" : ext === ".js" ? "application/javascript" : "application/octet-stream";
            sendFile(res, staticPath, ct);
        });
        return;
    }
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Página no encontrada");
});
function escapeHtml(str) {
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
