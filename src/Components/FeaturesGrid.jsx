// src/components/FeaturesGrid.jsx
import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ImageModal from './ImageModal'
import HerbsDatabase from './HerbsDatabase'

gsap.registerPlugin(ScrollTrigger)

/**
 * BlockchainCard
 * - navigates to /blockchain-dashboard
 * - has subtle hover/tap micro-interaction via GSAP
 * - accessible (keyboard + aria)
 */
function BlockchainCard({ to = '/blockchain-dashboard' }) {
  const navigate = useNavigate()
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect prefers-reduced-motion
    const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const enter = () => gsap.to(el, { y: -8, scale: 1.02, boxShadow: '0 20px 40px rgba(6,95,70,0.08)', duration: 0.32, ease: 'power3.out' })
    const leave = () => gsap.to(el, { y: 0, scale: 1, boxShadow: '0 8px 22px rgba(6,95,70,0.03)', duration: 0.32, ease: 'power3.out' })
    const down = () => gsap.to(el, { y: -4, scale: 0.995, duration: 0.12, ease: 'power1.out' })
    const up = () => gsap.to(el, { y: -8, scale: 1.02, duration: 0.12, ease: 'power1.out' })

    el.addEventListener('mouseenter', enter)
    el.addEventListener('mouseleave', leave)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', leave)

    return () => {
      el.removeEventListener('mouseenter', enter)
      el.removeEventListener('mouseleave', leave)
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', leave)
    }
  }, [])

  return (
    <article
      ref={ref}
      role="button"
      tabIndex={0}
      aria-label="Open Blockchain Security dashboard"
      onClick={() => navigate(to)}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate(to)}
      className="feature-card bg-white rounded-xl p-6 shadow-md border border-emerald-100 cursor-pointer hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300"
    >
      <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
        {/* nice stacked blocks icon */}
        <svg className="w-8 h-8 text-emerald-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
          <rect x="3" y="3" width="6" height="6" rx="1" fill="currentColor" opacity="0.95" />
          <rect x="15" y="3" width="6" height="6" rx="1" fill="currentColor" opacity="0.85" />
          <rect x="3" y="15" width="6" height="6" rx="1" fill="currentColor" opacity="0.75" />
          <rect x="15" y="15" width="6" height="6" rx="1" fill="currentColor" opacity="0.65" />
        </svg>
      </div>
      <h3 className="text-xl font-semibold text-emerald-800 mb-2">Blockchain Security</h3>
      <p className="text-emerald-600 text-sm">
        Immutable records ensure complete transparency and trust in every transaction. View network health, verification stats and recent chain events.
      </p>
    </article>
  )
}

export default function FeaturesGrid() {
  const navigate = useNavigate()
  const gridRef = useRef(null)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // modal state: open when QR card clicked
  const [isModalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return

    const cards = gridRef.current ? Array.from(gridRef.current.querySelectorAll('.feature-card')) : []
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          end: 'bottom top',
          toggleActions: 'play none none reverse',
        },
      })
    }, gridRef)

    return () => {
      ctx && ctx.revert()
      ScrollTrigger.getAll().forEach(st => st.kill())
    }
  }, [prefersReducedMotion])

  return (
    <>
      <section className="py-24 bg-emerald-50">
        <div className="max-w-6xl mx-auto px-6 md:px-12">
          <h2 className="text-4xl md:text-5xl font-serif text-emerald-800 text-center mb-6">
            Complete Supply Chain Transparency
          </h2>
          <p className="text-center text-emerald-600 mb-12 max-w-3xl mx-auto">
            From seed to shelf, every step in the Ayurvedic herb journey is recorded, verified,
            and made accessible through our blockchain-powered platform.
          </p>

          <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Card 1 - Blockchain (navigates to blockchain dashboard) */}
            <BlockchainCard />

            {/* Card 2 - QR (opens modal showing HerbsDatabase) */}
            <article
              role="button"
              tabIndex={0}
              onClick={() => setModalOpen(true)}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setModalOpen(true)}
              className="feature-card bg-white rounded-xl p-6 shadow-md border border-emerald-100 cursor-pointer hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <img src="/images/feature-qr.png" alt="QR tracking" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-2">QR Code Tracking</h3>
              <p className="text-emerald-600 text-sm">Scan any product to view its complete journey from farm to consumer — open the Herb Database.</p>
            </article>

            {/* Card 3 - Global Traceability (navigates to /traceability) */}
            <article
              role="button"
              tabIndex={0}
              onClick={() => navigate('/traceability')}
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && navigate('/traceability')}
              className="feature-card bg-white rounded-xl p-6 shadow-md border border-emerald-100 cursor-pointer hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-300"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <img src="/images/feature-global.png" alt="Global traceability" className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-2">Global Traceability</h3>
              <p className="text-emerald-600 text-sm">Track herbs across international borders with geo-tagged collection data.</p>
            </article>

            {/* Card 4 - Lab Verification */}
            <article className="feature-card bg-white rounded-xl p-6 shadow-md border border-emerald-100">
              <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-emerald-700" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M7 20h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 mb-2">Lab Verification</h3>
              <p className="text-emerald-600 text-sm">Certified lab testing results integrated into the supply chain record.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Modal shows the HerbsDatabase component as its content */}
      <ImageModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} caption="Open Herb Database — browse herbs">
        <div className="p-6">
          <HerbsDatabase />
        </div>
      </ImageModal>
    </>
  )
}
