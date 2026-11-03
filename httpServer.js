import http from "http";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho", price: 350 },
  { id: 2, title: "Wings of Fire", author: "A. P. J. Abdul Kalam", price: 250 },
  { id: 3, title: "Atomic Habits", author: "James Clear", price: 450 }
];

const server = http.createServer((req, res) => {
  const { method, url } = req;

  // GET /
  if (method === "GET" && url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Welcome to Library Book Management</h1>");
    return;
  }

  // GET /books
  if (method === "GET" && url === "/books") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(books));
    return;
  }

  // GET /about
  if (method === "GET" && url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Library Book Management application built using Node.js HTTP and FS modules.");
    return;
  }

  // GET /home - serve HTML using FS module
  if (method === "GET" && url === "/home") {
    const filePath = path.join(__dirname, "public", "index.html");
    fs.readFile(filePath, "utf8", (error, data) => {
      if (error) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Error reading HTML file.");
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    });
    return;
  }

  // POST /add-book - read JSON body manually (built-in HTTP module)
  if (method === "POST" && url === "/add-book") {
    let body = "";
    req.on("data", chunk => { body += chunk; });
    req.on("end", () => {
      try {
        const book = JSON.parse(body);
        if (book.id === undefined || !book.title || !book.author ||
            book.price === undefined || book.price === null) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Required fields: id, title, author and price" }));
          return;
        }
        if (books.some(item => item.id === book.id)) {
          res.writeHead(409, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Book ID already exists" }));
          return;
        }
        books.push({
          id: book.id,
          title: book.title,
          author: book.author,
          price: book.price
        });
        res.writeHead(201, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Book added successfully", book }));
      } catch {
        res.writeHead(400, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Invalid JSON request body" }));
      }
    });
    return;
  }

  // Invalid route
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("404 - Route not found");
});

server.listen(3000, () => {
  console.log("HTTP Server running at http://localhost:3000");
});
