// src/components/TraceForm.jsx
import React, { useEffect, useState } from "react";
import { v4 as uid } from "uuid";

export default function TraceForm({ onSubmit, onCancel, record = null }) {
  const [form, setForm] = useState({
    batch: record?.batch || "",
    collectedAt: record?.collectedAt || "",
    lat: record?.lat || "",
    lng: record?.lng || "",
    stage: record?.stage || "",
    packagedAt: record?.packagedAt || "",
    lab: record?.lab || "",
    notes: record?.notes || "",
    qrUrl: record?.qrUrl || ""
  });
  const [error, setError] = useState("");

  useEffect(() => { if (record) setForm({ ...record }); }, [record]);

  function change(e) { setForm(p => ({ ...p, [e.target.name]: e.target.value })); }

  function validate() {
    if (!form.batch.trim()) return "Batch number is required.";
    if (!form.collectedAt.trim()) return "Collection date is required.";
    return "";
  }

  function submit(e) {
    e.preventDefault();
    const v = validate();
    if (v) { setError(v); return; }
    setError("");
    const newRec = { id: record?.id || uid(), ...form };
    if (!newRec.qrUrl) newRec.qrUrl = `/qr/${encodeURIComponent(newRec.id)}.png`;
    onSubmit(newRec);
  }

  return (
    <form onSubmit={submit} className="bg-white border border-emerald-50 rounded-xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-emerald-800 mb-3">{record ? "Edit Record" : "Create New Traceability Record"}</h3>
      {error && <div className="bg-rose-50 text-rose-700 p-2 rounded mb-3">{error}</div>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input name="batch" value={form.batch} onChange={change} placeholder="Batch Number *" className="border rounded px-3 py-2" />
        <input name="collectedAt" value={form.collectedAt} onChange={change} placeholder="Collection Date (YYYY-MM-DD) *" className="border rounded px-3 py-2" />
        <input name="lat" value={form.lat} onChange={change} placeholder="Latitude" className="border rounded px-3 py-2" />
        <input name="lng" value={form.lng} onChange={change} placeholder="Longitude" className="border rounded px-3 py-2" />
        <input name="stage" value={form.stage} onChange={change} placeholder="Processing Stage" className="border rounded px-3 py-2 col-span-1 md:col-span-2" />
        <input name="packagedAt" value={form.packagedAt} onChange={change} placeholder="Packaging Date" className="border rounded px-3 py-2" />
        <input name="lab" value={form.lab} onChange={change} placeholder="Lab test summary" className="border rounded px-3 py-2" />
        <input name="qrUrl" value={form.qrUrl} onChange={change} placeholder="QR Code URL (optional)" className="border rounded px-3 py-2" />
      </div>

      <textarea name="notes" value={form.notes} onChange={change} placeholder="Lab test notes or additional info..." className="mt-3 w-full border rounded px-3 py-2" rows={4} />

      <div className="flex items-center gap-3 mt-4">
        <button type="submit" className="px-4 py-2 bg-emerald-700 text-white rounded">Save</button>
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
      </div>
    </form>
  );
}
