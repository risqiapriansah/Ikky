import { motion } from "framer-motion";
import canvaLogo from "@assets/1_20260606_083729_0000_1780706596459.png";
import figmaLogo from "@assets/2_20260606_083730_0001_1780706596522.png";
import sheetsLogo from "@assets/3_20260606_083730_0002_1780706596556.png";
import excelLogo from "@assets/4_20260606_083730_0003_1780706596589.png";
import wordLogo from "@assets/5_20260606_083730_0004_1780706596613.png";
import notionLogo from "@assets/6_20260606_083730_0005_1780706608030.png";
import trelloLogo from "@assets/7_20260606_083730_0006_1780706608198.png";
import mediumLogo from "@assets/8_20260606_083730_0007_1780706608326.png";
import capcutLogo from "@assets/9_20260606_083730_0008_1780706608363.png";

const softSkills = [
  "Commitment",
  "Detail-Oriented",
  "Time Management",
  "Teamwork",
  "Fast Learner",
  "Customer Service",
];

const tools = [
  { name: "Canva",        logo: canvaLogo,  bg: "bg-white" },
  { name: "Figma",        logo: figmaLogo,  bg: "bg-white" },
  { name: "Spreadsheets", logo: sheetsLogo, bg: "bg-white" },
  { name: "Ms. Excel",    logo: excelLogo,  bg: "bg-white" },
  { name: "Ms. Word",     logo: wordLogo,   bg: "bg-white" },
  { name: "Capcut",       logo: capcutLogo, bg: "bg-white" },
  { name: "Trello",       logo: trelloLogo, bg: "bg-white" },
  { name: "Notion",       logo: notionLogo, bg: "bg-white" },
  { name: "Medium",       logo: mediumLogo, bg: "bg-white" },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-900/50">
      <div className="container mx-auto px-6 md:px-12">

        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-100">
            What I Use In My Work
          </h2>
        </div>

        {/* Cards — alternating left / right fade-in */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* ── Skills card ── */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-colors"
          >
            <div className="bg-gradient-to-br from-emerald-500/20 to-teal-500/10 px-6 pt-6 pb-5 border-b border-slate-800">
              <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-3 text-emerald-400 bg-emerald-400/10 border-emerald-500/30">
                Skills
              </span>
              <p className="text-slate-400 text-sm">Core soft skills I bring to every role</p>
            </div>
            <ul className="p-6 space-y-3">
              {softSkills.map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300 text-sm font-medium">
                  <span className="w-2 h-2 rounded-full flex-shrink-0 bg-emerald-400" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* ── Tools card ── */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
            className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-colors"
          >
            <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/10 px-6 pt-6 pb-5 border-b border-slate-800">
              <span className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-3 text-indigo-400 bg-indigo-400/10 border-indigo-500/30">
                Tools
              </span>
              <p className="text-slate-400 text-sm">Apps &amp; platforms I work with daily</p>
            </div>

            {/* Logo grid */}
            <div className="p-6 grid grid-cols-3 gap-5">
              {tools.map((tool) => (
                <div key={tool.name} className="flex flex-col items-center gap-2">
                  {/* Circular frame */}
                  <div className={`w-14 h-14 rounded-full ${tool.bg} flex items-center justify-center overflow-hidden shadow-md ring-2 ring-slate-800`}>
                    <img
                      src={tool.logo}
                      alt={tool.name}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <span className="text-slate-400 text-xs font-medium text-center leading-tight">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
