import { motion } from "framer-motion";

export function About() {
  const stats = [
    { value: "1+", label: "Years Experience" },
    { value: "100+", label: "Design Completed" },
    { value: "5+", label: "Internship & Volunteer" },
  ];

  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-8 text-slate-100">
              Driven by <span className="text-emerald-400">Strategy</span>,
              <br /> Focused on <span className="text-emerald-400">Growth</span>.
            </h2>
            
            <div className="space-y-6 text-slate-400 text-lg leading-relaxed">
              <p>
                I'm Risqi Apriansah, a Management graduate from Halu Oleo University (GPA 3.91) 
                with interests in Customer Service, Marketing, and Administrative roles.
              </p>
              <p>
                Through internships, volunteer experiences, and continuous learning, I have 
                developed strong teamwork, communication, and organizational skills. I am 
                familiar with Canva, Figma, and Microsoft Office, and I am always enthusiastic 
                about learning new things and taking on new challenges.
              </p>
              <p className="text-slate-300 font-medium">
                My goal is to contribute value while continuously growing both professionally 
                and personally.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className={`bg-slate-900 border border-slate-800 p-8 rounded-2xl flex flex-col justify-center ${i === 2 ? 'col-span-2' : ''} hover:border-emerald-500/30 transition-colors group`}
              >
                <div className="text-4xl md:text-5xl font-black text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
                  {stat.value}
                </div>
                <div className="text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
