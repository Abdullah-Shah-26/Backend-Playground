const Home = require("../models/home");
const fs = require("fs");
const path = require("path");

exports.getAddHome = (req, res, next) => {
  res.render("host/edit-home", {
    pageTitle: "Add Home to airbnb",
    currentPage: "addHome",
    editing: false,
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
  });
};

exports.getEditHome = (req, res, next) => {
  const homeId = req.params.homeId;
  const editing = req.query.editing === "true";

  Home.findById(homeId).then((home) => {
    if (!home) {
      console.log("Home not found for editing.");
      return res.redirect("/host/host-home-list");
    }

    console.log(homeId, editing, home);
    res.render("host/edit-home", {
      home: home,
      pageTitle: "Edit your Home",
      currentPage: "host-homes",
      editing: editing,
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user,
    });
  });
};

exports.getHostHomes = (req, res, next) => {
  Home.find().then((registeredHomes) => {
    res.render("host/host-home-list", {
      registeredHomes: registeredHomes,
      pageTitle: "Host Homes List",
      currentPage: "host-homes",
      isLoggedIn: req.session.isLoggedIn,
      user: req.session.user,
    });
  });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, price, location, rating, description } = req.body;
  const photoUrl = req.file ? `/uploads/${req.file.filename}` : "";
  console.log("Uploaded file:", req.file);

  if (!req.file) {
    return res.status(422).send("No image provided");
  }

  const home = new Home({
    houseName,
    price,
    location,
    rating,
    photoUrl,
    description,
  });
  home
    .save()
    .then(() => {
      console.log("Home Saved successfully");
      res.redirect("/host/host-home-list");
    })
    .catch((err) => {
      console.log("Error while saving home: ", err);
      res.redirect("/host/add-home");
    });
};

exports.postEditHome = (req, res, next) => {
  const { id, houseName, price, location, rating, description } = req.body;
  Home.findById(id)
    .then((home) => {
      home.houseName = houseName;
      home.price = price;
      home.location = location;
      home.rating = rating;

      // If new file uploaded, delete old image
      if (req.file) {
        if (home.photoUrl) {
          const oldImagePath = path.join(__dirname, "..", home.photoUrl);
          fs.unlink(oldImagePath, (err) => {
            if (err) console.log("Error deleting old image:", err);
            else console.log("Old image deleted successfully");
          });
        }
        home.photoUrl = `/uploads/${req.file.filename}`;
      }

      home.description = description;
      return home.save();
    })
    .then((result) => {
      console.log("Home updated ", result);
      res.redirect("/host/host-home-list");
    })
    .catch((err) => {
      console.log("Error while updating home: ", err);
      res.redirect("/host/host-home-list");
    });
};

exports.postDeleteHome = (req, res, next) => {
  const homeId = req.params.homeId;
  console.log("Came to delete ", homeId);

  Home.findById(homeId)
    .then((home) => {
      // Delete image file if it exists
      if (home.photoUrl) {
        const imagePath = path.join(__dirname, "..", home.photoUrl);
        fs.unlink(imagePath, (err) => {
          if (err) console.log("Error deleting image:", err);
          else console.log("Image deleted successfully");
        });
      }
      return Home.findByIdAndDelete(homeId);
    })
    .then(() => {
      res.redirect("/host/host-home-list");
    })
    .catch((error) => {
      console.log("Error while deleting home: ", error);
      res.redirect("/host/host-home-list");
    });
};
