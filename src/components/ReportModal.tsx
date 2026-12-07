"use client";

import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReportModal({ isOpen, onClose }: ReportModalProps) {
  const [masjidName, setMasjidName] = useState("");
  const [reportType, setReportType] = useState<
    "iqamah_update" | "new_masjid" | "facility_correction"
  >("iqamah_update");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!masjidName.trim() || !details.trim()) return;

    setSubmitting(true);
    if (isSupabaseConfigured && supabase) {
      await supabase.from("masjid_reports").insert({
        masjid_name: masjidName.trim(),
        report_type: reportType,
        details: details.trim(),
      });
    }
    setSubmitting(false);
    setSubmitted(true);
  }

  function handleResetAndClose() {
    setMasjidName("");
    setDetails("");
    setSubmitted(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-xs">
      <div className="relative w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close report modal"
          className="absolute top-4 right-4 rounded-full p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="mt-3 text-lg font-bold text-slate-900">
              JazakAllahu Khayran!
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your update has been received for community verification.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-5 rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900"
            >
              Back to Masjids
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h2 className="text-lg font-bold text-slate-900">
              Report or Update Masjid Info
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Help keep Davao del Norte iqamah times and masjid details accurate.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Update Type
                </label>
                <select
                  value={reportType}
                  onChange={(e) =>
                    setReportType(
                      e.target.value as
                        | "iqamah_update"
                        | "new_masjid"
                        | "facility_correction"
                    )
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-700"
                >
                  <option value="iqamah_update">Updated Iqamah Time</option>
                  <option value="new_masjid">Add a New Masjid</option>
                  <option value="facility_correction">
                    Facility / Address Correction
                  </option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Masjid Name
                </label>
                <input
                  type="text"
                  required
                  value={masjidName}
                  onChange={(e) => setMasjidName(e.target.value)}
                  placeholder="e.g., Masjid Darussalam"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Details
                </label>
                <textarea
                  required
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Share the new iqamah time, address, or facility notes..."
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-800 outline-none focus:border-emerald-700"
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Update"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
