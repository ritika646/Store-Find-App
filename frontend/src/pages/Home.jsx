import { useEffect, useState } from "react";
import axios from "axios";
import API from "../api";
import MapView from "../components/MapView";

export default function Home() {
  const [position, setPosition] = useState([25.6129, 85.1434]); // Default: Patna
  const [distance, setDistance] = useState(2);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState(""); // search text
  const [mode, setMode] = useState("store"); // "store" or "address"

  // 🧭 Get user's current location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        () => console.warn("Location not allowed, using default.")
      );
    }
  }, []);

  // 🗺 Fetch nearby stores
  useEffect(() => {
    if (!position || isNaN(position[0]) || isNaN(position[1])) return;

    API.get(`/store/nearby?lat=${position[0]}&lon=${position[1]}&distance=${distance}`)
      .then((res) => setStores(Array.isArray(res.data) ? res.data : []))
      .catch(console.error);
  }, [position, distance]);

  // 🔍 Filter stores by name
  const filteredStores =
    mode === "store"
      ? stores.filter((s) =>
          s?.name?.toLowerCase().includes(search.toLowerCase())
        )
      : stores;

  // 🌍 Address Search (Geocoding via OpenStreetMap)
  const handleAddressSearch = async (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    try {
      const res = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: { q: search, format: "json", limit: 1 },
      });
      if (res.data.length > 0) {
        const { lat, lon } = res.data[0];
        setPosition([parseFloat(lat), parseFloat(lon)]);
      } else {
        alert("Address not found!");
      }
    } catch (err) {
      console.error("Geocoding failed:", err);
    }
  };

  // 🧭 Move map when exactly one store matches
 // 🧭 Move map when exactly one store matches
useEffect(() => {
  if (
    mode === "store" &&
    search.trim() &&
    filteredStores.length === 1 &&
    filteredStores[0]?.location?.coordinates
  ) {
    const [lon, lat] = filteredStores[0].location.coordinates;
    setPosition([lat, lon]);
  }
}, [search, mode, filteredStores]);


  return (
    <div className="container">
      <h2>🗺️ Store Finder — Patna</h2>

      <div className="controls">
        <div>
          <label>Search Mode:</label>
          <select value={mode} onChange={(e) => setMode(e.target.value)}>
            <option value="store">By Store Name</option>
            <option value="address">By Address</option>
          </select>
        </div>

        <form onSubmit={handleAddressSearch}>
          <label>{mode === "store" ? "Store Name:" : "Address:"}</label>
          <input
            placeholder={mode === "store" ? "e.g. Chai Adda" : "e.g. Gandhi Maidan, Patna"}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {mode === "address" && <button type="submit">Search</button>}
        </form>

        <label>Distance: {distance} km</label>
        <input
          type="range"
          min="0.5"
          max="10"
          step="0.5"
          value={distance}
          onChange={(e) => setDistance(e.target.value)}
        />
      </div>

      <MapView position={position} stores={filteredStores} distance={distance} />
    </div>
  );
}
