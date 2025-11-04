import mongoose from "mongoose";

const storeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: String,
  location: {
    type: { type: String, enum: ["Point"], required: true },
    coordinates: { type: [Number], required: true },
  },
});

storeSchema.index({ location: "2dsphere" }); // ✅ Needed for Geo queries

const Store = mongoose.model("Store", storeSchema);
export default Store;
