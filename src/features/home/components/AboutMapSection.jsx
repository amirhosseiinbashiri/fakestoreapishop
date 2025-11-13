// components/AboutMapSection.jsx
import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import "leaflet-routing-machine";
import { motion } from "framer-motion";

import useTheme from "../../../stores/useTheme";

const DESTINATION = { lat: 35.7035715, lng: 51.4054581 };
const TILE_URL = {
  light: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
};

function Routing({ userPosition }) {
  const map = useMap();
  const { theme } = useTheme();

  useEffect(() => {
    if (!map || !userPosition) return;

    const control = L.Routing.control({
      waypoints: [
        L.latLng(userPosition.lat, userPosition.lng),
        L.latLng(DESTINATION.lat, DESTINATION.lng),
      ],
      lineOptions: {
        styles: [{ color: theme === "light" ? "#3b82f6" : "#60a5fa", weight: 4, opacity: 0.85 }],
      },
      createMarker: () => null,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
    }).addTo(map);

    return () => map.removeControl(control);
  }, [map, userPosition, theme]);

  return null;
}

export default function AboutMapSection() {
  const { theme } = useTheme();
  const [userPosition, setUserPosition] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setError("Location access denied."),
        { enableHighAccuracy: true, timeout: 10000 }
      );
    } else {
      setError("Geolocation not supported.");
    }
  }, []);

  const tileUrl = TILE_URL[theme];
  const bgCard = theme === "light" ? "bg-white/90" : "bg-slate-800/90";
  const textColor = theme === "light" ? "text-gray-800" : "text-gray-200";
  const accent = theme === "light" ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-500 hover:bg-blue-400";

  return (
    <section className="py-16 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className={`relative rounded-3xl overflow-hidden shadow-2xl border ${bgCard} backdrop-blur-md p-6 md:p-8 flex flex-col md:flex-row items-center gap-6 md:gap-8`}
        >
          {/* نقشه */}
          <div className="w-full md:w-1/2 h-64 md:h-80 rounded-2xl overflow-hidden shadow-inner">
            {userPosition ? (
              <MapContainer center={[userPosition.lat, userPosition.lng]} zoom={13} className="h-full w-full">
                <TileLayer url={tileUrl} attribution='&copy; OpenStreetMap' />
                <Marker position={[userPosition.lat, userPosition.lng]} />
                <Marker position={[DESTINATION.lat, DESTINATION.lng]} />
                <Routing userPosition={userPosition} />
              </MapContainer>
            ) : (
              <div className={`h-full flex items-center justify-center text-sm ${textColor} bg-gradient-to-br from-gray-100 to-gray-50 dark:from-slate-700 dark:to-slate-800`}>
                {error || "Locating you..."}
              </div>
            )}
          </div>

          {/* متن + دکمه */}
          <div className="w-full md:w-1/2 space-y-4 text-center md:text-left">
            <h3 className={`text-2xl md:text-3xl font-bold ${textColor}`}>
              Wherever you are,<br />we’re just a tap away.
            </h3>
            <p className={`text-sm md:text-base ${theme === "light" ? "text-gray-600" : "text-gray-400"}`}>
              Get real-time directions to Hexa Coffee from your current location.
            </p>

            <motion.a
              href={`https://www.google.com/maps/dir/?api=1&destination=${DESTINATION.lat},${DESTINATION.lng}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-block px-6 py-3 ${accent} text-white font-semibold text-sm rounded-full shadow-lg transition-all backdrop-blur-sm`}
            >
              Open in Google Maps
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}