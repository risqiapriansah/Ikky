import { motion } from "framer-motion";

export function Skills() {
  const skills = [
    { name: "Digital & Social Marketing", category: "Marketing", level: "Expert" },
    { name: "Content Copywriting & Strategy", category: "Writing", level: "Expert" },
    { name: "Executive Administration", category: "Administration", level: "Expert" },
    { name: "Database & File Systems Mgt.", category: "Administration", level: "Expert" },
    { name: "Office Suite Automation & Tools", category: "Administration", level: "Expert" },
    { name: "Brand Design & Layouts", category: "Design", level: "Advanced" },
    { name: "Technical Reporting & Audits", category: "Writing", level: "Advanced" },
    { name: "Analytics & Traffic Reporting", category: "Marketing", level: "Advanced" },
  ];

  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-100">
            Professional Toolkit
          </h2>
          <p className="text-slate-400 text-lg">
            A comprehensive blend of strategic, creative, and organizational competencies.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-slate-950 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/50 hover:-translate-y-1 transition-all"
            >
              <div className="text-xs font-bold uppercase tracking-wider text-emerald-500 mb-3">
                {skill.category}
              </div>
              <h3 className="text-lg font-bold text-slate-100 mb-4 leading-tight">
                {skill.name}
              </h3>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-sm text-slate-400">{skill.level}</span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((dot) => (
                    <div 
                      key={dot}
                      className={`h-1.5 w-4 rounded-full ${
                        (skill.level === 'Expert' && dot <= 5) || 
                        (skill.level === 'Advanced' && dot <= 4)
                          ? 'bg-emerald-500' 
                          : 'bg-slate-800'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
