"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("loaded"); } catch {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }
    let value = 0;
    let end: ReturnType<typeof setTimeout>;
    const timer = setInterval(() => {
      value = Math.min(value + 2, 100);
      setN(value);
      if (value === 100) {
        clearInterval(timer);
        end = setTimeout(() => {
          setDone(true);
          try { sessionStorage.setItem("loaded", "1"); } catch {}
        }, 300);
      }
    }, 30);
    return () => { clearInterval(timer); clearTimeout(end); };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ y: "-100%" }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-bg p-6 md:p-12">
          <p className="font-mono text-sm text-mut">Full-Stack Developer</p>
          <p className="text-center text-5xl font-bold uppercase tracking-tighter md:text-8xl">
            <span className="beforeName text-ink ">&lt;</span>
            Aly Salem<span className="text-ink">/{">"}</span></p>
          <div>
            <p className="mb-3 text-right font-mono text-5xl">{String(n).padStart(3, "0")}</p>
            <div className="h-1 bg-line"><div className="h-full bg-acc" style={{ width: `${n}%` }} /></div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}