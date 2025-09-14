// src/components/HerbsDatabase.jsx
import React from 'react'

const herbs = [
  { name: 'Tulsi', latin: 'Ocimum sanctum', desc: 'Boosts immunity, respiratory health.', img: '/TULASI.jpg' },
  { name: 'Guduchi', latin: 'Tinospora cordifolia', desc: 'Powerful immunomodulator.', img: '/Guduchi.jpg' },
  { name: 'Triphala', latin: 'Emblica officinalis + Terminalia', desc: 'Balances digestion and detox.', img: '/Triphala.jpg' },
  { name: 'Ginger', latin: 'Zingiber officinale', desc: 'Relieves nausea, improves digestion.', img: '/Ginger.jpg' },
  { name: 'Acalypha indica', latin: '(Kuppaimeni)', desc: 'Boosts immunity, respiratory health.', img: '/Acalypha indica.jpg' },
  { name: 'Adhatoda vasica', latin: 'Adathodai', desc: 'Boosts immunity, respiratory health.', img: '/Adhatoda vasica.jpg' },
  { name: 'Aloe vera', latin: 'Katrazhai', desc: 'Boosts immunity, respiratory health.', img: '/Aloe vera.jpg' },

  // … add more herbs here or fetch from Firestore
]

export default function HerbsDatabase() {
  return (
    <div className="p-6">
      <h2 className="text-3xl font-serif text-emerald-800 mb-6 text-center">Ayurvedic Herbs Database</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {herbs.map((h) => (
          <article key={h.name} className="bg-white rounded-lg shadow-md border border-emerald-100 overflow-hidden">
            <img src={h.img} alt={h.name} className="w-full h-40 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg text-emerald-800">{h.name}</h3>
              <p className="text-sm italic text-gray-500">{h.latin}</p>
              <p className="text-sm text-gray-600 mt-2">{h.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
