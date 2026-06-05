import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    text: "Risqi has an exceptional ability to write copy that converts. His strategic approach to our campaigns significantly elevated our brand messaging.",
    author: "Sarah Jenkins",
    role: "VP of Brand Operations, Zenith Systems",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    id: 2,
    text: "The administrative workflows and document playbooks Risqi established resolved key bottlenecks we didn't even know we had. Highly recommended.",
    author: "Marcus Vance",
    role: "Chief of Staff, Apex Labs",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150",
  },
  {
    id: 3,
    text: "Risqi executed our digital launch campaigns with outstanding attention to detail. A rare talent who understands both the creative and analytical sides of marketing.",
    author: "Elena Rostova",
    role: "Director of Marketing, Metropolis Brand Corp",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150",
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
      {/* Decorative gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-center mb-12">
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
                <p className="text-2xl md:text-4xl font-medium text-slate-100 leading-relaxed mb-10">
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
