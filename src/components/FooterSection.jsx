import { Github, Linkedin, Mail } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-slate-950 text-gray-400 py-10 px-6 border-t border-slate-800"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side */}
        <div className="text-center md:text-left">
          <h3 className="text-lg font-semibold text-white">Vinayak Chaube</h3>
          <p className="text-sm mt-2">
            Building reliable and scalable web applications.
          </p>
        </div>

        {/* Center - Contact */}
        <div>
          <a
            href="mailto:er.vinayakchaube21@gmail.com"
            className="inline-flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition"
          >
            <Mail size={18} />
            Contact Me
          </a>
        </div>

        {/* Right Side - Socials */}
        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Vinayak2124?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition"
          >
            <Github size={20} />
          </a>

          <a
            href="hhttps://www.linkedin.com/in/vinayak-chaube-9b245a286"
            target="_blank"
            rel="noreferrer"
            className="hover:text-sky-400 transition"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="https://leetcode.com/u/vinayak_24_/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-yellow-400 transition"
          >
            <SiLeetcode size={20} />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="mt-8 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Vinayak Chaube. All rights reserved.
      </div>
    </footer>
  );
}
