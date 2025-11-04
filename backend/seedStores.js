import mongoose from "mongoose";
import dotenv from "dotenv";
import Store from "./models/Store.js";

dotenv.config();

const stores = [
  {
    name: "Kailash Bakery",
    address: "Boring Road, Patna",
    location: { type: "Point", coordinates: [85.101, 25.612] },
  },
  {
    name: "Chai Adda",
    address: "Gandhi Maidan, Patna",
    location: { type: "Point", coordinates: [85.144, 25.612] },
  },
  {
    name: "Royal Sweets & Snacks",
    address: "Bailey Road, Patna",
    location: { type: "Point", coordinates: [85.097, 25.609] },
  },
  {
    name: "City Supermarket",
    address: "Kankarbagh Main Road, Patna",
    location: { type: "Point", coordinates: [85.158, 25.594] },
  },
  {
    name: "The Book Corner",
    address: "Ashok Rajpath, Patna",
    location: { type: "Point", coordinates: [85.155, 25.620] },
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Store.deleteMany({});
    await Store.insertMany(stores);
    console.log("✅ Sample stores inserted successfully!");
    mongoose.connection.close();
  })
  .catch((err) => console.error("❌ MongoDB error:", err));
