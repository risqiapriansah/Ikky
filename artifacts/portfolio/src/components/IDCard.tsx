import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import profilePhoto from "@assets/IMG_20260605_220821_1780702042204.png";

const SVG_W = 80;
const CX = SVG_W / 2;
const BASE_H = 110;
const PULL_H = 210;

export function IDCard() {
  const [pulled, setPulled] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const lanyardH = useSpring(BASE_H, {
    stiffness: 180,
    damping: 14,
    mass: 0.9,
  });

  // Animated SVG path strands
  const leftPath = useTransform(lanyardH, (h) =>
    `M ${CX - 5} 0 C ${CX - 14} ${h * 0.35}, ${CX - 14} ${h * 0.65}, ${CX - 5} ${h}`
  );
  const rightPath = useTransform(lanyardH, (h) =>
    `M ${CX + 5} 0 C ${CX + 14} ${h * 0.35}, ${CX + 14} ${h * 0.65}, ${CX + 5} ${h}`
  );
  const midPath = useTransform(lanyardH, (h) =>
    `M ${CX} 0 C ${CX - 2} ${h * 0.5}, ${CX + 2} ${h * 0.5}, ${CX} ${h}`
  );
  const shadowPath = useTransform(lanyardH, (h) =>
    `M ${CX - 5} 0 C ${CX - 14} ${h * 0.35}, ${CX - 14} ${h * 0.65}, ${CX - 5} ${h}
     L ${CX + 5} ${h} C ${CX + 14} ${h * 0.65}, ${CX + 14} ${h * 0.35}, ${CX + 5} 0 Z`
  );

  const pull = () => {
    setPulled(true);
    lanyardH.set(PULL_H);
  };

  const release = () => {
    setPulled(false);
    lanyardH.set(BASE_H);
  };

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center select-none"
      style={{ userSelect: "none" }}
    >
      {/* Ceiling anchor — screw/hook */}
      <div className="flex flex-col items-center">
        <div className="w-3 h-3 rounded-full bg-gradient-to-b from-slate-400 to-slate-600 ring-2 ring-slate-500/50 shadow" />
        <div className="w-1.5 h-2 bg-slate-500" />
      </div>

      {/* Lanyard SVG — interactive stretch zone */}
      <motion.svg
        width={SVG_W}
        style={{ height: lanyardH, overflow: "visible", cursor: pulled ? "grabbing" : "grab" }}
        onPointerDown={(e) => { e.preventDefault(); pull(); }}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
      >
        {/* Lanyard ribbon fill */}
        <motion.path
          d={shadowPath}
          fill="url(#lanyardGrad)"
          opacity={0.25}
        />
        {/* Right strand */}
        <motion.path
          d={rightPath}
          stroke="#10b981"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Left strand */}
        <motion.path
          d={leftPath}
          stroke="#059669"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Center highlight */}
        <motion.path
          d={midPath}
          stroke="#34d399"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
          opacity={0.5}
        />

        <defs>
          <linearGradient id="lanyardGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Clip connector */}
      <div className="flex flex-col items-center -mt-0.5">
        <div className="w-8 h-1.5 bg-gradient-to-r from-slate-500 via-slate-400 to-slate-500 rounded-full" />
        <div className="w-5 h-3 bg-gradient-to-b from-slate-400 to-slate-600 rounded-b-sm shadow-inner" />
      </div>

      {/* ID Card body */}
      <motion.div
        className="relative w-56 rounded-2xl overflow-hidden shadow-2xl border border-slate-700/60 cursor-pointer"
        style={{ background: "linear-gradient(145deg, #0f172a 0%, #1e293b 100%)" }}
        whileHover={{ scale: 1.02, rotateY: 3 }}
        whileTap={{ scale: 0.98 }}
        onPointerDown={(e) => { e.preventDefault(); pull(); }}
        onPointerUp={release}
        onPointerLeave={release}
        onPointerCancel={release}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {/* Card top stripe */}
        <div className="h-2 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-indigo-500" />

        {/* Card header */}
        <div className="bg-gradient-to-br from-emerald-900/40 to-indigo-900/30 px-4 pt-3 pb-2 flex items-center justify-between">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-emerald-400">
              Portfolio ID
            </p>
            <p className="text-[8px] text-slate-500 font-mono">#RA-2025-MKT</p>
          </div>
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-400 to-indigo-500 flex items-center justify-center text-slate-950 font-black text-xs shadow">
            RA
          </div>
        </div>

        {/* Photo */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="p-[2px] rounded-xl bg-gradient-to-br from-emerald-400 to-indigo-500 shadow-lg shadow-emerald-500/20">
            <div className="w-24 h-28 rounded-xl overflow-hidden">
              <img
                src={profilePhoto}
                alt="Risqi Apriansah"
                className="w-full h-full object-cover object-top"
                draggable={false}
              />
            </div>
          </div>
        </div>

        {/* Name & Title */}
        <div className="text-center px-4 pb-3">
          <h3 className="text-sm font-black text-slate-100 tracking-tight leading-tight">
            Risqi Apriansah
          </h3>
          <p className="text-[9px] text-emerald-400 font-mono mt-0.5 leading-tight">
            Marketing &amp; Admin Enthusiast
          </p>

          {/* Divider */}
          <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent my-2.5" />

          {/* Details grid */}
          <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-left">
            <div>
              <p className="text-[7px] uppercase tracking-wider text-slate-600">University</p>
              <p className="text-[9px] text-slate-300 font-medium leading-tight">Halu Oleo Univ.</p>
            </div>
            <div>
              <p className="text-[7px] uppercase tracking-wider text-slate-600">GPA</p>
              <p className="text-[9px] text-emerald-400 font-bold">3.91 / 4.00</p>
            </div>
            <div>
              <p className="text-[7px] uppercase tracking-wider text-slate-600">Location</p>
              <p className="text-[9px] text-slate-300 font-medium">Kendari, ID</p>
            </div>
            <div>
              <p className="text-[7px] uppercase tracking-wider text-slate-600">Status</p>
              <p className="text-[9px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                Available
              </p>
            </div>
          </div>

          {/* Barcode strip */}
          <div className="mt-3 flex justify-center gap-[2px]">
            {Array.from({ length: 28 }).map((_, i) => (
              <div
                key={i}
                className="bg-slate-600"
                style={{
                  width: i % 4 === 0 ? "2px" : "1px",
                  height: i % 7 === 0 ? "16px" : "12px",
                  opacity: 0.6 + Math.random() * 0.4,
                }}
              />
            ))}
          </div>
          <p className="text-[7px] font-mono text-slate-600 mt-1 tracking-widest">
            RA 2025 0001 MKT
          </p>
        </div>

        {/* Bottom stripe */}
        <div className="h-1.5 w-full bg-gradient-to-r from-indigo-500 via-teal-400 to-emerald-500" />

        {/* Subtle card shine */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent pointer-events-none rounded-2xl" />
      </motion.div>

      {/* Pull hint */}
      <motion.p
        className="mt-3 text-[10px] text-slate-600 font-mono tracking-wider"
        animate={{ opacity: pulled ? 0 : [0.4, 0.8, 0.4] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
      >
        click to pull
      </motion.p>
    </div>
  );
}
