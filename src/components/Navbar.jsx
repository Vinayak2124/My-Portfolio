import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky h-15 top-0 z-50 bg-slate-950/10 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="text-xl text-yellow-400 font-bold tracking-wide">
            VINAYAK CHAUBE
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
            <a href="#home" className="hover:text-sky-400 transition">Home</a>
            <a href="#skills" className="hover:text-sky-400 transition">Skills</a>
            <a href="#projects" className="hover:text-sky-400 transition">Projects</a>
            <a href="#footer" className="hover:text-sky-400 transition">Contact Me</a>
          </div>

          {/* Mobile Button */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-gray-300 hover:text-white transition"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 flex flex-col space-y-3 text-gray-300 text-sm font-medium">
            <a href="#home" className="hover:text-sky-400 transition">Home</a>
            <a href="#skills" className="hover:text-sky-400 transition">Skills</a>
            <a href="#projects" className="hover:text-sky-400 transition">Projects</a>
            <a href="#footer" className="hover:text-sky-400 transition">Contact Me</a>
          </div>
        )}
      </div>
    </nav>
  );
}