const handler = (req, res) => {
  console.log("1. In Sum Request Handler, req.url");
  console.log(req.url, req.method);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>HOME</title></head>");
    res.write("<body><h1>Welcome to Home Page</h1>");
    res.write('<ul><li><a href="/Calculator">LINK TO Calculator</a></li></ul>');
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "/Calculator") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>FORM</title></head>");
    res.write("<body><h1>Enter 2 Nos: </h1>");
    res.write("<p>Enter a: </p>");
    res.write('<form action="/Calculate-result" method="POST">');
    res.write('<input type="text" name="NO1" placeholder="Enter a value"><br>');
    res.write("<p>Enter b: </p>");
    res.write('<input type="text" name="NO2" placeholder="Enter a value"><br>');
    res.write('<br><input type="submit" value="Add"></input></br>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (req.url === "/Calculate-result" && req.method === "POST") {
    const chunks = [];
    req.on("data", (chunk) => {
      console.log(chunk);
      chunks.push(chunk);
      console.log("2. Chunk Came");
    });
    req.on("end", () => {
      console.log("3. End event came");
      const body = Buffer.concat(chunks).toString();
      console.log("Final Data Parsed To String", body);
      const params = new URLSearchParams(body);
      const n1 = Number(params.get("NO1")) || 0;
      const n2 = Number(params.get("NO2")) || 0;
      const sum = n1 + n2;

      console.log("4. Sending Response");
      res.setHeader("Content-Type","text/html");
      res.write(`
        <html>
          <h1>
          Result : ${sum}
          </h1>
          <a href="/Calculator">Back</a>
        </html>`)
      res.end();
    });
  }
};

module.exports = handler;
