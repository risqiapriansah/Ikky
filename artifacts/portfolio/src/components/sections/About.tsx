import { motion } from "framer-motion";
import profilePhoto from "@assets/IMG_20260605_220821_1780702042204.png";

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

            {/* Profile Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 mb-10 flex flex-col items-center text-center shadow-xl">
              {/* Avatar with gradient ring */}
              <div className="p-[3px] rounded-2xl bg-gradient-to-br from-teal-400 via-emerald-400 to-indigo-500 mb-5 shadow-lg shadow-emerald-500/20">
                <div className="w-28 h-28 rounded-2xl overflow-hidden">
                  <img src={profilePhoto} alt="Risqi Apriansah" className="w-full h-full object-cover object-top" />
                </div>
              </div>
              {/* Name */}
              <h3 className="text-2xl font-bold text-slate-100 mb-1">Risqi Apriansah</h3>
              {/* Subtitle */}
              <p className="text-emerald-400 text-sm font-mono tracking-wide mb-4">
                Marketing, Customer Service, And Administration Enthusiast
              </p>
              {/* Location badge */}
              <span className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 text-slate-300 text-sm font-medium px-4 py-2 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                Kendari, Indonesia
              </span>
            </div>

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
