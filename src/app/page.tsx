"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Clock,
  Compass,
  MapPin,
  Search,
  SlidersHorizontal,
  User,
} from "lucide-react";
import { LocationModal } from "@/components/LocationModal";
import { MasjidCard } from "@/components/MasjidCard";
import { MasjidDetailModal } from "@/components/MasjidDetailModal";
import { MasjidMap } from "@/components/MasjidMap";
import { ReportModal } from "@/components/ReportModal";
import { Sidebar, type NavTab } from "@/components/Sidebar";
import {
  calculateDistanceKm,
  DAVAO_DEL_NORTE_AREAS,
  PROVINCE_PRAYER_TIMES,
  SEED_MASJIDS,
  type AmenityFilter,
  type Masjid,
} from "@/data/masjids";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

const FILTER_PILLS: { id: AmenityFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "wudu", label: "Has Wudu Area" },
  { id: "womens", label: "Women's Section" },
  { id: "aircon", label: "Aircon" },
  { id: "jumuah", label: "Jumu'ah Prayer" },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<NavTab>("discover");
  const [masjids, setMasjids] = useState<Masjid[]>(SEED_MASJIDS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<AmenityFilter>("all");
  const [selectedAreaId, setSelectedAreaId] = useState("tagum-city");
  const [customCoords, setCustomCoords] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [radiusKm, setRadiusKm] = useState(30);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(true);
  const [gpsStatus, setGpsStatus] = useState<string | null>(null);
  const [selectedMasjidId, setSelectedMasjidId] = useState<string | null>(
    SEED_MASJIDS[0].id
  );
  const [savedIds, setSavedIds] = useState<string[]>([
    "tagum-grand-islamic-center",
    "panabo-grand-masjid",
    "samal-islamic-center",
    "masjid-darussalam-tagum",
  ]);
  const [detailMasjid, setDetailMasjid] = useState<
    (Masjid & { distanceKm: number }) | null
  >(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Optional live fetch from Supabase when .env.local is configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    supabase
      .from("masjids")
      .select("*")
      .then(({ data, error }) => {
        if (!error && data && data.length > 0) {
          const mapped: Masjid[] = data.map((row) => ({
            id: row.id,
            name: row.name,
            address: row.address,
            area: row.barangay ?? row.city ?? "Davao del Norte",
            city: row.city ?? "Davao del Norte",
            latitude: row.latitude,
            longitude: row.longitude,
            verified: Boolean(row.verified),
            isCommunityHub: Boolean(row.is_community_hub),
            rating: Number(row.rating ?? 4.5),
            reviewCount: Number(row.review_count ?? 0),
            highlightLabel: row.highlight_label ?? "Verified Masjid",
            capacity: Number(row.capacity ?? 300),
            tags: Array.isArray(row.amenities) ? row.amenities : [],
            filterKeys: [],
            iqamah: {
              fajr: row.fajr_iqamah ?? "4:50 AM",
              dhuhr: row.dhuhr_iqamah ?? "12:05 PM",
              asr: row.asr_iqamah ?? "3:30 PM",
              maghrib: row.maghrib_iqamah ?? "5:57 PM",
              isha: row.isha_iqamah ?? "7:15 PM",
              jumuah: row.jumuah_time ?? "12:15 PM",
            },
          }));
          setMasjids(mapped);
        }
      });
  }, []);

  const selectedArea =
    DAVAO_DEL_NORTE_AREAS.find((a) => a.id === selectedAreaId) ??
    DAVAO_DEL_NORTE_AREAS[0];

  const userCoords = useMemo(
    () =>
      customCoords ?? {
        lat: selectedArea.latitude,
        lng: selectedArea.longitude,
      },
    [customCoords, selectedArea]
  );

  const masjidsWithDistance = useMemo(() => {
    return masjids
      .map((m) => ({
        ...m,
        distanceKm: calculateDistanceKm(
          userCoords.lat,
          userCoords.lng,
          m.latitude,
          m.longitude
        ),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }, [masjids, userCoords]);

  const filteredMasjids = useMemo(() => {
    return masjidsWithDistance.filter((m) => {
      if (activeTab === "saved" && !savedIds.includes(m.id)) {
        return false;
      }

      if (activeTab === "discover" && radiusKm < 30 && m.distanceKm > radiusKm) {
        return false;
      }

      if (activeFilter !== "all" && !m.filterKeys.includes(activeFilter)) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matches =
          m.name.toLowerCase().includes(q) ||
          m.address.toLowerCase().includes(q) ||
          m.area.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q);
        if (!matches) return false;
      }

      return true;
    });
  }, [
    masjidsWithDistance,
    activeTab,
    savedIds,
    radiusKm,
    activeFilter,
    searchQuery,
  ]);

  function handleToggleSave(id: string) {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function handleUseGps() {
    if (!navigator.geolocation) {
      setGpsStatus("GPS is unavailable in this browser. Using selected area.");
      return;
    }

    setGpsStatus("Locating your position...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCustomCoords({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setGpsStatus("Live GPS location applied!");
      },
      () => {
        setGpsStatus("Permission denied — using selected area instead.");
      },
      { timeout: 6000 }
    );
  }

  function handleChangeArea(id: string) {
    setSelectedAreaId(id);
    setCustomCoords(null);
    setGpsStatus(null);
  }

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 lg:h-screen lg:flex-row lg:overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        savedCount={savedIds.length}
        selectedAreaLabel={customCoords ? "GPS Location" : selectedArea.name}
      />

      {/* Middle List / Content Column */}
      <main className="flex w-full flex-col border-b border-slate-200 bg-white lg:w-[500px] lg:shrink-0 lg:border-r lg:border-b-0 xl:w-[530px]">
        {(activeTab === "discover" || activeTab === "saved") && (
          <>
            {/* Top Header */}
            <div className="border-b border-slate-100 px-5 pt-5 pb-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">
                    {activeTab === "saved" ? "Saved Masjids" : "Nearby Masjids"}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {activeTab === "saved"
                      ? "Your bookmarked masjids across Davao del Norte"
                      : "Closest to your selected location in Davao del Norte"}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  {customCoords ? "GPS Active" : selectedArea.name}
                </button>
              </div>

              {/* Active Prayer & Qibla Banner */}
              <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-emerald-950 px-4 py-3 text-white shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-emerald-300">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold tracking-wider text-emerald-300 uppercase">
                      NOW: ASR (3:18 PM)
                    </div>
                    <div className="text-xs font-semibold text-white">
                      12 minutes left until Iqamah (3:30 PM)
                    </div>
                  </div>
                </div>

                <div className="border-l border-emerald-800 pl-3 text-right">
                  <div className="text-[10px] font-medium text-emerald-300">
                    Qibla Alignment
                  </div>
                  <div className="mt-0.5 flex items-center justify-end gap-1 text-xs font-bold text-amber-300">
                    <Compass className="h-3.5 w-3.5" />
                    291° WNW
                  </div>
                </div>
              </div>

              {/* Search & Filter Row */}
              <div className="mt-3.5 flex gap-2">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search masjid, city, or municipality (e.g. Panabo, Carmen)"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pr-3 pl-9 text-xs font-medium text-slate-800 outline-none focus:border-emerald-700 focus:bg-white"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsLocationModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                </button>
              </div>

              {/* Filter Pills */}
              <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1">
                {FILTER_PILLS.map((pill) => {
                  const isActive = activeFilter === pill.id;
                  const count =
                    pill.id === "all" ? masjidsWithDistance.length : null;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setActiveFilter(pill.id)}
                      className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                        isActive
                          ? "bg-emerald-800 text-white"
                          : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      {pill.label}
                      {count !== null ? ` (${count})` : ""}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Masjid Cards List */}
            <div className="flex-1 space-y-3 overflow-y-auto bg-slate-50/60 p-4">
              {filteredMasjids.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
                  <p className="text-sm font-semibold text-slate-700">
                    No masjids match your current filters.
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try expanding your search radius or clearing the search box.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveFilter("all");
                      setSearchQuery("");
                      setRadiusKm(30);
                    }}
                    className="mt-4 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900"
                  >
                    Show All Davao del Norte Masjids
                  </button>
                </div>
              ) : (
                filteredMasjids.map((masjid) => (
                  <MasjidCard
                    key={masjid.id}
                    masjid={masjid}
                    isSelected={selectedMasjidId === masjid.id}
                    isSaved={savedIds.includes(masjid.id)}
                    onToggleSave={handleToggleSave}
                    onViewDetails={(m) => setDetailMasjid(m)}
                    onShowOnMap={(m) => setSelectedMasjidId(m.id)}
                  />
                ))
              )}
            </div>

            {/* Bottom Report Link */}
            <div className="border-t border-slate-200 bg-white px-4 py-2.5 text-center text-xs text-slate-500">
              New masjid or updated iqamah times?{" "}
              <button
                type="button"
                onClick={() => setIsReportModalOpen(true)}
                className="font-semibold text-emerald-700 underline underline-offset-2 hover:text-emerald-900"
              >
                Report or update here
              </button>
            </div>
          </>
        )}

        {activeTab === "schedule" && (
          <div className="flex-1 overflow-y-auto p-6">
            <h2 className="text-xl font-bold text-slate-900">
              Davao del Norte Salah Schedule
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Standard Adhan & community Iqamah times for Davao del Norte
            </p>
            <div className="mt-5 space-y-2.5">
              {PROVINCE_PRAYER_TIMES.map((prayer) => (
                <div
                  key={prayer.name}
                  className={`flex items-center justify-between rounded-2xl border p-4 ${
                    prayer.current
                      ? "border-emerald-700 bg-emerald-950 text-white"
                      : "border-slate-200 bg-white text-slate-800"
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold">{prayer.name}</span>
                      {prayer.current && (
                        <span className="rounded-full bg-emerald-800 px-2 py-0.5 text-[10px] font-bold text-emerald-200 uppercase">
                          Current
                        </span>
                      )}
                      {prayer.next && (
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 uppercase">
                          Next
                        </span>
                      )}
                    </div>
                    <p
                      className={`mt-0.5 text-xs ${
                        prayer.current ? "text-emerald-200" : "text-slate-500"
                      }`}
                    >
                      Adhan: {prayer.adhan}
                    </p>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-[11px] ${
                        prayer.current ? "text-emerald-300" : "text-slate-400"
                      }`}
                    >
                      Iqamah
                    </div>
                    <div className="text-base font-bold">{prayer.iqamah}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "qibla" && (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
            <div className="flex h-36 w-36 items-center justify-center rounded-full border-4 border-emerald-700 bg-emerald-50 shadow-inner">
              <div className="-rotate-[69deg] text-emerald-800">
                <Compass className="h-16 w-16" />
              </div>
            </div>
            <h2 className="mt-5 text-xl font-bold text-slate-900">
              Qibla Direction: 291° WNW
            </h2>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-slate-500">
              From Davao del Norte (~7.45° N, 125.81° E), face West-Northwest at
              291° toward the Kaaba in Makkah.
            </p>
          </div>
        )}

        {activeTab === "account" && (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800">
                <User className="h-6 w-6" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Community Member
                </h2>
                <p className="text-xs text-slate-500">
                  {isSupabaseConfigured
                    ? "Connected to Supabase"
                    : "Local demo mode (configure .env.local for Supabase Auth)"}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
              <p className="font-semibold text-slate-800">
                Saved Masjids: {savedIds.length}
              </p>
              <p className="mt-1">
                Sign in with Supabase Auth to sync your saved masjids and
                community iqamah updates across devices.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Right Interactive Map Column */}
      <section className="relative flex-1">
        <MasjidMap
          masjids={filteredMasjids}
          selectedMasjidId={selectedMasjidId}
          onSelectMasjid={(id) => setSelectedMasjidId(id)}
          userCoords={userCoords}
          radiusKm={radiusKm}
          onOpenLocationModal={() => setIsLocationModalOpen(true)}
        />

        <LocationModal
          isOpen={isLocationModalOpen}
          onClose={() => setIsLocationModalOpen(false)}
          selectedAreaId={selectedAreaId}
          onChangeArea={handleChangeArea}
          radiusKm={radiusKm}
          onChangeRadius={setRadiusKm}
          onUseGps={handleUseGps}
          gpsStatus={gpsStatus}
        />
      </section>

      {/* Modals */}
      <MasjidDetailModal
        masjid={detailMasjid}
        onClose={() => setDetailMasjid(null)}
      />
      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
      />
    </div>
  );
}
