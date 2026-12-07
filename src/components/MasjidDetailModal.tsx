"use client";

import {
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  MapPin,
  Star,
  Users,
  X,
} from "lucide-react";
import type { Masjid } from "@/data/masjids";

interface MasjidDetailModalProps {
  masjid: (Masjid & { distanceKm: number }) | null;
  onClose: () => void;
}

export function MasjidDetailModal({ masjid, onClose }: MasjidDetailModalProps) {
  if (!masjid) return null;

  const scheduleRows = [
    { label: "Fajr", time: masjid.iqamah.fajr },
    { label: "Dhuhr", time: masjid.iqamah.dhuhr },
    { label: "Asr", time: masjid.iqamah.asr, active: true },
    { label: "Maghrib", time: masjid.iqamah.maghrib },
    { label: "Isha", time: masjid.iqamah.isha },
    { label: "Jumu'ah (Friday)", time: masjid.iqamah.jumuah },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-wrap items-center gap-2 pr-8">
          <h2 className="text-xl font-bold text-slate-900">{masjid.name}</h2>
          {masjid.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Verified
            </span>
          )}
        </div>

        <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
          <MapPin className="h-4 w-4 text-emerald-700" />
          {masjid.address}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
          <span className="inline-flex items-center gap-1 text-slate-800">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <strong>{masjid.rating.toFixed(1)}</strong> ({masjid.reviewCount}{" "}
            reviews)
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-4 w-4 text-emerald-700" />
            {masjid.capacity.toLocaleString()} capacity
          </span>
          <span className="inline-flex items-center gap-1 text-emerald-700">
            <Compass className="h-4 w-4" />
            291° WNW Qibla
          </span>
        </div>

        {/* Iqamah Schedule */}
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="mb-3 flex items-center gap-2 text-xs font-bold tracking-wider text-slate-700 uppercase">
            <Clock className="h-4 w-4 text-emerald-700" />
            Daily Iqamah Schedule
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {scheduleRows.map((row) => (
              <div
                key={row.label}
                className={`rounded-xl border px-3 py-2 ${
                  row.active
                    ? "border-emerald-700 bg-emerald-800 text-white"
                    : "border-slate-200 bg-white text-slate-800"
                }`}
              >
                <div
                  className={`text-[11px] font-medium ${
                    row.active ? "text-emerald-200" : "text-slate-500"
                  }`}
                >
                  {row.label}
                </div>
                <div className="mt-0.5 text-sm font-bold">{row.time}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Facilities */}
        <div className="mt-4">
          <h3 className="text-xs font-bold tracking-wider text-slate-600 uppercase">
            Facilities & Notes
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {masjid.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Close
          </button>
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${masjid.latitude},${masjid.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900"
          >
            Get Directions
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
}
