"use client";

import {
  Bookmark,
  CheckCircle2,
  Compass,
  Info,
  Navigation,
  Star,
} from "lucide-react";
import type { Masjid } from "@/data/masjids";

interface MasjidCardProps {
  masjid: Masjid & { distanceKm: number };
  isSelected: boolean;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onViewDetails: (masjid: Masjid & { distanceKm: number }) => void;
  onShowOnMap: (masjid: Masjid & { distanceKm: number }) => void;
}

export function MasjidCard({
  masjid,
  isSelected,
  isSaved,
  onToggleSave,
  onViewDetails,
  onShowOnMap,
}: MasjidCardProps) {
  const isFeatured = Boolean(masjid.isCommunityHub);

  return (
    <article
      className={`relative rounded-2xl border bg-white p-4 transition-all ${
        isSelected || isFeatured
          ? "border-emerald-700 shadow-sm ring-1 ring-emerald-700/15"
          : "border-slate-200 hover:border-slate-300 hover:shadow-sm"
      }`}
    >
      {isFeatured && (
        <div className="absolute -top-2.5 right-4 inline-flex items-center gap-1 rounded-full bg-emerald-800 px-3 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase shadow-sm">
          <span>★</span> Community Hub
        </div>
      )}

      {/* Header Row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="text-base font-bold text-slate-900">{masjid.name}</h3>
          {masjid.verified && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
              <CheckCircle2 className="h-3 w-3" />
              Verified
            </span>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-800">
            {masjid.distanceKm.toFixed(1)} km
          </span>
          <button
            type="button"
            onClick={() => onToggleSave(masjid.id)}
            aria-label={isSaved ? "Remove from saved" : "Save masjid"}
            className={`rounded-lg p-1.5 transition-colors ${
              isSaved
                ? "bg-emerald-50 text-emerald-700"
                : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
            }`}
          >
            <Bookmark
              className="h-4 w-4"
              fill={isSaved ? "currentColor" : "none"}
            />
          </button>
        </div>
      </div>

      {/* Address & Rating */}
      <p className="mt-1 text-xs text-slate-500">{masjid.address}</p>

      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
          {masjid.rating.toFixed(1)}
          <span className="font-normal text-slate-500">
            ({masjid.reviewCount} community reviews)
          </span>
        </span>
        <span className="text-slate-300">•</span>
        <span className="inline-flex items-center gap-1 font-medium text-emerald-700">
          <Compass className="h-3.5 w-3.5" />
          {masjid.highlightLabel}
        </span>
      </div>

      {/* Amenity Chips */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {masjid.tags.map((tag) => {
          const isHighlightTag = tag === "Jumu'ah Hub";
          return (
            <span
              key={tag}
              className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
                isHighlightTag
                  ? "border-amber-200 bg-amber-50 text-amber-800"
                  : "border-slate-200 bg-slate-50 text-slate-600"
              }`}
            >
              {tag}
            </span>
          );
        })}
      </div>

      {/* Footer Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div className="flex items-center gap-2 text-xs">
          <span className="h-2 w-2 rounded-full bg-emerald-600" />
          <span className="text-slate-500">Asr Iqamah:</span>
          <span className="font-bold text-slate-900">{masjid.iqamah.asr}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(masjid)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50"
          >
            <Info className="h-3.5 w-3.5" />
            View Details
          </button>
          <button
            type="button"
            onClick={() => onShowOnMap(masjid)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-900"
          >
            <Navigation className="h-3.5 w-3.5" />
            Directions on Map
          </button>
        </div>
      </div>
    </article>
  );
}
