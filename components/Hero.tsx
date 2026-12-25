"use client";
import { useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { BigName, Clock } from "./fx";
import me from "@/data/profile.json";
import "./hero.css";

const words = ["web apps.", "secure APIs.", "real-time systems.", "tested software."];

export default function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const rx = useSpring(useMotionValue(0)), ry = useSpring(useMotionValue(0));
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, [reduce]);
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    e.currentTarget.style.setProperty("--x", `${px * 100}%`);
    e.currentTarget.style.setProperty("--y", `${py * 100}%`);
    if (!reduce) { ry.set((px - 0.5) * 14); rx.set((0.5 - py) * 14); }
  };
  return (
    <section id="home" onPointerMove={move} className="relative flex mt-16 mx-auto  md:mt-20 min-h-[80vh] flex-col 
    justify-center gap-8 wrap relative flex min-h-[80vh] flex-col justify-center gap-8 py-12">
      <div aria-hidden className="hero-grid absolute inset-0 -z-10" />
      <div className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
      <BigName text="Aly Salem" />
      <p className="mb-3 text-xl font-semibold md:text-2xl">Full-Stack Developer, backend focused</p>
          <p className="mb-5 flex flex-wrap gap-4 text-mut"><span>{me.location}</span><Clock /></p>
          <h1 className="text-4xl md:text-6xl">
            I build
            <span className="block h-[2.4em] overflow-hidden text-ink md:h-[1.3em]">
              <AnimatePresence mode="wait">
                <motion.span key={i} className="block" initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "-100%" }}>{words[i]}</motion.span>
              </AnimatePresence>
            </span>
          </h1>
          <div className="mt-8 flex flex-wrap gap-3">
            {[["#work", "View my work"], ["/Aly-Salem-CV.pdf", "Download CV"], ["#about", "About Me"]].map(([href, label], n) => (
              <motion.a key={href} href={href} whileHover={{ y: -4 }} whileTap={{ scale: 0.95 }} className={`btn ${n === 0 ? "btn-main" : ""}`}>{label}</motion.a>
            ))}
          </div>
        </div>
        <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }} className="relative mx-auto w-full max-w-sm">
          <div className="absolute inset-0 rotate-6 rounded-[2.5rem] bg-acc" />
          <img src={me.photo} alt="Portrait of Aly Salem" className="relative aspect-[4/5] w-full rounded-[2.5rem] object-cover grayscale transition duration-700 hover:grayscale-0" />
        </motion.div>
      </div>
    </section>
  );
}
