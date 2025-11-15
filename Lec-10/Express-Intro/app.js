// External Module
const express = require("express");
// Local Module
const RequestHandler = require("./user");

const app = express();

//! Creating Middlewares - Order Important

//! res.send() == means end

app.use("/", (req, res, next) => {
  console.log("Came in First Middleware", req.url, req.method);
  // res.send("<h1>Came in 1st Middleware</h1>")
  next();
});

app.post("/submit", (req, res, next) => {
  console.log("Came in Second Middleware", req.url, req.method);
  res.send("<h1>Came in second Middleware </h1>");
  next();
});

app.use("/", (req, res, next) => {
  console.log("Came in Another Middleware", req.url, req.method);
  res.send("<h1>Came in Another Middleware</h1>");
  next();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
