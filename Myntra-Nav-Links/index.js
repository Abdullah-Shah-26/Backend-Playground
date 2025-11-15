const http = require("http");
const server = http.createServer((req, res) => {
  console.log(req.url, req.method);
  res.setHeader("Content-Type", "text/html");
  if (req.url === "/") {
    res.write("<h1>Home</h1>");
  } else if (req.url === "/mens") {
    res.write("<h1>Mens</h1>");
  } else if (req.url === "/womens") {
    res.write("<h1>Womens</h1>");
  } else if (req.url === "/kids") {
    res.write("<h1>Kids</h1>");
  } else return res.end();

  res.write(`
<html>
<head>
  <title>MYNTRA</title>
</head>
<body>
  <nav>
    <ul>
      <li><a href="/">HOME</a></li>
      <li><a href="/mens">MENS</a></li>
      <li><a href="/womens">WOMENS</a></li>
      <li><a href="/kids">KIDS</a></li>
    </ul>
  </nav>
</body>
</html>`);
  res.end();
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Created server at http://localhost:${PORT}`);
});
