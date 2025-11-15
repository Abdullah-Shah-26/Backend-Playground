const mongoose = require("mongoose");
const User = require("./models/user");

const DB_PATH =
  "mongodb+srv://root:root@backend.sva3lup.mongodb.net/airbnb?appName=BackEnd";

mongoose
  .connect(DB_PATH)
  .then(() => {
    console.log("Connected to MongoDB");
    return User.find();
  })
  .then((users) => {
    console.log("\n=== USERS IN DATABASE ===");
    console.log("Total users:", users.length);
    users.forEach((u) => {
      console.log("\nUser:", u.email);
      console.log("  Name:", u.firstName, u.lastName);
      console.log("  Type:", u.userType);
      console.log("  ID:", u._id);
    });
    mongoose.connection.close();
  })
  .catch((err) => {
    console.error("Error:", err);
    mongoose.connection.close();
  });
