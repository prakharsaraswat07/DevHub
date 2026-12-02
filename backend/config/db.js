
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
        family: 4
    });

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
    console.error("MongoDB Connection Failed!");
    console.error("Error Name:", error.name);
    console.error("Error Details:", error);

    if (error.reason?.servers) {
        for (const [address, server] of error.reason.servers) {
            console.log("Server:", address);
            console.log("Server Error:", server.error?.message);
        }
    }

    process.exit(1);
}
};

module.exports = connectDB;
