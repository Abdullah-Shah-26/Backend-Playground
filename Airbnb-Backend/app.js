// CORE MODULE
const path = require("path");
// EXTERNAL MODULE
const express = require("express");
const session = require("express-session");
const multer = require("multer");
// LOCAL MODULE
const storeRouter = require("./routes/storeRouter");
const hostRouter = require("./routes/hostRouter");
const authRouter = require("./routes/authRouter");
const rootDir = require("./utils/pathUtils");
const errorsController = require("./controllers/error");
const { default: mongoose } = require("mongoose");
const app = express();
const MongDBStore = require("connect-mongodb-session")(session);
app.set("view engine", "ejs");

const DB_PATH =
  "mongodb+srv://root:root@backend.sva3lup.mongodb.net/airbnb?appName=BackEnd";

const store = new MongDBStore({
  uri: DB_PATH,
  collection: "sessions",
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
} );

const upload = multer({ storage: storage });

// parse all post request
app.use(express.urlencoded({ extended: false }));

app.use(
  session({
    secret: "12345",
    resave: false,
    saveUninitialized: true,
    store,
  })
);

// Single middleware to set isLoggedIn
app.use((req, res, next) => {
  res.locals.isLoggedIn = !!req.session.isLoggedIn;
  res.locals.user = req.session.user || null;
  next();
});

app.use(express.static(path.join(rootDir, "public")));
app.use("/uploads", express.static(path.join(rootDir, "uploads")));

app.use("/host", (req, res, next) => {
  const user = req.session.user;
  if (user && user.userType === "host") {
    return next();
  }
  res.redirect("/login");
});

app.use(storeRouter);
app.use(authRouter);
app.use("/host", upload.single("photo"), hostRouter);
app.use(errorsController.pageNotFound);

const PORT = 3000;

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to Mongo");
    app.listen(3000, () => {
      console.log(`Server running on address http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Error while connecting to Mongo: ", err);
  });
  