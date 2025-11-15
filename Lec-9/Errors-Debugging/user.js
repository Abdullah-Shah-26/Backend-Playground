const fs = require("fs");

const userRequestHandler = (req, res) => {
  console.log(req.url, req.method);
  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>FORM</title></head>");
    res.write("<body><h1>Enter Your Details</h1>");
    res.write("<p>Enter your Name : </p>");
    res.write('<form action="/submit" method="POST">');
    res.write(
      '<input type="text" name="username" placeholder="Enter your name"><br>'
    );
    res.write('<br><input type="submit" value="submit"></input></br>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (req.url.toLowerCase() === "/submit" && req.method === "POST") {
    // TODO  : DOING - Requesting data in chunks.
    const chunks = [];
    req.on("data", (chunk) => {
      console.log(chunk);
      chunks.push(chunk);
    });
    req.on("end", () => {
      const body = Buffer.concat(chunks).toString();
      console.log("Final Data Parsed To String:", body);
      const params = new URLSearchParams(body);
      const username = params.get("username") || "Abdullah";
      // OR
      const bodyObject = Object.fromEntries(params);
      console.log(bodyObject);
      // TODO : Changed writeFilesync & made it async
      fs.writeFile("user.txt", JSON.stringify(bodyObject), (error) => {
        if (error) {
          console.log("write file error", error);
        } else {
          console.log("Data written successfully");
        }

        res.statusCode = 302; // Means Change Location to /
        res.setHeader("Location", "/");
        return res.end();
      });
    });
  }
};

module.exports = userRequestHandler;
