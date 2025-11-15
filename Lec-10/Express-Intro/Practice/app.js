// External Module
const express = require("express");
// Local Module
const RequestHandler = require("./user");
const homeRouter = require("./routes/homeRouter");


const app = express();

app.use("/", (req, res, next) => {
  console.log("Form", req.url, req.method);
  res.send("<h1>Form</h1>");
  next();
});

app.use(homeRouter);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
