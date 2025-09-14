import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    "Home",
    "Geo-Tracking",
    "Smart Contracts",
    "QR Generator",
    "Data Capture",
    "Dashboard",
    "Blockchain Management",
  ];

  return (
    <nav className="w-full shadow-md fixed top-0 left-0 bg-white z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-2">
          <span className="bg-green-800 text-white px-2 py-1 rounded-lg">🌿</span>
          <h1 className="text-xl font-bold text-green-900">HerbTrace</h1>
        </div>
        <div className="hidden md:flex space-x-8">
          {links.map((link, i) => (
            <a
              key={i}
              href="#"
              className="hover:text-green-600 transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden flex flex-col items-center bg-white space-y-4 py-4">
          {links.map((link, i) => (
            <a key={i} href="#" className="hover:text-green-600">
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
