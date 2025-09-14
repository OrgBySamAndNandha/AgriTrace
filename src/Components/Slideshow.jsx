import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const slides = [
  {
    title: "Immutable Records",
    desc: "Every transaction is permanently recorded and cannot be altered.",
    img: "https://source.unsplash.com/800x400/?blockchain,network",
  },
  {
    title: "Sustainability Focus",
    desc: "Automated compliance checks ensure sustainable harvesting practices.",
    img: "https://source.unsplash.com/800x400/?herbs,nature",
  },
];

export default function Slideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(
      () => setIndex((prev) => (prev + 1) % slides.length),
      4000
    );
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="w-full flex justify-center py-12 bg-green-50">
      <motion.div
        key={index}
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -60 }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl flex flex-col md:flex-row items-center bg-white shadow-lg rounded-2xl overflow-hidden"
      >
        <img
          src={slides[index].img}
          alt={slides[index].title}
          className="w-full md:w-1/2 h-64 object-cover"
        />
        <div className="p-8 text-left">
          <h2 className="text-2xl font-bold text-green-900">{slides[index].title}</h2>
          <p className="mt-3 text-green-700">{slides[index].desc}</p>
          <button className="mt-4 px-6 py-2 bg-green-800 text-white rounded-lg hover:bg-green-700 transition">
            Explore Smart Contracts
          </button>
        </div>
      </motion.div>
    </section>
  );
}
