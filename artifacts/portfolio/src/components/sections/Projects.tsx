import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import urologyImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0012_1780715561119.jpg";
import gaiaverImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0010_1780716615835.jpg";
import tgrImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0015_1780718160183.jpg";
import kknImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0020_1780720168865.jpg";
import pojokImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0004_1780720168893.jpg";
import sunflowerImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0016_1780721161451.jpg";
import antologiImg from "@assets/Portfolio_Risqi_Apriansah_compressed_(1)_pages-to-jpg-0022_1780721161493.jpg";

const projects = [
  {
    id: 1,
    title: "Urology Expert Social Media Campaign",
    category: "Sosial Media Design",
    description: "Designing engaging social media content to promote urological health awareness and medical services.",
    tags: ["Communication", "Canva", "Team Work", "Digital Marketing"],
    duration: "3 Months",
    role: "Graphic Designer Intern",
    impact: "",
    image: urologyImg,
  },
  {
    id: 3,
    title: "Gaiavera Product Marketing Campaign",
    category: "Sosial Media Design",
    description: "A visual branding and marketing campaign for Gaiavera Aloe Vera Gel.",
    tags: ["Communication", "Canva", "Team Work", "Digital Marketing"],
    duration: "3 Months",
    role: "Graphic Designer Intern",
    impact: "",
    image: gaiaverImg,
  },
  {
    id: 7,
    title: "Sunflower Nails Booking Platform",
    category: "College Project",
    description: "A user-friendly website prototype that helps customers browse nail art catalogs, schedule appointments, and manage bookings effortlessly.",
    tags: ["Case Study", "Design", "Team Work"],
    duration: "1 Month",
    role: "Group Leader & Editor",
    impact: "",
    image: sunflowerImg,
  },
  {
    id: 8,
    title: "Published Short Story Collection",
    category: "Other",
    description: "Three short stories selected and published in anthology books by three different independent publishers.",
    tags: ["Microsoft Word", "Time Management", "Commitment"],
    duration: "Lifetime",
    role: "Writer",
    impact: "",
    image: antologiImg,
  },
  {
    id: 5,
    title: "KKN Anaiwoi Creative Documentation",
    category: "College Project",
    description: "Managing publication, documentation, and creative design to strengthen the visibility and communication of KKN activities.",
    tags: ["Canva", "Figma", "Graphic Design", "Team Work", "Detail-Oriented"],
    duration: "1 Month",
    role: "Pubdekdok",
    impact: "",
    image: kknImg,
  },
  {
    id: 6,
    title: "Pojok Mejakursi Educational Content Design",
    category: "Sosial Media Design",
    description: "Creating engaging visual content to support final-year students in learning, career preparation, and academic development.",
    tags: ["Digital Marketing", "Canva", "Figma", "Team Work", "Communication"],
    duration: "3 Months",
    role: "Content Designer Intern",
    impact: "",
    image: pojokImg,
  },
  {
    id: 4,
    title: "Traditional Games & Parenting Initiative",
    category: "Articles",
    description: "Creating educational website article that encourages family engagement through traditional games and parenting insights.",
    tags: ["Communication", "Microsoft Word", "Team Work", "Time Management"],
    duration: "1 Year",
    role: "Volunteer Web Content Writer",
    impact: "",
    image: tgrImg,
  },
];

const filters = ["All", "Sosial Media Design", "Articles", "College Project", "Other"];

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
            <h2 className="text-3xl md:text-5xl font-bold text-slate-100">
              Project Gallery
            </h2>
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

                <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-slate-800">
                  <div>
                    <div className="text-slate-500 text-sm mb-1 uppercase tracking-wider font-bold">Role</div>
                    <div className="text-slate-100 font-medium">{selectedProject.role}</div>
                  </div>
                  <div>
                    <div className="text-slate-500 text-sm mb-1 uppercase tracking-wider font-bold">Duration</div>
                    <div className="text-slate-100 font-medium">{selectedProject.duration}</div>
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
