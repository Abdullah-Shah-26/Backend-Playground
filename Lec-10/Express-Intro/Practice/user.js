const userRequestHandler = (req, res) => {
console.log(req.url, req.method);
  if (req.url === "/") {
   
  } else if (req.url.toLowerCase() === "/submit" && req.method == "POST") {

  }
}

module.exports = userRequestHandler;
