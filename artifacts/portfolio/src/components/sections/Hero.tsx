import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { IDCard } from "@/components/IDCard";

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden"
    >
      {/* Background Abstract Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-emerald-500/10 blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-indigo-500/10 blur-[150px]" />
        <div className="absolute top-[40%] left-[20%] w-[30%] h-[30%] rounded-full bg-emerald-900/20 blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — text content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="mb-6 flex items-center gap-3">
              <span className="h-[2px] w-12 bg-emerald-500 block" />
              <span className="text-emerald-400 font-medium tracking-wider uppercase text-sm">
                Portfolio
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-slate-100 leading-[1.1] mb-6"
            >
              Risqi Apriansah.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
                Management Graduate
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-slate-400 max-w-xl mb-10 leading-relaxed"
            >
              Marketing, Customer Service, And Administration Enthusiast
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <button
                onClick={() => {
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-8 py-4 rounded-full bg-emerald-500 text-slate-950 font-bold text-lg hover:bg-emerald-400 transition-all flex items-center gap-2 group"
                data-testid="button-view-work"
              >
                View My Work
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="https://drive.google.com/file/d/1q9q4okfxWLTXd2eK5aVBy13eLbLhaH6d/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-full bg-transparent border border-slate-700 text-slate-100 font-bold text-lg hover:bg-slate-800 hover:border-slate-600 transition-all flex items-center gap-2"
                data-testid="button-download-resume"
              >
                Resume
                <Download size={20} />
              </a>
            </motion.div>
          </motion.div>

          {/* Right — interactive ID card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="hidden lg:flex justify-center items-start pt-8"
          >
            <IDCard />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
