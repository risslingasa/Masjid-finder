"use client";

import { Crosshair, X } from "lucide-react";
import { DAVAO_DEL_NORTE_AREAS } from "@/data/masjids";

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedAreaId: string;
  onChangeArea: (areaId: string) => void;
  radiusKm: number;
  onChangeRadius: (km: number) => void;
  onUseGps: () => void;
  gpsStatus: string | null;
}

export function LocationModal({
  isOpen,
  onClose,
  selectedAreaId,
  onChangeArea,
  radiusKm,
  onChangeRadius,
  onUseGps,
  gpsStatus,
}: LocationModalProps) {
  if (!isOpen) return null;

  const radiusLabel =
    radiusKm >= 30
      ? "All of Davao del Norte"
      : `Within ${radiusKm.toFixed(1)} km`;

  return (
    <div className="absolute inset-0 z-[500] flex items-center justify-center bg-slate-900/20 p-4 backdrop-blur-[2px]">
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 shadow-2xl ring-1 ring-slate-200">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close location modal"
          className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Top Icon */}
        <img
          src="/logo.png"
          alt="Where to Pray? Logo"
          className="mb-4 h-12 w-12 rounded-2xl bg-emerald-50 object-contain p-1 ring-1 ring-emerald-200"
        />

        <p className="text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
          Where to Pray? • Davao del Norte
        </p>
        <h2 className="mt-1 text-xl font-bold text-slate-900">
          Find Masjids Near You
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-slate-500">
          Your live location helps list the closest masjids and accurate iqamah
          times across Davao del Norte. This is never saved to history.
        </p>

        {/* GPS Button */}
        <button
          type="button"
          onClick={onUseGps}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-emerald-900"
        >
          <Crosshair className="h-4 w-4" />
          Use My GPS Location
        </button>

        {gpsStatus && (
          <p className="mt-2 text-center text-xs font-medium text-emerald-700">
            {gpsStatus}
          </p>
        )}

        {/* Divider */}
        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-[11px] font-medium text-slate-400">
            Or choose a City / Municipality
          </span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        {/* City / Municipality Select */}
        <label className="block text-xs font-semibold text-slate-700">
          Select City / Municipality
        </label>
        <select
          value={selectedAreaId}
          onChange={(e) => onChangeArea(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-700 focus:ring-2 focus:ring-emerald-700/15"
        >
          {DAVAO_DEL_NORTE_AREAS.map((area) => (
            <option key={area.id} value={area.id}>
              {area.label}
            </option>
          ))}
        </select>

        {/* Radius Slider */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700">Search Radius:</span>
            <span className="font-bold text-emerald-700">{radiusLabel}</span>
          </div>
          <input
            type="range"
            min={1}
            max={30}
            step={1}
            value={radiusKm}
            onChange={(e) => onChangeRadius(Number(e.target.value))}
            className="mt-2 w-full accent-emerald-700"
          />
          <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400">
            <span>1 km</span>
            <span>10 km</span>
            <span>20 km</span>
            <span>All of Davao del Norte</span>
          </div>
        </div>

        {/* CTA */}
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Show Masjids
        </button>
      </div>
    </div>
  );
}
