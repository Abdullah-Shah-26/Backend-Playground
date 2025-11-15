const express = require("express");
const path = require("path");
const rootDir = require("../utils/pathUtils");
const homeRouter = express.Router();

homeRouter.get("/", (req, res, next) => {
  console.log("handling /for Get", req.url, req.method);
  res.sendFile(path.join(rootDir, "views", "home.html") );
});

module.exports = homeRouter;