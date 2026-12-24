"use client";
import { useEffect, useState, type ReactNode, type PointerEvent } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "framer-motion";
export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;
export function Progress() { const { scrollYProgress } = useScroll(); const x = useSpring(scrollYProgress); return <motion.div style={{ scaleX: x }} className="fixed inset-x-0 top-0 z-20 h-1 origin-left bg-acc" />; }
export const Reveal = ({ children, className = "" }: { children: ReactNode; className?: string }) => <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .6 }}>{children}</motion.div>;
export function BigName({ text }: { text: string }) {
  return  <p aria-label={text} className="bigName flex overflow-hidden whitespace-nowrap font-bold uppercase leading-none tracking-tighter text-[clamp(3rem,10.5vw,9rem)]">{[...text].map((c, i) => <motion.span aria-hidden key={i} initial={{ y: "100%" }} animate={{ y: 0 }} whileHover={{ y: -8, color: "var(--ink)" }} transition={{ delay: i * .05, type: "spring", damping: 16 }}>{c === " " ? "\u00a0" : c}</motion.span>)}</p>;
}
export function Clock() {
  const [t, setT] = useState("");
  useEffect(() => { const f = () => setT(new Intl.DateTimeFormat("en", { timeZone: "Africa/Cairo", hour: "2-digit", minute: "2-digit" }).format(new Date())); f(); const id = setInterval(f, 10000); return () => clearInterval(id); }, []);
  return <span className="font-mono">{t && `${t} in Egypt`}</span>;
}
export function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); };
  return <div onPointerMove={move} className={`spot ${className}`}>{children}</div>;
}
