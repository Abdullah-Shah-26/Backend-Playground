const http = require("http");
const fs = require("fs");
const server = http.createServer((req, res) => {
  console.log(req);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>FORM</title></head>");
    res.write("<body><h1>Enter Your Details</h1>");
    res.write("<p>Enter your Name : </p>");
    res.write('<form action="/submit" method="POST">');
    res.write(
      '<input type="text name="username" placeholder"Enter  your name"><br>'
    );
    res.write('<br><input type="submit" value="submit"></input></br>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (req.url.toLowerCase() === "/submit" && req.method == "POST") {
    fs.writeFileSync("user.txt", "Abdulllah");
    res.statusCode = 302; // Means Change Location to /
    res.setHeader("Location", "/");
  }
});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
                                    