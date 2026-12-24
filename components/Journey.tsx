"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import journey from "@/data/journey.json";
import me from "@/data/profile.json";

const branches: Record<string, [string, string]> = { learn: ["Learning", "#3b82f6"], community: ["Community", "#a855f7"], work: ["Client work", "#f59e0b"], build: ["Building", "#22c55e"] };
const all = journey.map((c, id) => ({ ...c, id: id + 1 }));

export default function Journey() {
  const [branch, setBranch] = useState("all");
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const track = useRef<HTMLOListElement>(null);
  const token = useRef(0);
  const audio = useRef<HTMLAudioElement | null>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start center", "end center"] });
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });
  const list = all.filter((c) => branch === "all" || c.branch === branch);
  const now = active === null ? null : list[active];

  const silence = () => { token.current++; audio.current?.pause(); window.speechSynthesis?.cancel(); };
  const stop = () => { silence(); setActive(null); };
  useEffect(() => silence, []);

  const play = (i: number) => {
    silence();
    const c = list[i];
    if (!c) return setActive(null);
    const mine = token.current;
    setActive(i);
    document.getElementById(`chapter-${c.id}`)?.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    const next = () => { if (mine === token.current) play(i + 1); };
    // Your own recording (public/voice/1.mp3) wins over the browser voice
    const a = new Audio(`/voice/${c.id}.mp3`);
    audio.current = a;
    a.onended = next;
    a.play().catch(() => {
      if (mine !== token.current || !window.speechSynthesis) return;
      const u = new SpeechSynthesisUtterance(`${c.title}. ${c.story}`);
      u.lang = "en-US";
      u.onend = next;
      window.speechSynthesis.speak(u);
    });
  };

  return (
    <section id="experience" className="mx-auto   grid gap-10 md:mt-20 wrap mt-28">
      <h2 className="text-4xl md:text-7xl">From zero to engineer.</h2>
      <p className="mb-8 mt-4 max-w-xl text-mut">The commit history of my journey. Scroll through it, or let me tell it.</p>
      <div className="mb-14 flex flex-wrap gap-2">
        <button onClick={() => play(0)} className="btn btn-main">▶ Play my story</button>
        {[["all", "All"], ...Object.entries(branches).map(([k, v]) => [k, v[0]])].map(([k, label]) => <button key={k} aria-pressed={branch === k} onClick={() => { stop(); setBranch(k); }} className={`btn ${branch === k ? "!border-ink text-ink" : ""}`}>{label}</button>)}
      </div>

      <ol ref={track} className="relative space-y-16">
        <span aria-hidden className="absolute inset-y-0 left-3 w-px bg-line md:left-1/2" />
        <motion.span aria-hidden style={{ scaleY: line }} className="absolute inset-y-0 left-3 w-0.5 origin-top bg-acc md:left-1/2" />
        {list.map((c, i) => {
          const [label, color] = branches[c.branch];
          const right = i % 2 === 1, on = active === i;
          return (
            <li key={c.id} id={`chapter-${c.id}`} className={`relative pl-10 md:w-1/2 ${right ? "md:ml-auto md:pl-12" : "md:pl-0 md:pr-12"}`}>
              <motion.span aria-hidden initial={{ scale: 0 }} whileInView={{ scale: on ? 1.8 : 1 }} viewport={{ once: false }} className={`absolute left-1 top-8 size-4 rounded-full border-4 border-bg ${right ? "md:-left-2" : "md:left-auto md:-right-2"}`} style={{ background: color }} />
              <motion.article initial={{ opacity: 0, x: right ? 70 : -70, filter: "blur(8px)" }} whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.6 }} whileHover={{ y: -6 }}
                className={`card relative overflow-hidden ${on ? "!border-ink shadow-2xl" : ""}`}>
                <span aria-hidden className="pointer-events-none absolute -right-2 -top-3 text-8xl font-bold opacity-[0.05]">{String(c.id).padStart(2, "0")}</span>
                <p className="flex flex-wrap items-center gap-3 font-mono text-sm"><span style={{ color }}>● {label}</span><span className="text-mut">{c.date}</span></p>
                <h3 className="mt-3 text-3xl">{c.title}</h3>
                <p className="text-ink">{c.role}</p>
                <p className="my-4 text-mut">{c.story}</p>
                <ul className="flex flex-wrap gap-2 text-sm">{c.skills.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1">{s}</li>)}</ul>
                <button onClick={() => play(i)} className="mt-4 text-sm underline">Hear this chapter</button>
              </motion.article>
            </li>
          );
        })}
      </ol>

      {now && active !== null && (
        <motion.div initial={{ y: 120 }} animate={{ y: 0 }} className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-2xl items-center gap-4 rounded-3xl border border-line bg-card p-4 shadow-2xl">
          <img src={me.photo} alt="" className="size-16 shrink-0 rounded-full border-2 border-ink object-cover" />
          <div className="min-w-0 flex-1">
            <div aria-hidden className="mb-1 flex h-4 items-end gap-1">{[0, 1, 2, 3, 4, 5, 6].map((b) => <motion.span key={b} className="w-1 rounded bg-acc" animate={{ height: reduce ? 8 : [4, 16, 6, 12, 4] }} transition={{ repeat: Infinity, duration: 0.8, delay: b * 0.09 }} />)}</div>
            <p className="text-sm" aria-live="polite">{now.story}</p>
            <p className="mt-1 font-mono text-xs text-mut">{active + 1} / {list.length}</p>
          </div>
          <div className="flex flex-col gap-1 text-sm">
            <button onClick={() => play(active + 1)} className="btn">Next</button>
            <button onClick={stop} className="btn">Stop</button>
          </div>
        </motion.div>
      )}
    </section>
  );
}
