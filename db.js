// step-1 import mongoose
const mongoose = require("mongoose");
// import dotenv file and config
require("dotenv").config();

// step-1 Define the MongoDB connection URL
// local MongoDB URL
// const mongoURL = process.env.MONGODB_URL_LOCAL;
// Online MongoDB URL
const mongoURL = process.env.MONGODB_URL;
// step-2 Setup MongoDB connection
mongoose.connect(mongoURL, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})

// step-3
// Get the default connection
// Mongoose maintains a default connection object representing the MongoDB connection.
const db = mongoose.connection;

// step-4 Define event listeners for database connection
db.on("connected", () => {
    console.log("Connected to MongoDB server");
});

db.on("error", (err) => {
    console.log("MongoDB connection error", err);
});

db.on("disconnected", () => {
    console.log("MongoDB disconnected");
});

// export the database connection
module.exports = db;