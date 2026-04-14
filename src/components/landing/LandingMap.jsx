"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useMap } from "react-leaflet";
import { useEffect } from "react";
import L from "leaflet";

const LOCATIONS = [
  { title: "Taj Mahal", lat: 27.1751, lng: 78.0421, country: "India" },
  { title: "Eiffel Tower", lat: 48.8584, lng: 2.2945, country: "France" },
  { title: "Great Wall", lat: 40.4319, lng: 116.5704, country: "China" },
  { title: "Northern Lights", lat: 69.6492, lng: 18.9553, country: "Norway" },
  { title: "Dubai", lat: 25.1972, lng: 55.2744, country: "UAE" },
  { title: "Safari Kenya", lat: -1.2921, lng: 36.782, country: "Kenya" },
  { title: "Swiss Alps", lat: 45.9763, lng: 7.6586, country: "Switzerland" },
  { title: "Tokyo", lat: 35.6762, lng: 139.6503, country: "Japan" },
  { title: "New York", lat: 40.7128, lng: -74.006, country: "USA" },
  { title: "Sydney Opera House", lat: -33.8568, lng: 151.2153, country: "Australia" },
];

function FitBounds({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points?.length) return;
    if (points.length === 1) {
      map.flyTo(points[0], 5, { duration: 0.6 });
      return;
    }
    let bounds = L.latLngBounds(points);
    const isTooTight = bounds.getNorthEast().distanceTo(bounds.getSouthWest()) < 100000;
    if (isTooTight) {
      bounds = bounds.pad(1);
    }
    map.fitBounds(bounds, { padding: [24, 24], maxZoom: 14 });
  }, [points, map]);

  return null;
}

function premiumMarkerIcon(title, emoji) {
  return L.divIcon({
    className: "landing-map-pin",
    html: `
      <div class="landing-map-pin__wrap">
        <div class="landing-map-pin__inner">
          <span class="landing-map-pin__emoji">${emoji}</span>
        </div>
        <div class="landing-map-pin__label">${title}</div>
      </div>
    `,
    iconSize: [80, 72],
    iconAnchor: [40, 44],
  });
}

export default function LandingMap() {
  const points = LOCATIONS.map((l) => [l.lat, l.lng]);
  const center = points.length ? [LOCATIONS[0].lat, LOCATIONS[0].lng] : [20, 20];

  return (
    <div className="landing-map-premium h-full w-full rounded-xl overflow-hidden">
      <MapContainer
        center={center}
        zoom={2}
        className="landing-map-premium__container h-full w-full"
        scrollWheelZoom={false}
      >
        <FitBounds points={points} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager_nolabels/{z}/{x}/{y}{r}.png"
        />
        {LOCATIONS.map((loc) => (
          <Marker
            key={loc.title}
            position={[loc.lat, loc.lng]}
            icon={premiumMarkerIcon(loc.title, "📍")}
          >
            <Popup closeButton={false} offset={[0, -18]} className="landing-map-popup">
              <div className="landing-map-popup__card">
                <span className="landing-map-popup__accent" />
                <p className="landing-map-popup__title">{loc.title}</p>
                <p className="landing-map-popup__country">{loc.country}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
