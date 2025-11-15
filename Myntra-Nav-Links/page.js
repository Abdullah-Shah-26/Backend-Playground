const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head>");
    res.write("<header><title>Home</title></header>");
    res.write("<h1>HOME</h1>");
    res.write("</head>");
    res.write("</html>");
  } else if (req.url.toLowerCase() === "/mens") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head>");
    res.write("<header><title>Mens</title></header>");
    res.write("<h1>Mens wear</h1>");
    res.write("</head>");
    res.write("</html>");
  } else if (req.url.toLowerCase() === "/women") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head>");
    res.write("<header><title>Womens</title></header>");
    res.write("<h1>Womens wear</h1>");
    res.write("</head>");
    res.write("</html>");
  } else if (req.url.toLowerCase() === "/kids") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head>");
    res.write("<header><title>Kids</title></header>");
    res.write("<h1>Kids wear</h1>");
    res.write("</head>");
    res.write("</html>");
  }
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`server running on address http://localhost:${PORT}`);
});
