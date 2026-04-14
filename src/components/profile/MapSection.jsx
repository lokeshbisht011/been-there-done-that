"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

import L from "leaflet";
import clsx from "clsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function FitBoundsPoints({ points }) {
  const map = useMap();

  useEffect(() => {
    if (!points?.length) return;

    if (points.length === 1) {
      map.flyTo(points[0], 5, { duration: 0.6 });
      return;
    }

    let bounds = L.latLngBounds(points);
    const isTooTight =
      bounds.getNorthEast().distanceTo(bounds.getSouthWest()) < 100000;

    if (isTooTight) {
      bounds = bounds.pad(1);
    }

    map.fitBounds(bounds, {
      padding: [20, 20],
      maxZoom: 16,
    });
  }, [points, map]);

  return null;
}

export default function MapSection({ places = [], activities = [], username }) {
  const [showPlaces, setShowPlaces] = useState(true);
  const [showActivities, setShowActivities] = useState(true);
  const [selectedCountry, setSelectedCountry] = useState("all");

  const placeMarkers = useMemo(() => {
    return places
      .filter((p) => p.location?.lat && p.location?.lng)
      .map((p) => ({
        type: "place",
        id: p.id,
        title: p.title,
        lat: p.location.lat,
        lng: p.location.lng,
        country: p.location.country,
        date: p.visitMeta?.startDate,
        slug: p.slug,
      }));
  }, [places]);

  const activityMarkers = useMemo(() => {
    return activities
      .filter((a) => a.location?.lat && a.location?.lng)
      .map((a) => ({
        type: "activity",
        id: a.id,
        title: a.title + ", " + a.location.title,
        country: a.location.country,
        lat: a.location.lat,
        lng: a.location.lng,
        date: a.date,
        slug: a.slug,
      }));
  }, [activities]);

  const countries = useMemo(() => {
    const set = new Set();
    [...placeMarkers, ...activityMarkers].forEach((m) => {
      if (m.country) set.add(m.country);
    });
    return Array.from(set).sort();
  }, [placeMarkers, activityMarkers]);

  const markers = useMemo(() => {
    let list = [
      ...(showPlaces ? placeMarkers : []),
      ...(showActivities ? activityMarkers : []),
    ];

    if (selectedCountry !== "all") {
      list = list.filter((m) => m.country === selectedCountry);
    }

    return list;
  }, [
    showPlaces,
    showActivities,
    placeMarkers,
    activityMarkers,
    selectedCountry,
  ]);

  const DEFAULT_CENTER = [20, 20];

  const center =
    markers?.length && markers[0]?.lat && markers[0]?.lng
      ? [markers[0].lat, markers[0].lng]
      : DEFAULT_CENTER;

  return (
    <section className="mt-12">
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">My World</h2>
          <p className="text-sm text-muted-foreground">
            Places I’ve been and experiences I’ve lived
          </p>
        </div>
        <div className="flex w-full flex-wrap items-center gap-2 text-sm font-medium sm:w-auto sm:gap-3">
          <button
            type="button"
            onClick={() => setShowPlaces((s) => !s)}
            className={clsx(
              "flex items-center rounded-full px-3 py-1 border transition",
              showPlaces
                ? "bg-brand/20 text-brand border-brand/90 border-2"
                : "bg-background text-muted-foreground"
            )}
          >
            📍 Places ({places.length})
          </button>

          <button
            type="button"
            onClick={() => setShowActivities((s) => !s)}
            className={clsx(
              "flex items-center rounded-full px-3 py-1 border transition",
              showActivities
                ? "bg-brand/20 text-brand border-brand/90 border-2"
                : "bg-background text-muted-foreground"
            )}
          >
            ✨ Activities ({activities.length})
          </button>

          <Select value={selectedCountry} onValueChange={setSelectedCountry}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder="Filter country" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">🌍 All countries</SelectItem>
              {countries.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="relative h-[320px] w-full overflow-hidden rounded-xl border sm:h-[420px]">
        <MapContainer
          center={center}
          zoom={4}
          className="h-full w-full"
          scrollWheelZoom={false}
        >
          <FitBoundsPoints
            points={[...markers.map((p) => [p.lat, p.lng])]}
          />

          <ZoomLabelController minZoom={5} />
          <TileLayer
            attribution="&copy; OpenStreetMap contributors &copy; CARTO"
            url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
          />

          {markers.map((m) =>
            m.type === "place" ? (
              <Marker
                key={m.id}
                position={[m.lat, m.lng]}
                icon={placeMarkerIcon(m.title, "📍")}
              >
                <Popup closeButton={false} offset={[0, -8]}>
                  <MapPopupCard
                    title={m.title}
                    date={m.date}
                    slug={m.slug}
                    username={username}
                    type="places"
                  />
                </Popup>
              </Marker>
            ) : (
              <Marker
                key={m.id}
                position={[m.lat, m.lng]}
                icon={placeMarkerIcon(m.title, "✨")}
              >
                <Popup closeButton={false} offset={[0, -8]}>
                  <MapPopupCard
                    title={m.title}
                    date={m.date}
                    slug={m.slug}
                    username={username}
                    type="activities"
                  />
                </Popup>
              </Marker>
            )
          )}
        </MapContainer>
      </div>
    </section>
  );
}

function MapPopupCard({ title, date, username, slug, type = "places" }) {
  return (
    <Link
      href={`/${username}/${type}/${slug}`}
      className="block w-[180px] rounded-lg border bg-background p-2 shadow-sm transition hover:shadow-md"
    >
      <div className="space-y-1">
        <p className="text-sm font-medium leading-tight line-clamp-2">
          {title}
        </p>

        {date && (
          <p className="text-xs text-muted-foreground">
            {new Date(date).toLocaleDateString()}
          </p>
        )}
      </div>
    </Link>
  );
}

function placeMarkerIcon(title, emoji) {
  return L.divIcon({
    className: "place-marker",
    html: `
      <div class="flex flex-col items-center">
        <div style="font-size: 24px">${emoji}</div>
        <div class="marker-label">${title}</div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });
}

function ZoomLabelController({ minZoom = 6 }) {
  const map = useMap();

  useEffect(() => {
    function updateLabels() {
      const zoom = map.getZoom();
      const mapEl = map.getContainer();

      if (zoom >= minZoom) {
        mapEl.classList.add("show-labels");
      } else {
        mapEl.classList.remove("show-labels");
      }
    }

    updateLabels();
    map.on("zoomend", updateLabels);

    return () => map.off("zoomend", updateLabels);
  }, [map, minZoom]);

  return null;
}
