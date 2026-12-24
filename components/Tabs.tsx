"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import me from "@/data/profile.json";
export default function Tabs() {
  const groups = Object.entries(me.skills);
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-5 md:grid-cols-[1fr_2fr]">
      <div className="flex flex-wrap gap-2 md:flex-col">{groups.map(([k], n) => <button key={k} aria-pressed={i === n} onClick={() => setI(n)} className={`btn text-left ${i === n ? "btn-main" : ""}`}>{k}</button>)}</div>
      <ul key={i} className="card flex flex-wrap content-start gap-3">{groups[i][1].split(", ").map((s, n) => <motion.li key={s} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: n * .05 }} whileHover={{ scale: 1.08 }} className="rounded-xl border border-line px-4 py-3 text-lg">{s}</motion.li>)}</ul>
    </div>
  );
}
