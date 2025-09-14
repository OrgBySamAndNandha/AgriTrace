// src/pages/Traceability.jsx
import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import TraceCard from "../Components/TraceCard";
import TraceForm from "../Components/TraceForm";
import QRModal from "../Components/QRModal";
import sampleTraces from "../data/sampleTraces";

export default function Traceability() {
  const [mode, setMode] = useState("view"); // "view" | "create"
  const [records, setRecords] = useState(sampleTraces);
  const [selectedRecord, setSelectedRecord] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState("");

  const heroRef = useRef(null);

  // Animate hero on mount
  useEffect(() => {
    gsap.from(heroRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
    });
  }, []);

  // Filter by search query
  const filtered = records.filter((r) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      r.batch.toLowerCase().includes(q) ||
      r.stage.toLowerCase().includes(q) ||
      (r.notes || "").toLowerCase().includes(q)
    );
  });

  // CRUD Handlers
  function handleCreate(newRec) {
    setRecords((prev) => [newRec, ...prev]);
    setMode("view");
    setSelectedRecord(newRec);
    setModalOpen(true);
  }

  function handleDelete(id) {
    if (!window.confirm("Delete this record?")) return;
    setRecords((p) => p.filter((r) => r.id !== id));
  }

  function handleOpenModal(rec) {
    setSelectedRecord(rec);
    setModalOpen(true);
  }

  function handleUpdate(updated) {
    setRecords((p) => p.map((r) => (r.id === updated.id ? updated : r)));
    setMode("view");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-16 px-6 md:px-12">
      {/* Hero */}
      <div ref={heroRef} className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-emerald-800 drop-shadow-sm">
          Supply Chain <span className="text-emerald-600">Traceability</span>
        </h1>
        <p className="max-w-2xl mx-auto mt-4 text-emerald-700 text-lg">
          Record and track every stage of the herb supply chain with{" "}
          <span className="font-medium">blockchain-secured</span> immutable
          records.
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        {/* Toggle buttons */}
        <div className="flex items-center gap-3 justify-center">
          <button
            onClick={() => setMode("view")}
            className={`px-5 py-2 rounded-full font-medium transition ${
              mode === "view"
                ? "bg-emerald-700 text-white shadow-lg"
                : "bg-white border text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            View Records
          </button>
          <button
            onClick={() => setMode("create")}
            className={`px-5 py-2 rounded-full font-medium transition ${
              mode === "create"
                ? "bg-emerald-700 text-white shadow-lg"
                : "bg-white border text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            Create Record
          </button>
        </div>

        {/* Search + New button */}
        <div className="flex items-center gap-4 justify-center">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by batch number, stage, or notes..."
            className="border rounded-lg px-4 py-2 w-full md:w-96 shadow-sm focus:ring-2 focus:ring-emerald-300"
          />
          <button
            onClick={() => setMode("create")}
            className="px-4 py-2 bg-emerald-600 text-white rounded-md shadow hover:bg-emerald-700"
          >
            + New Record
          </button>
        </div>
      </div>

      {/* Create form */}
      {mode === "create" && (
        <div className="mb-12">
          <TraceForm
            onSubmit={handleCreate}
            onCancel={() => setMode("view")}
            record={selectedRecord}
          />
        </div>
      )}

      {/* Carousel of records */}
      {mode === "view" && (
        <>
          {filtered.length > 0 ? (
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={24}
              slidesPerView={1}
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 3500, disableOnInteraction: false }}
              breakpoints={{
                640: { slidesPerView: 1 },
                1024: { slidesPerView: 2 },
                1280: { slidesPerView: 3 },
              }}
              className="pb-16"
            >
              {filtered.map((r) => (
                <SwiperSlide key={r.id}>
                  <TraceCard
                    record={r}
                    onView={() => handleOpenModal(r)}
                    onEdit={() => {
                      setMode("create");
                      setSelectedRecord(r);
                    }}
                    onDelete={() => handleDelete(r.id)}
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="mt-12 text-center text-gray-500">
              No records found.
            </div>
          )}
        </>
      )}

      {/* QR / details modal */}
      <QRModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        record={selectedRecord}
        onSave={handleUpdate}
      />
    </div>
  );
}
