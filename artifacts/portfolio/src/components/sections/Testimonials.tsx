import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import aisyaImg from "@assets/Screenshot_2026-06-07-10-35-06-162_com.linkedin.android-edit_1780799873025.jpg";
import tasyaImg from "@assets/Screenshot_2026-06-07-10-35-42-309_com.linkedin.android-edit_1780799873087.jpg";
import jessicaImg from "@assets/Screenshot_2026-06-07-10-36-07-505_com.linkedin.android-edit_1780799873128.jpg";
import tgrImg from "@assets/Screenshot_2026-06-07-10-36-28-522_com.linkedin.android-edit_1780799873161.jpg";

const testimonials = [
  {
    id: 1,
    text: "Risqi is proactive, he's often proposing fresh ideas and innovative improvements that substantially enrich our deliverables. He's also demonstrated openness to feedback, utilizing it as an opportunity to continuously grow and refine his work. In addition, his commitment to timelines and profesionalism ensures all tasks are completed to a high standard of quality.",
    author: "Aisyaaliy Prianto",
    role: "Ex-Manager Divija Creative And Design Division",
    image: aisyaImg,
  },
  {
    id: 2,
    text: "Beyond his technical skills, Risqi consistently delivered high-quality work, managed progress effectively in weekly meetings, and maintained a strong alignment with our brand identity. His ability to translate ideas into compelling visuals makes him a valuable asset to any creative or marketing team. I highly recommend him for roles in content design, branding, and social media marketing!",
    author: "Tasya Augustiya",
    role: "CEO of Pojok MejaKursi",
    image: tasyaImg,
  },
  {
    id: 3,
    text: "Throughout his internship, Risqi consistently demonstrated strong creativity, a high sense of responsibility, and impressive design skills for an intern. He effectively translated concepts into engaging visuals that aligned well with the company's brand identity. His designs were not only aesthetically pleasing but also impactful in delivering messages across various digital promotional needs.",
    author: "Jessica Veronica Silalahi",
    role: "Ex-Project Manager at IHM Indonesia",
    image: jessicaImg,
  },
  {
    id: 4,
    text: "Risqi adalah pribadi yang tepat waktu, kreatif dan mampu mengemban tanggungjawab menulis. Selama kurang lebih 1 tahun bergabung menjadi penulis www.tgrcampaign.com, Risqi telah menyelesaikan 7 artikel riset tentang permainan tradisional.",
    author: "Traditional Games Return",
    role: "Social Culture Community",
    image: tgrImg,
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 bg-slate-900/30 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col items-center mb-12 gap-3">
            <p className="text-slate-400 text-sm font-semibold uppercase tracking-widest">
              Mentor Recommendation
            </p>
            <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center border border-slate-800">
              <Quote className="text-emerald-500" size={28} />
            </div>
          </div>

          <div className="relative min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="w-full text-center"
              >
                <p className="text-xl md:text-2xl font-medium text-slate-100 leading-relaxed mb-10">
                  "{testimonials[currentIndex].text}"
                </p>
                <div className="flex flex-col items-center gap-4">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].author}
                    className="w-16 h-16 rounded-full object-cover border-2 border-slate-800"
                  />
                  <div>
                    <div className="font-bold text-slate-100 text-lg">
                      {testimonials[currentIndex].author}
                    </div>
                    <div className="text-emerald-400 font-medium text-sm">
                      {testimonials[currentIndex].role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between pointer-events-none px-4 md:px-0">
              <button
                onClick={prev}
                className="pointer-events-auto w-12 h-12 rounded-full bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center hover:text-emerald-400 hover:border-emerald-500/50 transition-all -ml-6 md:-ml-12"
                data-testid="button-testimonial-prev"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                onClick={next}
                className="pointer-events-auto w-12 h-12 rounded-full bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center hover:text-emerald-400 hover:border-emerald-500/50 transition-all -mr-6 md:-mr-12"
                data-testid="button-testimonial-next"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === currentIndex ? "w-8 bg-emerald-500" : "w-2 bg-slate-800 hover:bg-slate-700"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
