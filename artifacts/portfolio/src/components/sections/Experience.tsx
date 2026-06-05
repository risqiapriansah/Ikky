import { motion } from "framer-motion";

export function Experience() {
  const experiences = [
    {
      role: "Senior Marketing & Administrative Consultant",
      company: "Vanguard Marketing Hub",
      period: "Jan 2024 – Present",
      description: "Leading multi-channel marketing campaigns and optimizing internal operational workflows for remote teams.",
    },
    {
      role: "Administration Lead & Copywriter",
      company: "Stark Consulting Group",
      period: "Jun 2021 – Dec 2023",
      description: "Developed comprehensive administrative playbooks and crafted persuasive brand copy for tech clients.",
    },
    {
      role: "Junior Content Specialist",
      company: "Aurora Creative Agency",
      period: "Sep 2019 – May 2021",
      description: "Assisted in SEO content creation, social media management, and regular traffic reporting.",
    },
  ];

  return (
    <section id="experience" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-slate-100">
            Work Experience
          </h2>
          <p className="text-slate-400 text-lg">
            A track record of driving results through strategic planning and precise execution.
          </p>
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
                    <div className="text-slate-300 font-medium mb-4">{exp.company}</div>
                    <p className="text-slate-400">{exp.description}</p>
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
