const mongoose = require("mongoose");
require("dotenv").config();

const adminDB = mongoose.createConnection(
    process.env.ADMIN_MONGO_URI
);

adminDB.on("connected", () => {
    console.log("Admin MongoDB connected");
});

adminDB.on("error", (err) => {
    console.error("Admin MongoDB connection error:", err);
});

module.exports = adminDB;