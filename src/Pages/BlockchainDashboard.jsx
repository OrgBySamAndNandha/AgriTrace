// src/Pages/BlockchainDashboard.jsx
import React, { useEffect, useRef, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts'
import gsap from 'gsap'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

// sample small dataset (you can replace with real data / API)
const sampleActivity = [
  { date: 'Aug 16', value: 0 },
  { date: 'Aug 24', value: 1 },
  { date: 'Aug 30', value: 0 },
  { date: 'Sep 05', value: 2 },
  { date: 'Sep 08', value: 8 },
  { date: 'Sep 12', value: 0 }
]

const sampleProcessing = [
  { stage: 'Drying & Cleaning', value: 1 },
  { stage: 'Grinding & Sieving', value: 1 },
  { stage: 'Steam Distillation (Oil Extraction)', value: 1 },
  { stage: 'Leaf Drying & Powdering', value: 1 }
]

const recentCards = [
  {
    id: 'BRAH-20230920-005',
    title: 'BRAH-20230920-005',
    date: '2023-09-20',
    stage: 'Grinding & Sieving',
    location: '25.2744, 82.9751',
    note: 'Fine powder, ready for encapsulation.'
  },
  {
    id: 'TULSI-20231101-010',
    title: 'TULSI-20231101-010',
    date: '2023-11-01',
    stage: 'Steam Distillation (Oil)',
    location: '20.9261, 85.8245',
    note: 'Essential oil yield: 0.8%; microbial: within limits.'
  },
  {
    id: 'NEEM-20230801-003',
    title: 'NEEM-20230801-003',
    date: '2023-08-01',
    stage: 'Leaf Drying & Powdering',
    location: '18.5204, 73.8567',
    note: 'Aflatoxins: Absent. Good humidity control.'
  }
]

export default function BlockchainDashboard() {
  const heroRef = useRef(null)
  const statsRef = useRef(null)
  const chartRef = useRef(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // entry animations
    const q = gsap.utils.selector(statsRef)
    gsap.from(heroRef.current, { y: 30, opacity: 0, duration: 1, ease: 'power3.out' })
    gsap.from(q('.stat-card'), { y: 20, opacity: 0, duration: 0.8, stagger: 0.12, delay: 0.2 })
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white py-16 px-6 md:px-12">
      <div ref={heroRef} className="mb-8">
        <h1 className="text-6xl font-serif text-emerald-700 font-bold leading-tight">Blockchain Security Dashboard</h1>
        <p className="text-emerald-600 mt-2">Monitor blockchain-secured traceability operations, verification, and system health.</p>
      </div>

      {/* stats row */}
      <div ref={statsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="stat-card bg-white p-6 rounded-xl border border-emerald-100 shadow-sm">
          <div className="text-sm text-emerald-500">Total Records</div>
          <div className="text-2xl font-semibold text-emerald-700 mt-2">3</div>
        </div>
        <div className="stat-card bg-white p-6 rounded-xl border border-emerald-100 shadow-sm">
          <div className="text-sm text-emerald-500">Herbs Tracked</div>
          <div className="text-2xl font-semibold text-emerald-700 mt-2">15</div>
        </div>
        <div className="stat-card bg-white p-6 rounded-xl border border-emerald-100 shadow-sm">
          <div className="text-sm text-emerald-500">Stakeholders</div>
          <div className="text-2xl font-semibold text-emerald-700 mt-2">5</div>
        </div>
        <div className="stat-card bg-white p-6 rounded-xl border border-emerald-100 shadow-sm">
          <div className="text-sm text-emerald-500">Verification Rate</div>
          <div className="text-2xl font-semibold text-emerald-700 mt-2">100%</div>
        </div>
      </div>

      {/* tabs */}
      <div className="bg-white rounded-xl p-4 mb-8 border border-emerald-100 shadow-sm">
        <div className="flex gap-4 mb-6">
          {['overview', 'processing', 'verification', 'activity'].map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeTab === t ? 'bg-emerald-700 text-white shadow' : 'bg-emerald-50 text-emerald-700'
              }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* tab panels */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="p-6 border border-emerald-50 rounded-lg">
              <h3 className="text-lg font-semibold text-emerald-700 mb-3">Recent Traceability Records</h3>

              {/* Swiper carousel of small cards */}
              <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={20}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                breakpoints={{ 768: { slidesPerView: 1 } }}
                className="py-4"
              >
                {recentCards.map((c) => (
                  <SwiperSlide key={c.id}>
                    <div className="bg-white p-6 rounded-lg border border-emerald-100 shadow-sm">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="text-xs text-emerald-500">Batch</div>
                          <div className="font-semibold text-emerald-800">{c.title}</div>
                        </div>
                        <div className="text-sm text-emerald-400">{c.date}</div>
                      </div>
                      <div className="mt-3 text-sm text-emerald-600">{c.stage}</div>
                      <div className="mt-3 text-sm text-emerald-700 font-medium">Location: <span className="font-normal text-emerald-600">{c.location}</span></div>
                      <div className="mt-3 text-sm text-emerald-600">{c.note}</div>
                      <div className="mt-4 flex gap-3">
                        <button className="px-4 py-2 rounded-full bg-emerald-700 text-white">View QR</button>
                        <button className="px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 border">Edit</button>
                        <button className="px-4 py-2 rounded-full bg-rose-50 text-rose-600 border">Delete</button>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="text-xs text-emerald-500 mt-4">Last synced: Sep 14, 2025 — data is mocked for demo. Hook up your backend / blockchain indexer or Firebase to make dashboards live.</div>
            </div>

            <div className="p-6 border border-emerald-50 rounded-lg">
              <h3 className="text-lg font-semibold text-emerald-700 mb-3">System Health</h3>
              <ul className="space-y-3 text-sm text-emerald-600">
                <li>● Blockchain Status — <span className="text-emerald-700 font-medium">Operational</span></li>
                <li>● GPS Tracking — <span className="text-emerald-700 font-medium">Active</span></li>
                <li>● Data Sync — <span className="text-emerald-700 font-medium">Real-time</span></li>
                <li>● Compliance — <span className="text-emerald-700 font-medium">Monitored</span></li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'processing' && (
          <div className="p-6">
            <h3 className="text-lg font-semibold text-emerald-700 mb-4">Processing Stages Distribution</h3>
            <div style={{ height: 220 }} className="rounded-lg">
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={sampleProcessing} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                  <XAxis dataKey="stage" tick={{ fontSize: 11 }} axisLine={false} />
                  <YAxis hide />
                  <Tooltip />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {sampleProcessing.map((entry, idx) => (
                      <Cell key={`cell-${idx}`} fill="#154d2e" />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === 'verification' && (
          <div className="p-6">
            <h3 className="text-lg font-semibold text-emerald-700 mb-4">Verification Status</h3>
            <div className="p-6 border rounded-lg bg-emerald-50 text-emerald-700">Fully verified: 100% — no pending verifications.</div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="p-6">
            <h3 className="text-lg font-semibold text-emerald-700 mb-4">Activity Trend (Last 30 days)</h3>
            <div style={{ height: 220 }} className="rounded-lg">
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={sampleActivity} margin={{ top: 5, right: 20, left: 0, bottom: 20 }}>
                  <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="value" stroke="#154d2e" strokeWidth={2} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
