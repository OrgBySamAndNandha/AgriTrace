import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function Features() {
  const featuresRef = useRef(null)
  const prefersReducedMotion = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (prefersReducedMotion) return
    const cards = featuresRef.current ? Array.from(featuresRef.current.querySelectorAll('.feature-card')) : []
    cards.forEach((card, i) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: 'top 85%',
          toggleActions: 'play none none reverse'
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        delay: i * 0.08,
        ease: 'power3.out'
      })
    })

    return () => ScrollTrigger.getAll().forEach(st => st.kill())
  }, [prefersReducedMotion])

  return (
    <section ref={featuresRef} id="features" className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <article className="feature-card bg-white rounded-xl p-6 shadow-md">
        <h3 className="text-xl font-semibold">Identify</h3>
        <p className="mt-2 text-gray-600">Use our trained model to instantly recognize herbs from a photo.</p>
      </article>

      <article className="feature-card bg-white rounded-xl p-6 shadow-md">
        <h3 className="text-xl font-semibold">Learn</h3>
        <p className="mt-2 text-gray-600">Curated guides for care, uses, and recipes tailored to each plant.</p>
      </article>

      <article className="feature-card bg-white rounded-xl p-6 shadow-md">
        <h3 className="text-xl font-semibold">Track</h3>
        <p className="mt-2 text-gray-600">Monitor growth, watering, and sunlight with smart reminders.</p>
      </article>
    </section>
  )
}
