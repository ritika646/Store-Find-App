import Store from "../models/Store.js";

export const getNearbyStores = async (req, res) => {
  try {
    const { lat, lon, distance } = req.query;

    if (!lat || !lon) {
      return res.status(400).json({ message: "Latitude and longitude are required" });
    }

    const radius = parseFloat(distance) / 6378.1; // convert km → radians

    const stores = await Store.find({
      location: {
        $geoWithin: {
          $centerSphere: [[parseFloat(lon), parseFloat(lat)], radius],
        },
      },
    });

    res.json(stores);
  } catch (err) {
    console.error("Error finding nearby stores:", err);
    res.status(500).json({ message: "Server error" });
  }
};
