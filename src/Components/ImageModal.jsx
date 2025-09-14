// // src/components/ImageModal.jsx
// import React, { useEffect, useRef } from 'react'
// import gsap from 'gsap'

// export default function ImageModal({ isOpen, onClose, imgSrc, imgAlt, caption, children }) {
//   const overlayRef = useRef(null)
//   const dialogRef = useRef(null)
//   const closeBtnRef = useRef(null)

//   const prefersReducedMotion =
//     typeof window !== 'undefined' &&
//     window.matchMedia &&
//     window.matchMedia('(prefers-reduced-motion: reduce)').matches

//   useEffect(() => {
//     if (!overlayRef.current || !dialogRef.current) return

//     if (isOpen) {
//       setTimeout(() => closeBtnRef.current && closeBtnRef.current.focus(), 0)
//       if (!prefersReducedMotion) {
//         gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.25 })
//         gsap.fromTo(dialogRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 })
//       }
//     } else {
//       if (!prefersReducedMotion) {
//         gsap.to(dialogRef.current, { opacity: 0, duration: 0.18 })
//         gsap.to(overlayRef.current, { opacity: 0, duration: 0.18 })
//       }
//     }
//   }, [isOpen, prefersReducedMotion])

//   if (!isOpen) return null

//   return (
//     <div
//       ref={overlayRef}
//       onClick={(e) => e.target === overlayRef.current && onClose()}
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
//     >
//       <div
//         ref={dialogRef}
//         className="bg-white rounded-xl max-w-6xl w-[95%] h-[90%] overflow-hidden shadow-2xl flex flex-col"
//       >
//         {/* Close button */}
//         <button
//           ref={closeBtnRef}
//           onClick={onClose}
//           className="absolute right-3 top-3 z-10 w-9 h-9 rounded-full bg-white/90 shadow hover:bg-white focus:ring-2 focus:ring-emerald-600"
//           aria-label="Close preview"
//         >
//           ✕
//         </button>

//         {/* Either show image or children */}
//         <div className="flex-1 overflow-y-auto">
//           {children ? (
//             children
//           ) : (
//             <img src={imgSrc} alt={imgAlt || 'Preview'} className="w-full h-auto block object-cover" />
//           )}
//         </div>

//         {/* Caption */}
//         {caption && (
//           <div className="bg-emerald-50 border-t border-emerald-100 px-4 py-3 text-sm text-emerald-700">
//             {caption}
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// src/components/ImageModal.jsx
import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ImageModal({ isOpen, onClose, caption, children }) {
  const overlayRef = useRef(null)
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    // focus close button for accessibility
    setTimeout(() => closeBtnRef.current?.focus(), 0)
    // simple fade-in
    gsap.fromTo(overlayRef.current, { opacity: 0 }, { opacity: 1, duration: 0.18 })
    gsap.fromTo(dialogRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.28 })
    return () => {
      gsap.to(overlayRef.current, { opacity: 0, duration: 0.14 })
    }
  }, [isOpen])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && isOpen) onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div ref={overlayRef} onClick={(e) => e.target === overlayRef.current && onClose()} className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div ref={dialogRef} className="bg-white rounded-xl max-w-6xl w-[95%] h-[90%] overflow-hidden shadow-2xl flex flex-col">
        <button ref={closeBtnRef} onClick={onClose} aria-label="Close" className="absolute right-3 top-3 z-20 w-9 h-9 rounded-full bg-white/90 shadow">✕</button>
        <div className="flex-1 overflow-auto">
          {children}
        </div>
        {caption && <div className="bg-emerald-50 border-t border-emerald-100 px-4 py-3 text-sm text-emerald-700">{caption}</div>}
      </div>
    </div>
  )
}
