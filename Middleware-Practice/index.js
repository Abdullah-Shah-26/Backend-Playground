const express = require("express");
const app = express();

app.use((req, res, next) => {
  console.log("1st Dummy Middleware", req.url, req.path);
  next();
});

app.use( (req, res, next) => {
  console.log("2nd Dummy Middleware");
  next();
});

app.get("/", (req, res, next) => {
  console.log("3rd Middleware GET/");
  res.send("<html><h1>WELCOME</h1></html>");
});

app.use(express.urlencoded({extended: false}));

app.get("/contact-us", (req, res, next) => {
  console.log("Contact form (GET)");
  res.send(`<html>
   <body>
    <h1>Form</h1>
    <form action="/contact-us" method="POST">
      <p>Enter your name</p>
      <input type="text" placeholder="Name..."></input>
      <br></br>
      <p>Enter your Email</p>
      <input type="email" placeholder="Email..."></input>
      <input type="submit"method="POST"></input>
    </form>
    </body>
  </html>`);
});

// Simple Post handler ? to receive the form 
app.post("/contact-us",(req,res)=>{
  console.log("Contact Middleware POST");
  res.send( `<html>
    <body>
   <h1>Thanks</h1></body></html>`);
});


const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
