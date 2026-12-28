"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const accounts = [
  { id: 1, username: "admin", role: "administrator", department: "Security", password: "admin123" },
  { id: 2, username: "alice", role: "analyst", department: "SOC", password: "alice123" },
  { id: 3, username: "bob", role: "employee", department: "Finance", password: "bob123" }
];

const publicDir = path.join(__dirname, "public");

function sendJson(response, status, value) {
  response.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store"
  });
  response.end(JSON.stringify(value));
}

function servePublicFile(requestPath, response) {
  const relative = requestPath === "/" ? "index.html" : requestPath.replace(/^\/+/, "");
  const filePath = path.resolve(publicDir, relative);
  if (!filePath.startsWith(publicDir + path.sep)) {
    sendJson(response, 403, { error: "Forbidden" });
    return;
  }
  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendJson(response, 404, { error: "Not found" });
      return;
    }
    const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
    response.writeHead(200, { "Content-Type": types[path.extname(filePath)] || "application/octet-stream" });
    response.end(content);
  });
}

const server = http.createServer((request, response) => {
  const url = new URL(request.url, "http://127.0.0.1");

  if (url.pathname === "/api/search") {
    const query = (url.searchParams.get("q") || "").toLowerCase();
    const matches = accounts.filter(account =>
      account.username.toLowerCase().includes(query) ||
      account.role.toLowerCase().includes(query) ||
      account.department.toLowerCase().includes(query)
    );
    sendJson(response, 200, {
      query,
      mode: "unsafe-string-search",
      matches: matches.map(({ password, ...safe }) => safe)
    });
    return;
  }

  if (url.pathname === "/api/user") {
    const id = Number(url.searchParams.get("id"));
    const account = accounts.find(item => item.id === id);
    sendJson(response, account ? 200 : 404, account
      ? { id: account.id, username: account.username, role: account.role, department: account.department }
      : { error: "User not found" });
    return;
  }

  if (url.pathname === "/api/login" && request.method === "POST") {
    let body = "";
    request.on("data", chunk => {
      body += chunk;
      if (body.length > 4096) request.destroy();
    });
    request.on("end", () => {
      let payload = {};
      try { payload = JSON.parse(body); } catch { /* fall through */ }
      const account = accounts.find(item =>
        item.username === payload.username && item.password === payload.password
      );
      sendJson(response, account ? 200 : 401, account
        ? { authenticated: true, username: account.username, role: account.role }
        : { authenticated: false, message: "Invalid username or password" });
    });
    return;
  }

  if (url.pathname === "/api/reflect") {
    sendJson(response, 200, { html: url.searchParams.get("text") || "" });
    return;
  }

  servePublicFile(url.pathname, response);
});

server.listen(8084, "0.0.0.0", () => {
  console.log("CyberPath Custom Lab listening on 8084");
});
