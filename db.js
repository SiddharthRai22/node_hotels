// step-1 import mongoose
const mongoose = require("mongoose");

// step-1 Define the MongoDB connection URL
const mongoURL = "mongodb://localhost:27017/hotels"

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