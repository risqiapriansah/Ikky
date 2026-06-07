import { motion } from "framer-motion";

export function Experience() {
  const experiences = [
    {
      role: "Website Content Writer",
      company: "Traditional Games Return",
      period: "Des 2024 – Nov 2025",
      type: "Volunteer",
    },
    {
      role: "Graphic Designer Intern",
      company: "ScaleUpUKM",
      period: "Apr 2025 – July 2025",
      type: "Internship",
    },
    {
      role: "Graphic Designer Intern",
      company: "PT. Agro Mulia Internasional",
      period: "Apr 2025 – July 2025",
      type: "Internship",
    },
    {
      role: "Graphic Designer",
      company: "PT. Solusi Administrasi Hukum",
      period: "Des 2024 – Mar 2025",
      type: "Internship",
    },
    {
      role: "Social Media Specialist",
      company: "Komunitas Divija",
      period: "Jan 2025 – Mar 2025",
      type: "Volunteer",
    },
    {
      role: "Creative And Design",
      company: "Komunitas Divija",
      period: "Okt 2024 – Des 2024",
      type: "Volunteer",
    },
    {
      role: "Content Designer",
      company: "PT. Pojok Mejakursi Edukasi",
      period: "Jun 2024 – Sept 2024",
      type: "Internship",
    },
  ];

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-100">
            Internship & Volunteer Experience
          </h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-[20px] md:left-[50%] top-0 bottom-0 w-px bg-slate-800 -translate-x-1/2 hidden sm:block" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col sm:flex-row gap-8 sm:items-center ${
                  index % 2 === 0 ? "sm:flex-row-reverse" : ""
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-[20px] sm:left-[50%] top-8 sm:top-1/2 w-4 h-4 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)] -translate-x-1/2 sm:-translate-y-1/2 hidden sm:block" />

                <div className="sm:w-1/2 flex flex-col pl-12 sm:pl-0">
                  <div className={`bg-slate-900 border border-slate-800 p-8 rounded-3xl relative ${
                    index % 2 === 0 ? "sm:ml-12" : "sm:mr-12"
                  }`}>
                    {/* Arrow pointing to timeline */}
                    <div className={`hidden sm:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-slate-900 border-slate-800 rotate-45 ${
                      index % 2 === 0
                        ? "left-[-8px] border-b border-l"
                        : "right-[-8px] border-t border-r"
                    }`} />

                    <div className="text-emerald-400 font-bold mb-2">{exp.period}</div>
                    <h3 className="text-xl font-bold text-slate-100 mb-1">{exp.role}</h3>
                    <div className="text-slate-300 font-medium mb-3">{exp.company}</div>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      exp.type === "Internship"
                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                        : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    }`}>
                      {exp.type}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
