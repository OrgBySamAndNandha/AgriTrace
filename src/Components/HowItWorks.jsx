// src/components/HowItWorks.jsx
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Beaker, Truck } from "lucide-react";
gsap.registerPlugin(ScrollTrigger);

export default function HowItWorks() {
  const rootRef = useRef(null);
  const headingRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.from(headingRef.current, {
      scrollTrigger: { trigger: headingRef.current, start: "top 90%" },
      y: 24, opacity: 0, duration: 0.9, ease: "power3.out"
    });

    gsap.from(cardsRef.current, {
      scrollTrigger: { trigger: root, start: "top 86%" },
      y: 28, opacity: 0, duration: 0.85, stagger: 0.14, ease: "power3.out"
    });

    return () => ScrollTrigger.getAll().forEach(s => s.kill());
  }, []);

  const setCardRef = (el, i) => { if (el) cardsRef.current[i] = el; };

  return (
    <section
      ref={rootRef}
      className="how-it-works py-24"
      style={{ backgroundColor: "#f3fbf6" }} /* pale mint for contrast */
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
        <h2
          ref={headingRef}
          className="text-4xl md:text-5xl font-serif font-extrabold"
          style={{ color: "#064e3b", letterSpacing: "-0.02em", opacity: 1 }}
        >
          How It Works
        </h2>

        <p style={{ color: "#0b5b3a", maxWidth: 880, margin: "18px auto 40px", fontSize: 18 }}>
          Our tracking system follows each herb through every stage of the supply chain — from harvest to packaging — ensuring{" "}
          <strong style={{ color: "#064e3b" }}>quality</strong> and <strong style={{ color: "#064e3b" }}>authenticity</strong>.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
          <article
            ref={(el) => setCardRef(el, 0)}
            tabIndex={0}
            className="rounded-2xl p-8 shadow-lg border bg-white"
            style={{ borderColor: "rgba(6,95,70,0.06)" }}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ background: "#ecf8f3", color: "#0b5b3a" }}>
              <MapPin size={20} />
            </div>
            <h3 style={{ color: "#064e3b", fontSize: 20, marginBottom: 8 }}>Collection</h3>
            <p style={{ color: "#175a43" }}>
              Geo-tagged collection events record exact location, time and local conditions during harvest. Mobile-friendly forms keep capture fast and accurate.
            </p>
          </article>

          <article
            ref={(el) => setCardRef(el, 1)}
            tabIndex={0}
            className="rounded-2xl p-8 shadow-lg border bg-white"
            style={{ borderColor: "rgba(6,95,70,0.04)" }}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ background: "#fff7ed", color: "#8a4b20" }}>
              <Beaker size={20} />
            </div>
            <h3 style={{ color: "#064e3b", fontSize: 20, marginBottom: 8 }}>Processing</h3>
            <p style={{ color: "#175a43" }}>
              Every processing checkpoint logs lab verification and quality checks. Attach test results, operator notes and timestamps for a full audit trail.
            </p>
          </article>

          <article
            ref={(el) => setCardRef(el, 2)}
            tabIndex={0}
            className="rounded-2xl p-8 shadow-lg border bg-white"
            style={{ borderColor: "rgba(6,95,70,0.04)" }}
          >
            <div className="w-14 h-14 rounded-full flex items-center justify-center mb-4" style={{ background: "#f4f3ff", color: "#6b4bb3" }}>
              <Truck size={20} />
            </div>
            <h3 style={{ color: "#064e3b", fontSize: 20, marginBottom: 8 }}>Distribution</h3>
            <p style={{ color: "#175a43" }}>
              Final packaging generates QR codes linking to the full trace record. Consumers and auditors can instantly verify origin and checks using a QR scan.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
