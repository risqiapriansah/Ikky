import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import profilePhoto from "@assets/IMG_20260605_220821_1780702042204.png";

export function IDCard() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Swing (rotateZ around top anchor)
  const rawSwing = useMotionValue(0);
  const swing = useSpring(rawSwing, { stiffness: 90, damping: 10, mass: 0.8 });

  // Pull-down (y stretch of lanyard)
  const rawPull = useMotionValue(0);
  const pull = useSpring(rawPull, { stiffness: 160, damping: 14, mass: 0.7 });

  // Lanyard SVG height from pull
  const LANYARD_BASE = 140;
  const lanyardH = useTransform(pull, (p) => LANYARD_BASE + p);

  // Left strap path (goes from center to top-left off-screen)
  const leftStrap = useTransform(lanyardH, (h) =>
    `M 55 ${h} C 50 ${h * 0.6}, 20 ${h * 0.3}, 10 0`
  );
  // Right strap path
  const rightStrap = useTransform(lanyardH, (h) =>
    `M 65 ${h} C 70 ${h * 0.6}, 100 ${h * 0.3}, 110 0`
  );

  // Strap highlight
  const leftHighlight = useTransform(lanyardH, (h) =>
    `M 57 ${h} C 52 ${h * 0.6}, 23 ${h * 0.3}, 13 0`
  );
  const rightHighlight = useTransform(lanyardH, (h) =>
    `M 63 ${h} C 68 ${h * 0.6}, 97 ${h * 0.3}, 107 0`
  );

  const handlePointerDown = (e: React.PointerEvent) => {
    const startY = e.clientY;
    const startX = e.clientX;
    const rect = containerRef.current?.getBoundingClientRect();
    const centerX = rect ? rect.left + rect.width / 2 : startX;

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);

    const onMove = (ev: PointerEvent) => {
      const dy = Math.max(0, ev.clientY - startY);
      const dx = ev.clientX - centerX;
      rawPull.set(dy * 0.6);
      rawSwing.set(dx * 0.08);
    };

    const onUp = () => {
      rawPull.set(0);
      rawSwing.set(0);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  return (
    <div ref={containerRef} className="flex flex-col items-center" style={{ transformOrigin: "top center" }}>

      {/* Whole assembly rotates from top */}
      <motion.div
        style={{ rotate: swing, transformOrigin: "top center" }}
        className="flex flex-col items-center"
      >
        {/* Top anchor bar (attached to ceiling/navbar) */}
        <div className="w-2 h-6 bg-gradient-to-b from-slate-300 to-slate-500 rounded-full shadow" />

        {/* Lanyard SVG straps */}
        <motion.svg
          width={120}
          style={{ height: lanyardH, overflow: "visible", display: "block" }}
          onPointerDown={handlePointerDown}
          className="cursor-grab active:cursor-grabbing"
        >
          {/* Strap shadows */}
          <motion.path d={leftStrap} stroke="#1e293b" strokeWidth="8" fill="none" strokeLinecap="round" />
          <motion.path d={rightStrap} stroke="#1e293b" strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* Main strap body */}
          <motion.path d={leftStrap} stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
          <motion.path d={rightStrap} stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
          {/* Highlight shine */}
          <motion.path d={leftHighlight} stroke="#475569" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={0.6} />
          <motion.path d={rightHighlight} stroke="#475569" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity={0.6} />
        </motion.svg>

        {/* Metal clip / snap hook */}
        <div
          className="flex flex-col items-center cursor-grab active:cursor-grabbing -mt-1"
          onPointerDown={handlePointerDown}
        >
          {/* O-ring */}
          <div className="w-5 h-5 rounded-full border-[3px] border-slate-400 bg-slate-700 shadow-inner" />
          {/* Snap hook body */}
          <div className="w-4 h-5 bg-gradient-to-b from-slate-400 to-slate-600 rounded-b-full rounded-t-sm shadow mt-[-2px]" />
          <div className="w-6 h-1.5 bg-gradient-to-r from-slate-500 via-slate-300 to-slate-500 rounded-full shadow mt-0.5" />
        </div>

        {/* ID Card — green calling-screen design */}
        <motion.div
          onPointerDown={handlePointerDown}
          className="cursor-grab active:cursor-grabbing relative overflow-hidden shadow-2xl"
          style={{
            width: 160,
            height: 280,
            borderRadius: 22,
            background: "linear-gradient(160deg, #10b981 0%, #059669 50%, #047857 100%)",
            boxShadow: "0 20px 60px rgba(16,185,129,0.35), 0 8px 20px rgba(0,0,0,0.5)",
          }}
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 pt-3 pb-1">
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
              <path d="M7 2C9.5 2 11.7 3.1 13.2 4.8L14 4C12.3 2.1 9.8 1 7 1C4.2 1 1.7 2.1 0 4L0.8 4.8C2.3 3.1 4.5 2 7 2Z" fill="white" fillOpacity="0.9"/>
              <path d="M7 4C8.7 4 10.2 4.7 11.3 5.8L12.1 5C10.8 3.8 9 3 7 3C5 3 3.2 3.8 1.9 5L2.7 5.8C3.8 4.7 5.3 4 7 4Z" fill="white" fillOpacity="0.9"/>
              <circle cx="7" cy="8.5" r="1.5" fill="white"/>
            </svg>
            <span className="text-[8px] text-white font-semibold">6:58 AM</span>
            <div className="flex items-center gap-0.5">
              <div className="text-[7px] text-white font-medium">80%</div>
              <div className="w-4 h-2 border border-white/70 rounded-[2px] flex items-center px-[1px]">
                <div className="w-[60%] h-full bg-white rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Calling text */}
          <p className="text-center text-white/90 text-xs font-medium mt-1">Calling...</p>

          {/* Pulse rings + photo */}
          <div className="flex justify-center mt-2 relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[110px] h-[110px] rounded-full bg-white/10" />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-[80px] h-[80px] rounded-full bg-white/15" />
            </div>
            {/* Photo */}
            <div className="relative z-10 w-[60px] h-[60px] rounded-full border-[3px] border-white overflow-hidden shadow-lg">
              <img
                src={profilePhoto}
                alt="Risqi Apriansah"
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
            </div>
          </div>

          {/* Name */}
          <div className="text-center mt-4 px-3">
            <p className="text-white font-black text-sm tracking-wide uppercase leading-tight">
              RISQI APRIANSAH
            </p>
            <p className="text-white/75 text-[10px] mt-0.5">Your Future Partner</p>
          </div>

          {/* Bottom controls */}
          <div className="absolute bottom-4 left-0 right-0 px-3">
            <div className="flex items-center justify-between">
              {/* Mute */}
              <div className="w-8 h-8 rounded-full bg-slate-700/80 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                  <path d="M12 2a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3 3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m7 9c0 3.53-2.61 6.44-6 6.93V20h-2v-2.07C7.61 17.44 5 14.53 5 11H7a5 5 0 0 0 5 5 5 5 0 0 0 5-5h2z"/>
                </svg>
              </div>
              {/* Call accept */}
              <div className="flex-1 mx-2 h-8 rounded-full bg-white flex items-center justify-center shadow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="#059669">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
              </div>
              {/* Speaker */}
              <div className="w-8 h-8 rounded-full bg-slate-700/80 flex items-center justify-center">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="white">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                </svg>
              </div>
            </div>
            {/* Home indicator */}
            <div className="flex justify-center mt-2">
              <div className="w-10 h-1 rounded-full bg-white/40" />
            </div>
          </div>

          {/* Subtle gloss overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 50%)",
              borderRadius: 22,
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
