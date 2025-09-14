// src/components/TraceCard.jsx
import React from "react";

export default function TraceCard({ record, onView, onEdit, onDelete }) {
  return (
    <article className="trace-card bg-white/70 backdrop-blur-md rounded-2xl p-6 border border-emerald-100 shadow-md hover:shadow-xl transition transform hover:-translate-y-2">
      <div className="flex justify-between items-start gap-4">
        <div>
          <h3 className="text-lg font-semibold text-emerald-800 leading-tight">
            {record.batch}
          </h3>
          <div className="text-sm text-gray-500 mt-1">{record.stage}</div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onEdit}
            title="Edit"
            className="text-emerald-600 hover:text-emerald-800"
          >
            ✎
          </button>
          <button
            onClick={onDelete}
            title="Delete"
            className="text-rose-600 hover:text-rose-800"
          >
            🗑
          </button>
        </div>
      </div>

      <div className="mt-4 text-sm text-gray-700 space-y-2">
        <div>📅 <span className="text-emerald-700 font-medium">{record.collectedAt}</span></div>
        <div>📍 {record.lat}, {record.lng}</div>
        {record.lab && <div>🔬 {record.lab}</div>}
        <div className="text-sm text-gray-500">{record.notes}</div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button
          onClick={onView}
          className="px-3 py-1 bg-emerald-600 text-white rounded-md shadow hover:bg-emerald-700 text-sm"
        >
          View QR
        </button>
        <div className="text-xs text-gray-400">Packaged: {record.packagedAt}</div>
      </div>
    </article>
  );
}
