// src/components/QRModal.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function QRModal({ isOpen, onClose, record }) {
  const overlay = useRef(null);
  const dialog = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.18 });
    gsap.fromTo(dialog.current, { y: 20, scale: 0.96, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.32, ease: "power3.out" });

    function esc(e) { if (e.key === "Escape") onClose(); }
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [isOpen, onClose]);

  if (!isOpen || !record) return null;

  return (
    <div ref={overlay} onClick={(e) => e.target === overlay.current && onClose()} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div ref={dialog} className="bg-white rounded-xl shadow-2xl w-[92%] md:w-[70%] lg:w-[60%] max-h-[90vh] overflow-auto relative">
        <button onClick={onClose} className="absolute right-3 top-3 bg-white/90 rounded-full w-9 h-9 flex items-center justify-center">✕</button>
        <div className="p-6 md:p-8">
          <div className="flex gap-6">
            <div className="w-40 flex-shrink-0">
              <div className="bg-gray-100 rounded-lg p-4 flex items-center justify-center">
                <img src={record.qrUrl} alt="QR" className="max-w-full max-h-40 object-contain" />
              </div>
            </div>

            <div className="flex-1">
              <h3 className="text-xl text-emerald-800 font-semibold">{record.batch}</h3>
              <div className="text-sm text-gray-600 mt-1">{record.stage}</div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-700">
                <div><strong>Collected:</strong> {record.collectedAt}</div>
                <div><strong>Packaged:</strong> {record.packagedAt}</div>
                <div><strong>Lat/Lng:</strong> {record.lat}, {record.lng}</div>
                <div><strong>Lab:</strong> {record.lab || "—"}</div>
              </div>

              <div className="mt-4 text-sm text-gray-500">{record.notes}</div>

              <div className="mt-6">
                <a href={record.qrUrl} target="_blank" rel="noreferrer" className="px-3 py-2 bg-emerald-700 text-white rounded">Open QR image</a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-emerald-50 border-t px-6 py-3 text-sm text-emerald-700">Open Herb Database — click a herb to view full profile</div>
      </div>
    </div>
  );
}
