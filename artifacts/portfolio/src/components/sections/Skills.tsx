import { motion } from "framer-motion";

const softSkills = [
  "Commitment",
  "Detail-Oriented",
  "Time Management",
  "Teamwork",
  "Fast Learner",
  "Customer Service",
];

const tools = [
  "Canva",
  "Figma",
  "Spreadsheets",
  "Ms. Excel",
  "Ms. Word",
  "Ibis Paint",
  "Capcut",
  "Trello",
  "Notion",
  "Medium",
];

const cards = [
  {
    label: "Skills",
    description: "Core soft skills I bring to every role",
    items: softSkills,
    accent: "from-emerald-500/20 to-teal-500/10",
    dot: "bg-emerald-400",
    badge: "text-emerald-400 bg-emerald-400/10 border-emerald-500/30",
  },
  {
    label: "Tools",
    description: "Apps & platforms I work with daily",
    items: tools,
    accent: "from-indigo-500/20 to-purple-500/10",
    dot: "bg-indigo-400",
    badge: "text-indigo-400 bg-indigo-400/10 border-indigo-500/30",
  },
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
          {cards.map((card, index) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
              className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden hover:border-slate-700 transition-colors"
            >
              {/* Card header */}
              <div className={`bg-gradient-to-br ${card.accent} px-6 pt-6 pb-5 border-b border-slate-800`}>
                <span className={`inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border mb-3 ${card.badge}`}>
                  {card.label}
                </span>
                <p className="text-slate-400 text-sm">{card.description}</p>
              </div>

              {/* Item list */}
              <ul className="p-6 space-y-3">
                {card.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-slate-300 text-sm font-medium"
                  >
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${card.dot}`} />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
