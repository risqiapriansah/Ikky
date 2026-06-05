import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Metropolis Marketing Campaign",
    category: "Marketing",
    description: "A complete multi-channel campaign layout for a sustainable modern transit service.",
    tags: ["Campaign Strategy", "SEO Marketing", "Copywriting", "Analytical Reports"],
    duration: "3 Months",
    role: "Marketing Strategist",
    impact: "2.4M reach, +180% signup conversion",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Apex Administrative Playbook",
    category: "Administration",
    description: "A structured organizational framework designed to unify remote operations teams.",
    tags: ["Workflow Systems", "Process Tokens", "Technical Writing", "Office Automation"],
    duration: "4 Months",
    role: "Administrative Consultant",
    impact: "Slashed onboarding cycle times by 45%",
    image: "https://images.unsplash.com/photo-1507925922837-326f12d9354e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "Veloce Creative Portfolio",
    category: "Branding",
    description: "A sleek visual brand portfolio and persuasive writing exhibit designed for electric vehicle platforms.",
    tags: ["Brand Copywriting", "Concept Design", "UX Writing", "Creative Direction"],
    duration: "2 Months",
    role: "Creative Copywriter & Designer",
    impact: "Secured over $5M in pre-orders",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 4,
    title: "Helios Operational Database",
    category: "Design",
    description: "Integrated file index, scheduling matrix, and interactive presentation deck.",
    tags: ["Logistics", "Document Design", "Interactive Slides", "Workflow Mapping"],
    duration: "3 Months",
    role: "Project Coordinator",
    impact: "Operational booking errors dropped to zero",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
  },
];

const filters = ["All", "Marketing", "Administration", "Branding", "Design"];

export function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-100">
              Selected Work
            </h2>
            <p className="text-slate-400 text-lg">
              Showcasing strategic solutions across marketing, administration, and design.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === filter 
                    ? "bg-emerald-500 text-slate-950" 
                    : "bg-slate-900 text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                }`}
                data-testid={`button-filter-${filter.toLowerCase()}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 cursor-pointer"
                onClick={() => setSelectedProject(project)}
                data-testid={`card-project-${project.id}`}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <div className="absolute inset-0 bg-slate-950/60 z-10 group-hover:bg-transparent transition-colors duration-500" />
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>
                <div className="absolute inset-0 z-20 p-8 flex flex-col justify-end bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent">
                  <div className="text-emerald-400 font-bold text-sm tracking-wider uppercase mb-2">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100 mb-2 flex items-center justify-between">
                    {project.title}
                    <ArrowUpRight className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-emerald-400" />
                  </h3>
                  <p className="text-slate-300 line-clamp-2">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-slate-950/90 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-64 sm:h-80 w-full overflow-hidden">
                <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/40" />
                <button 
                  className="absolute top-6 right-6 p-2 rounded-full bg-slate-950/50 text-white hover:bg-emerald-500 hover:text-slate-950 transition-colors backdrop-blur-md"
                  onClick={() => setSelectedProject(null)}
                  data-testid="button-close-modal"
                >
                  <X size={24} />
                </button>
              </div>
              
              <div className="p-8 sm:p-12">
                <div className="flex flex-wrap gap-3 mb-6">
                  {selectedProject.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-sm font-medium">
                      {tag}
                    </span>
                  ))}
                </div>

                <h2 className="text-3xl sm:text-4xl font-black text-slate-100 mb-6">
                  {selectedProject.title}
                </h2>

                <p className="text-slate-300 text-lg leading-relaxed mb-10">
                  {selectedProject.description}
                </p>

                <div className="grid sm:grid-cols-3 gap-8 pt-8 border-t border-slate-800">
                  <div>
                    <div className="text-slate-500 text-sm mb-1 uppercase tracking-wider font-bold">Role</div>
                    <div className="text-slate-100 font-medium">{selectedProject.role}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm mb-1 uppercase tracking-wider font-bold">Duration</div>
                    <div className="text-slate-100 font-medium">{selectedProject.duration}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm mb-1 uppercase tracking-wider font-bold">Impact</div>
                    <div className="text-emerald-400 font-bold">{selectedProject.impact}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
