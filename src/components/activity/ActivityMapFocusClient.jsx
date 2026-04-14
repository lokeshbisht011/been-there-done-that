"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";

export default function ActivityMapFocusInner({ lat, lng, title }) {
  if (!lat || !lng) return null;

  const center = [lat, lng];

  return (
    <section className="mt-16">
      <div className="mb-6">
        <h2 className="text-xl font-semibold">Where this happened</h2>
        {title && (
          <p className="text-sm text-muted-foreground">{title}</p>
        )}
      </div>

      <div className="relative h-[420px] w-full overflow-hidden rounded-xl border">
        <MapContainer
          center={center}
          zoom={6}
          className="h-full w-full"
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors &copy; CARTO"
            url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
          />

          <Marker
            position={[lat, lng]}
            icon={placeMarkerIcon(title, "📍")}
          />
        </MapContainer>
      </div>
    </section>
  );
}

function placeMarkerIcon(title, emoji) {
  return L.divIcon({
    className: "place-marker",
    html: `
      <div class="show-labels flex flex-col items-center">
        <div style="font-size: 24px">${emoji}</div>
        <div class="marker-label">${title}</div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });
}
