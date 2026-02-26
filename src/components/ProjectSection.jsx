import { projects } from "../utility/projectsAaray"; // adjust path if needed

export default function ProjectSection() {
  return (
    <section id="projects" className="w-full py-20 px-6 ">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-3xl md:text-4xl font-semibold text-center text-white mb-14">
          Projects
        </h2>

        <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <div
                key={project.name}
                className="group relative rounded-2xl glass p-6 border border-slate-800
                           hover:border-yellow-400/50 transition-all duration-300
                           hover:-translate-y-2 hover:shadow-2xl"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 
                                bg-yellow-400/5 blur-xl transition duration-300"></div>

                <div className="relative">
                  <h3 className="text-lg font-semibold text-white">
                    {project.name}
                  </h3>

                  <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-3 py-1 rounded-full
                                   bg-yellow-400/10 text-yellow-400
                                   border border-yellow-400/10"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* GitHub Button */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm text-gray-300
                               hover:text-white transition"
                  >
                    <Icon size={18} />
                    View Code
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}