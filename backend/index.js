import http from "http";
import fs from "fs";
import path from "path";
import urlModule from "url";

const baseDir = path.join(process.cwd(), "public");

const server = http.createServer((req, res) => {
  const parsedUrl = urlModule.parse(req.url, true);
  const url = parsedUrl.pathname;
  const query = parsedUrl.query;
  const method = req.method;

  if (method === "GET") {
    if (url === "/list") {
      try {
        const searchTerm = query?.name?.toLowerCase() || "";

        if (searchTerm !== "") {
          const files = fs.readdirSync(baseDir);
          const matchedFiles = files.filter((file) =>
            file.toLowerCase().includes(searchTerm)
          );
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ matchedFiles }));
        } else {
          const pathname = path.join(process.cwd(), `/public/${searchTerm}`);
          console.log(pathname);
          const files = fs.readdirSync(pathname);
          console.log(searchTerm);
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ files }));
        }
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Unable to read directory" }));
      }
    } else if (url === "/search") {
      const searchTerm = query?.name?.toLowerCase() || "";
      try {
        const files = fs.readdirSync(baseDir);
        const matchedFiles = files.filter((file) =>
          file.toLowerCase().includes(searchTerm)
        );
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ files: matchedFiles }));
      } catch (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Unable to read directory" }));
      }
    } else if (url === "/") {
      const filePath = path.join(process.cwd(), "../frontend", "index.html");
      console.log(filePath);
      fs.readFile(filePath, (err, content) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Error loading frontend");
        } else {
          res.writeHead(200, { "Content-Type": "text/html" });
          res.end(content);
        }
      });
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Route not found" }));
    }
  }
});

server.listen(3000, () => {
  console.log(`Server running at http://localhost:3000`);
});
