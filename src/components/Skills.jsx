import {
  FaJava,
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiC,
  SiTypescript,
  SiSpringboot,
  SiExpress,
  SiNextdotjs,
  SiMongodb,
  SiMysql,
} from "react-icons/si";

const skills = [
  { name: "C", icon: <SiC /> },
  { name: "Java", icon: <FaJava /> },
  { name: "Python", icon: <FaPython /> },
  { name: "HTML", icon: <FaHtml5 /> },
  { name: "CSS", icon: <FaCss3Alt /> },
  { name: "JavaScript", icon: <FaJs /> },
  { name: "TypeScript", icon: <SiTypescript /> },
  { name: "Spring Boot", icon: <SiSpringboot /> },
  { name: "Node.js", icon: <FaNodeJs /> },
  { name: "Express", icon: <SiExpress /> },
  { name: "React", icon: <FaReact /> },
  { name: "Next.js", icon: <SiNextdotjs /> },
  { name: "SQL", icon: <SiMysql /> },
  { name: "MongoDB", icon: <SiMongodb /> },
  { name: "Machine Learning", icon: <FaPython /> },
  { name: "Deep Learning", icon: <FaPython /> },
];

export default function Skills() {
  return (
    <section id="skills" className=" glass w-full py-16 overflow-hidden border-t border-white/10">
      <h2 className="text-3xl font-semibold text-center mb-10">
        SKILLS
      </h2>

      <div className="relative w-[95%] mx-auto overflow-hidden">
        {/* Track */}
        <div
          className="flex gap-12"
          style={{
            width: "max-content",
            animation: "scroll 18s linear infinite",
          }}
        >
          {[...skills, ...skills].map((skill, index) => (
            <div
              key={index}
              className="flex flex-col items-center min-w-[90px] md:min-w-[120px] text-yellow-400"
            >
              <div className="text-4xl md:text-5xl mb-2">
                {skill.icon}
              </div>
              <p className="text-sm md:text-base whitespace-nowrap">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Keyframes (INLINE – Always Works) */}
      <style>
        {`
          @keyframes scroll {
            from { transform: translateX(0); }
            to { transform: translateX(-50%); }
          }
        `}
      </style>
    </section>
  );
}