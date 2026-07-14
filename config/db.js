const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongosh "mongodb+srv://cluster0.njl4unz.mongodb.net/" --apiVersion 1 --username swaroopapachipala38_db_user --password 2tvm24c6gk66BcNf");

        console.log("Database Connected Successfully");
    } catch (error) {
        console.log(error);
    }
};

module.exports = connectDB;
