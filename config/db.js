const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb+srv://swaroopapachipala38_db_user:2tvm24c6gk66BcNf@cluster0.njl4unz.mongodb.net/");

        console.log("Database Connected Successfully");
    } catch (error) {
        console.log(error);
    }
};

module.exports = connectDB;
