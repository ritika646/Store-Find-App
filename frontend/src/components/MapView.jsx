import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Fix marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.3/dist/images/marker-shadow.png",
});

// Helper to move the map dynamically
function ChangeMapView({ center }) {
  const map = useMap();

  useEffect(() => {
    if (center && !isNaN(center[0]) && !isNaN(center[1])) {
      map.flyTo(center, 15, { animate: true, duration: 1 });
    }
  }, [center, map]); // ✅ include "map" dependency

  return null;
}

export default function MapView({ position, stores, distance }) {
  if (!position || isNaN(position[0]) || isNaN(position[1])) {
    return <p>Loading map...</p>;
  }

  const center = [position[0], position[1]];
  const radius = (distance || 2) * 1000;

  return (
    <MapContainer center={center} zoom={14} style={{ height: "70vh", width: "100%" }}>
      <ChangeMapView center={center} />
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      <Marker position={center}><Popup>You are here</Popup></Marker>
      <Circle center={center} radius={radius} pathOptions={{ fillOpacity: 0.1 }} />

      {stores.map((s) =>
        s.location?.coordinates ? (
          <Marker key={s._id} position={[s.location.coordinates[1], s.location.coordinates[0]]}>
            <Popup>
              <b>{s.name}</b><br />{s.address}
            </Popup>
          </Marker>
        ) : null
      )}
    </MapContainer>
  );
}
