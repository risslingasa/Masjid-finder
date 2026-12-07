"use client";

import "maplibre-gl/dist/maplibre-gl.css";
import { useEffect, useRef } from "react";
import { Crosshair, ExternalLink, Minus, Navigation, Plus } from "lucide-react";
import type * as MapLibreNS from "maplibre-gl";
import type { Masjid } from "@/data/masjids";

interface MasjidMapProps {
  masjids: (Masjid & { distanceKm: number })[];
  selectedMasjidId: string | null;
  onSelectMasjid: (id: string) => void;
  userCoords: { lat: number; lng: number };
  radiusKm: number;
  onOpenLocationModal: () => void;
}

function createCircleGeoJSON(
  lat: number,
  lng: number,
  radiusKm: number,
  points = 64
) {
  const coords: [number, number][] = [];
  const distanceX = radiusKm / (111.32 * Math.cos((lat * Math.PI) / 180));
  const distanceY = radiusKm / 110.574;

  for (let i = 0; i <= points; i++) {
    const theta = (i / points) * (2 * Math.PI);
    coords.push([
      lng + distanceX * Math.cos(theta),
      lat + distanceY * Math.sin(theta),
    ]);
  }

  return {
    type: "FeatureCollection" as const,
    features: [
      {
        type: "Feature" as const,
        geometry: {
          type: "Polygon" as const,
          coordinates: [coords],
        },
        properties: {},
      },
    ],
  };
}

export function MasjidMap({
  masjids,
  selectedMasjidId,
  onSelectMasjid,
  userCoords,
  radiusKm,
  onOpenLocationModal,
}: MasjidMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<MapLibreNS.Map | null>(null);
  const maplibreRef = useRef<typeof MapLibreNS | null>(null);
  const markersRef = useRef<MapLibreNS.Marker[]>([]);
  const userMarkerRef = useRef<MapLibreNS.Marker | null>(null);
  const styleLoadedRef = useRef(false);

  const selectedMasjid =
    masjids.find((m) => m.id === selectedMasjidId) ?? masjids[0] ?? null;

  // Initialize MapLibre GL with OpenFreeMap (OpenMapTiles Positron style)
  useEffect(() => {
    let isMounted = true;

    async function initMap() {
      if (!containerRef.current || mapRef.current) return;

      const maplibregl = await import("maplibre-gl");
      if (!isMounted || !containerRef.current) return;

      maplibregl.setWorkerUrl("/maplibre-gl-worker.mjs");
      maplibreRef.current = maplibregl;

      const map = new maplibregl.Map({
        container: containerRef.current,
        style: "https://tiles.openfreemap.org/styles/positron",
        center: [userCoords.lng, userCoords.lat],
        zoom: radiusKm >= 30 ? 10.5 : 13,
        attributionControl: false,
      });

      map.addControl(
        new maplibregl.AttributionControl({ compact: false }),
        "bottom-left"
      );

      map.on("load", () => {
        styleLoadedRef.current = true;
        map.addSource("search-radius", {
          type: "geojson",
          data: createCircleGeoJSON(userCoords.lat, userCoords.lng, radiusKm),
        });

        map.addLayer({
          id: "search-radius-fill",
          type: "fill",
          source: "search-radius",
          paint: {
            "fill-color": "#10b981",
            "fill-opacity": radiusKm < 30 ? 0.06 : 0,
          },
        });

        map.addLayer({
          id: "search-radius-line",
          type: "line",
          source: "search-radius",
          paint: {
            "line-color": "#059669",
            "line-width": 1.5,
            "line-dasharray": [4, 4],
            "line-opacity": radiusKm < 30 ? 0.75 : 0,
          },
        });
      });

      mapRef.current = map;
    }

    initMap();

    return () => {
      isMounted = false;
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
      styleLoadedRef.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Recenter map & update search radius when userCoords or radiusKm change
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    map.easeTo({
      center: [userCoords.lng, userCoords.lat],
      duration: 500,
    });

    if (styleLoadedRef.current) {
      const source = map.getSource("search-radius") as
        | MapLibreNS.GeoJSONSource
        | undefined;
      source?.setData(
        createCircleGeoJSON(userCoords.lat, userCoords.lng, radiusKm)
      );
      if (map.getLayer("search-radius-fill")) {
        map.setPaintProperty(
          "search-radius-fill",
          "fill-opacity",
          radiusKm < 30 ? 0.06 : 0
        );
      }
      if (map.getLayer("search-radius-line")) {
        map.setPaintProperty(
          "search-radius-line",
          "line-opacity",
          radiusKm < 30 ? 0.75 : 0
        );
      }
    }
  }, [userCoords.lat, userCoords.lng, radiusKm]);

  // Render blue user dot + masjid markers
  useEffect(() => {
    const map = mapRef.current;
    const maplibregl = maplibreRef.current;
    if (!map || !maplibregl) return;

    // User location marker (blue dot with soft halo)
    userMarkerRef.current?.remove();
    const userEl = document.createElement("div");
    userEl.innerHTML = `
      <div style="position:relative;width:36px;height:36px;display:flex;align-items:center;justify-content:center;">
        <span style="position:absolute;inset:0;border-radius:9999px;background:rgba(37,99,235,0.22);"></span>
        <span style="position:relative;width:14px;height:14px;border-radius:9999px;background:#2563eb;border:2.5px solid #ffffff;box-shadow:0 2px 6px rgba(0,0,0,0.25);"></span>
      </div>
    `;
    userMarkerRef.current = new maplibregl.Marker({ element: userEl })
      .setLngLat([userCoords.lng, userCoords.lat])
      .addTo(map);

    // Masjid markers
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = masjids.map((masjid) => {
      const isSelected = masjid.id === selectedMasjid?.id;
      const safeName = masjid.name.replace(/</g, "&lt;").replace(/>/g, "&gt;");

      const el = document.createElement("button");
      el.type = "button";
      el.style.cursor = "pointer";
      el.style.border = "none";
      el.style.background = "transparent";
      el.style.padding = "0";
      el.innerHTML = `
        <div style="display:flex;flex-direction:column;align-items:center;">
          <div style="
            display:inline-flex;
            align-items:center;
            gap:5px;
            padding:4px 10px;
            border-radius:9999px;
            font-size:11px;
            font-weight:700;
            white-space:nowrap;
            max-width:170px;
            overflow:hidden;
            text-overflow:ellipsis;
            box-shadow:0 3px 10px rgba(15,23,42,0.18);
            background:${isSelected ? "#065f46" : "#ffffff"};
            color:${isSelected ? "#ffffff" : "#0f172a"};
            border:${isSelected ? "2px solid #ffffff" : "1px solid #cbd5e1"};
          ">
            <span style="width:7px;height:7px;border-radius:9999px;flex-shrink:0;background:${isSelected ? "#34d399" : "#059669"};"></span>
            <span style="overflow:hidden;text-overflow:ellipsis;">${safeName}</span>
          </div>
          <div style="
            width:8px;
            height:8px;
            transform:rotate(45deg);
            margin-top:-4px;
            background:${isSelected ? "#065f46" : "#ffffff"};
            border-right:${isSelected ? "none" : "1px solid #cbd5e1"};
            border-bottom:${isSelected ? "none" : "1px solid #cbd5e1"};
          "></div>
        </div>
      `;

      el.addEventListener("click", () => {
        onSelectMasjid(masjid.id);
      });

      return new maplibregl.Marker({
        element: el,
        anchor: "bottom",
      })
        .setLngLat([masjid.longitude, masjid.latitude])
        .addTo(map);
    });
  }, [masjids, selectedMasjid?.id, userCoords.lat, userCoords.lng, onSelectMasjid]);

  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden bg-[#eef1ef]">
      {/* MapLibre GL Container */}
      <div ref={containerRef} className="h-full w-full" />

      {/* Top-Right Circular Controls */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
        <button
          type="button"
          onClick={onOpenLocationModal}
          title="Change Location"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
        >
          <Crosshair className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomIn()}
          title="Zoom in"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => mapRef.current?.zoomOut()}
          title="Zoom out"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md ring-1 ring-slate-200 transition-colors hover:bg-slate-50"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Bottom Selected Masjid Floating Card */}
      {selectedMasjid && (
        <div className="absolute right-4 bottom-8 left-4 z-20 rounded-2xl bg-white/95 p-4 shadow-lg ring-1 ring-slate-200 backdrop-blur-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">
                  {selectedMasjid.name}
                </span>
                <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                  {selectedMasjid.distanceKm.toFixed(1)} km away
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                {selectedMasjid.address} • Asr Iqamah:{" "}
                <strong className="text-slate-800">
                  {selectedMasjid.iqamah.asr}
                </strong>
              </p>
            </div>

            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${selectedMasjid.latitude},${selectedMasjid.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-900"
            >
              <Navigation className="h-3.5 w-3.5" />
              Open in Google Maps
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
