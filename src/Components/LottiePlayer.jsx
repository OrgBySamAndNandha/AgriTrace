import React, { useEffect, useRef } from 'react'
import lottie from 'lottie-web'

export default function LottiePlayer({ src, loop = true, autoplay = true }) {
  const container = useRef(null)

  useEffect(() => {
    if (!container.current) return
    let started = false
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !started) {
          started = true
          lottie.loadAnimation({
            container: container.current,
            renderer: 'svg',
            loop,
            autoplay,
            path: src
          })
          observer.disconnect()
        }
      })
    }, { threshold: 0.25 })

    obs.observe(container.current)
    return () => obs.disconnect()
  }, [src, loop, autoplay])

  return (
    <div ref={container} className="w-full h-full rounded-xl bg-white shadow-md flex items-center justify-center overflow-hidden" aria-hidden="true" />
  )
}
