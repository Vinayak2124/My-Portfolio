import { useEffect, useState } from "react";
import { Github, Linkedin } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

const roles = ["Full Stack Developer", "Software Engineer"];

export default function HeroSection() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const speed = isDeleting ? 50 : 100;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setText(currentRole.substring(0, charIndex + 1));
        setCharIndex(charIndex + 1);

        if (charIndex + 1 === currentRole.length) {
          setIsDeleting(true);
        }
      } else {
        setText(currentRole.substring(0, charIndex - 1));
        setCharIndex(charIndex - 1);

        if (charIndex - 1 === 0) {
          setIsDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, roleIndex]);

return (
  <section
    id="home"
    className="min-h-[calc(100vh-60px)] flex items-center justify-center px-6 "
  >
    <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-12">
      
      {/* LEFT → IMAGE */}
      <div className=" flex justify-end md:justify-start">
        <div className="relative px-25">
          
          {/* Glow */}
          <div className="absolute inset-0 rounded-full blur-2xl bg-yellow-500/10"></div>

          <div className="relative w-64 md:w-72 h-80 md:h-96 rounded-full border-3 border-yellow-500 shadow-xl overflow-hidden bg-slate-900">
            <div className="absolute inset-0 bg-black/30 z-10"></div>

            <img
              src="/heroImg.jpg"
              alt="Profile"
              className="w-full h-full object-cover contrast-125 brightness-85"
            />
          </div>
        </div>
      </div>

      {/* RIGHT → TEXT */}
      <div className="flex-1 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
          I am{" "}
          <span className="text-yellow-400">
            {text}
            <span className="animate-pulse">|</span>
          </span>
        </h1>

        <p className="mt-6 text-gray-400 leading-relaxed max-w-lg mx-auto md:mx-0">
          Software Developer with a strong interest in building reliable and efficient
          web applications. Focused on writing clean, maintainable code and
          continuously improving problem-solving and system design skills.
        </p>

        {/* Buttons + Social */}
        <div className="mt-8 flex flex-col sm:flex-row items-center md:items-start gap-5">
          
        

          {/* Social Icons */}
          <div className="flex items-center gap-5">
            <a
              href="https://leetcode.com/u/vinayak_24_/"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-yellow-400 transition"
            >
              <SiLeetcode size={24} />
            </a>

            <a
              href="https://github.com/Vinayak2124?tab=repositories"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-white transition"
            >
              <Github size={24} />
            </a>

            <a
              href="https://www.linkedin.com/in/vinayak-chaube-9b245a286"
              target="_blank"
              rel="noreferrer"
              className="text-gray-400 hover:text-sky-400 transition"
            >
              <Linkedin size={24} />
            </a>
              {/* Resume Button */}
          <a
            href="https://drive.google.com/file/d/19Rd8bMCiVoNOsPOSlMGQX629AmKn7ouo/view?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 bg-yellow-600 text-black font-semibold rounded-lg hover:bg-slate-700 transition"
          >
            View Resume
          </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);
}