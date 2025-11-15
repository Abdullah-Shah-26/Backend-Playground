const fs = require("fs");

fs.writeFile("output.txt", "Writing Data in File", (err) => {
  if (err) console.log("Error Occured");
  else console.log("File Written Successfully");
});
