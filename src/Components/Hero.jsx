// src/components/Hero.jsx
import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const svgPathRef = useRef(null)
  const imgRef = useRef(null)
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const navigate = useNavigate()

  useEffect(() => {
    if (prefersReducedMotion) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }})
      tl.from('.hero-title', { y: 40, opacity: 0, duration: 0.8 })
        .from('.hero-sub', { y: 30, opacity: 0, duration: 0.6 }, '-=0.45')
        .from('.hero-cta', { scale: 0.98, opacity: 0, duration: 0.55 }, '-=0.35')

      if (imgRef.current) {
        tl.from(imgRef.current, { y: 30, scale: 0.96, opacity: 0, duration: 0.9 }, '-=0.6')
        gsap.to(imgRef.current, { y: 10, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      }

      tl.to(svgPathRef.current, {
        attr: { d: 'M0,140 C120,100 420,220 800,140 L800 300 L0 300 Z' },
        duration: 1.4,
      }, '-=0.8')
    }, heroRef)

    return () => ctx && ctx.revert()
  }, [prefersReducedMotion])

  return (
    <header ref={heroRef} id="hero" className="relative overflow-hidden py-20 px-6 md:px-12 lg:px-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="hero-title text-4xl md:text-6xl font-extrabold leading-tight">Herb Track</h1>
            <p className="hero-sub mt-4 text-lg md:text-xl text-gray-600">Identify. Learn. Grow. — smart herb recognition and personalized guides.</p>
            <div className="hero-cta mt-6">
              <button onClick={() => navigate('/register')} className="inline-block px-6 py-3 rounded-2xl bg-emerald-600 text-white font-semibold shadow-lg hover:bg-emerald-500 transition">
                Get started
              </button>
            </div>
            <div className="mt-8 hidden md:block text-sm text-gray-500">Accessible, mobile-friendly interactions. Animations respect "prefers-reduced-motion".</div>
          </div>

          <div className="w-full md:w-96 lg:w-[420px] flex-shrink-0">
            <div className="relative w-full h-64 md:h-72 lg:h-80">
              <img ref={imgRef} src="/HERB.jpg" alt="Herb illustration" className="w-full h-full object-cover rounded-xl shadow-md" loading="lazy" />
            </div>
          </div>
        </div>
      </div>

      <svg className="hero-svg pointer-events-none absolute right-[-10%] bottom-0 w-[120%] h-auto opacity-90" viewBox="0 0 800 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0" stopColor="#34d399" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
        </defs>
        <path ref={svgPathRef} id="svg-path" d="M0,150 C150,220 350,80 800,150 L800 300 L0 300 Z" fill="url(#g)" />
      </svg>
    </header>
  )
}
