const http = require("http");
const handler  = require('./page');

const server = http.createServer(handler);

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Connected to Server`);
});
