// // "use client";
// // import { useRef, useState } from "react";
// // import { AnimatePresence, motion } from "framer-motion";
// // import data from "@/data/projects.json";
// // import { Spot } from "./fx";
// // type P = (typeof data)[number];
// // export default function Projects() {
// //   const [f, setF] = useState("All");
// //   const [open, setOpen] = useState<P | null>(null);
// //   const dialog = useRef<HTMLDialogElement>(null);
// //   const show = (p: P) => { setOpen(p); dialog.current?.showModal(); };
// //   const list = data.filter((p) => f === "All" || p.category === f);
// //   return (
// //     <>
// //       <div className="mb-8 flex flex-wrap gap-2">{["All", "Web", "Cybersecurity", "Software"].map((c) => <button key={c} aria-pressed={f === c} 
// //       onClick={() => setF(c)} className={`btn ${f === c ? "btn-main" : ""}`}>{c}</button>)}</div>
// //       <motion.div layout className="grid gap-5 md:grid-cols-2">
// //         <AnimatePresence mode="popLayout">
// //           {list.map((p) => (
// //             <motion.div layout key={p.title} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .95 }} 
// //             whileHover={{ y: -6 }} className={p.featured && f === "All" ? "" : ""}>
// //               <Spot className="card h-full overflow-hidden !p-0">
// //                 <button onClick={() => show(p)} className="group block w-full text-left">
// //                   {p.image && <span className="block overflow-hidden"><img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className={`w-full object-cover object-top transition duration-700 group-hover:scale-105 ${p.featured && f === "All" ? "h-64 md:h-[28rem]" : "h-56"}`} /></span>}
// //                   <span className="block p-6"><span className="text-sm text-mut">{p.category} {p.year}</span><span className="my-1 block text-2xl font-semibold">{p.title} <span className="text-ink">↗</span></span><span className="block text-mut">{p.description}</span></span>
// //                 </button>
// //               </Spot>
// //             </motion.div>
// //           ))}
// //         </AnimatePresence>
// //       </motion.div>
// //       <dialog ref={dialog} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto w-[min(48rem,94vw)] rounded-2xl border border-line bg-card p-0 text-fg backdrop:bg-black/70">
// //         {open && <div className="p-6">
// //           {open.image && <img src={open.image} alt="" className="mb-5 w-full rounded-lg" />}
// //           <h3 className="text-3xl">{open.title}</h3>
// //           <p className="my-3 text-mut">{open.description}</p>
// //           <ul className="flex flex-wrap gap-2 font-mono text-sm">{open.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1">{s}</li>)}</ul>
// //           <div className="mt-6 flex flex-wrap gap-3">{open.repo && <a className="btn btn-main" href={open.repo}>Source code</a>}{open.url && <a className="btn" href={open.url}>Visit website</a>}<button className="btn" onClick={() => dialog.current?.close()}>Close</button></div>
// //         </div>}
// //       </dialog>
// //     </>
// //   );
// // }
// // ==========================


// "use client";
// import Link from "next/link";
// import { useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import data from "@/data/projects.json";
// import { Spot } from "./fx";

// export default function Projects() {
//   const [f, setF] = useState("All");
//   const list = data.filter((p) => f === "All" || p.category === f);
//   return (
//     <>
//       <div className="mb-8 flex flex-wrap gap-2">{["All", "Web", "Cybersecurity", "Software"].map((c) => <button key={c} aria-pressed={f === c} onClick={() => setF(c)} className={`btn ${f === c ? "btn-main" : ""}`}>{c}</button>)}</div>
//       <motion.div layout className="grid gap-5 md:grid-cols-2">
//         <AnimatePresence mode="popLayout">
//           {list.map((p) => (
//             <motion.div layout key={p.title} initial={{ opacity: 0, scale: .95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .95 }} whileHover={{ y: -6 }} className={p.featured && f === "All" ? "md:col-span-2" : ""}>
//               <Spot className="card h-full overflow-hidden !p-0">
//                 <Link href={`/projects/${p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`} className="group block">
//                   {/* {p.image && <span className="block overflow-hidden"><img src={p.image} alt={`${p.title} screenshot`} loading="lazy" className={`w-full object-cover object-top transition duration-700 group-hover:scale-105 ${p.featured && f === "All" ? "h-64 md:h-[28rem]" : "h-56"}`} /></span>} */}
//                   {[p.image ?? []].flat()[0] && <span className="block overflow-hidden"><img src={[p.image ?? []].flat()[0]} alt={`${p.title} screenshot`} loading="lazy" className={`w-full object-cover object-top transition duration-700 group-hover:scale-105 ${p.featured && f === "All" ? "h-64 md:h-[28rem]" : "h-56"}`} /></span>}
//                   <span className="block p-6"><span className="text-sm text-mut">{p.category} {p.year}</span><span className="my-1 block text-2xl font-semibold">{p.title} <span className="text-ink">↗</span></span><span className="block text-mut">{p.description}</span></span>
//                 </Link>
//               </Spot>
//             </motion.div>
//           ))}
//         </AnimatePresence>
//       </motion.div>
//     </>
//   );
// }



"use client";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { projects } from "@/data/projects";

const featured = ["bus-live-tracking-system", "Advanced-Crypto-Toolkit", "Pearl-Travel-Group"];
const all = Object.entries(projects);
const filters = ["All", ...new Set(all.map(([, p]) => p.category))];

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [preview, setPreview] = useState("");
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { damping: 25, stiffness: 250 }), y = useSpring(my, { damping: 25, stiffness: 250 });
  const match = all.filter(([, p]) => filter === "All" || p.category === filter);
  const big = match.filter(([k]) => featured.includes(k));
  const rest = match.filter(([k]) => !featured.includes(k));
  const move = (e: MouseEvent) => { mx.set(Math.min(e.clientX + 24, window.innerWidth - 340)); my.set(e.clientY - 100); };

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)} className={`btn ${f === filter ? "btn-main" : ""}`}>{f}</button>)}
      </div>

      <div className="space-y-8">
        {big.map(([key, p], i) => (
          <div key={key} className="md:sticky " style={{ top: `${6 + i * 1.5}rem` }}>
            <motion.article initial={{ opacity: 0, y: 80, rotate: 2 }} 
            whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <Link href={`/projects/${key}`} 
              // i want frist colum take 3 and the secont take 9
                  className="group grid col-start-3 col-end-12 overflow-hidden rounded-[2rem] border border-line bg-card shadow-2xl md:min-h-[30rem] md:grid-cols-12"

>
                <div className="flex flex-col justify-between gap-6 p-8 md:col-span-3">
                  <p className="font-mono text-sm text-mut">{p.category}, {p.year}</p>
                  <div>
                    <h3 className="mb-3 text-4xl md:text-5xl">{p.title}</h3>
                    <p className="text-mut">{p.description}</p>
                  </div>
                  <span className="btn btn-main self-start">Explore project ↗</span>
                </div>
                <div className="overflow-hidden md:col-span-9">
                  <img src={p.images[0]} alt={`${p.title} screenshot`} 
                  className=" w-full object-contain object-top transition 
                  duration-[1200ms] group-hover:scale-110 md:h-full" />
                </div>
              </Link>
            </motion.article>
          </div>
        ))}
      </div>

      <ul className="mt-16 border-t border-line" onMouseMove={move} onMouseLeave={() => setPreview("")}>
        <AnimatePresence mode="popLayout">
          {rest.map(([key, p]) => (
            <motion.li layout key={key} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="border-b border-line">
              <Link href={`/projects/${key}`} onMouseEnter={() => setPreview(p.images[0])} className="group flex items-center gap-4 py-6">
                <img src={p.images[0]} alt="" className="h-14 w-20 rounded-lg object-contain md:hidden" />
                <span className="text-2xl font-semibold transition-all duration-300 group-hover:translate-x-4 group-hover:text-ink md:text-5xl">{p.title}</span>
                <span className="ml-auto text-right font-mono text-sm text-mut">{p.year}</span>
                <span className="text-2xl transition-transform group-hover:rotate-45">↗</span>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
      {preview && <motion.img src={preview} alt="" style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-30 hidden h-52 w-80 rounded-2xl border border-line object-cover shadow-2xl md:block" />}
    </div>
  );
}
