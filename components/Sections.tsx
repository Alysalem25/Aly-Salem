"use client";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { achievements, education, experience, feedback, services } from "@/data/site";
import Achievements from "@/components/Achievements";
import { projects } from "@/data/projects";

export function Section({ id, n, title, intro, children }: { id: string; n: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="wrap mt-32">
      <motion.header initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-10 border-t border-line pt-6">
        <span className="font-mono text-ink">{n}</span>
        <h2 className="text-4xl md:text-7xl">{title}</h2>
        {intro && <p className="mt-3 max-w-xl text-mut">{intro}</p>}
      </motion.header>
      {children}
    </section>
  );
}

function Word({ word, p, range }: { word: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.2, 1]);
  return <motion.span style={{ opacity }}>{word} </motion.span>;
}

export function About() {
  const ref = useRef < HTMLParagraphElement > (null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 50%"] });
  const words = "I'm a full-stack developer with a strong focus on backend engineering, building web applications that solve real business problems. Since 2022, I've been developing my skills across the full software development lifecycle, working with technologies like React, Next.js, Node.js, Express.js, NestJS, and MongoDB, while expanding my knowledge of system design, application security, and software testing. So you're not just getting someone who writes code or builds interfaces. You get a developer who understands how the pieces fit together: designing and building REST APIs, structuring databases, implementing authentication and authorization, integrating frontend and backend systems, and focusing on performance, maintainability, and security. I also bring a software testing mindset to development, with experience in test automation, API testing, debugging, and quality assurance to help ensure that applications work reliably beyond the happy path. Whether you need a full-stack web application, a scalable backend, a business website, an internal management platform, or someone to turn an idea into a working product, I can help. I'm particularly interested in projects where I can take ownership of technical challenges, contribute to architectural decisions, and build software that is reliable, maintainable, and ready to grow. 15 projects across web, security and software.".split(" ");
  return (
    <Section id="about" n="01" title="My story">
      <p ref={ref} className="max-w-4xl text-2xl font-medium md:text-4xl">{words.map((w, i) => <Word key={i} word={w} p={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />)}</p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {[["Clear", "You know what I’m building and why, in plain language."],
        ["Complete", "Interface, server, database and dashboard from one person."],
        ["Careful", "Security and testing are part of the work from the start."]].map(([h, t]) => <div key={h} className="card"><h3 className="mb-2 text-2xl text-ink">{h}</h3><p className="text-mut">{t}</p></div>)}
      </div>
    </Section>
  );
}

export function Background() {
  const [open, setOpen] = useState(1);
  return (
    <>
      <Section id="education" n="02" title="Education">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {education.map(([when, place, what], i) => <motion.li key={place} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }} className={`card ${i === 0 ? "!border-ink sm:col-span-2" : ""}`}><p className="font-mono text-sm text-mut">{when}</p><h3 className="mt-2 text-2xl">{place}</h3><p className="text-mut">{what}</p></motion.li>)}
        </ul>
      </Section>
      <Section id="experience" n="03" title="Experience" intro="Client work. Select one to see what I did.">
        {experience.map((e, i) => (
          <div key={e.who} className="border-b border-line">
            <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center gap-4 py-6 text-left">
              <span className="flex-1"><span className="block text-2xl font-semibold md:text-4xl">{e.who}</span><span className="text-mut">{e.role}, {e.when}</span></span>
              <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="text-4xl text-ink">+</motion.span>
            </button>
            <AnimatePresence initial={false}>
              {open === i && <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden"><div className="list-disc space-y-1 pb-6 pl-5">{e.did.map((d) => <li key={d}>{d}</li>)}</div></motion.ul>}
            </AnimatePresence>
          </div>
        ))}
      </Section>
    </>
  );
}

export function Services() {
  const [i, setI] = useState(0);
  const s = services[i];
  const project = projects[s.project];
  return (
    <Section id="services" n="05" title="What I can build for you" intro="Pick a service to see what you get and a real example.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col gap-3">{services.map((x, k) => <button key={x.name} aria-pressed={k === i} onClick={() => setI(k)} className={`rounded-2xl border p-5 text-left text-xl font-semibold transition ${k === i ? "border-transparent bg-acc text-[#111]" : "border-line hover:border-ink"}`}>{x.name}</button>)}</div>
        <motion.div key={i} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="card min-w-0">
          {project && <img src={project.images[0]} alt={`${project.title} screenshot`} className="mb-5 aspect-video w-full rounded-xl object-cover object-top" />}
          <p className="text-xl">{s.does}</p>
          <ul className="my-5 flex flex-wrap gap-2">{s.gets.map((g) => <li key={g} className="rounded-full border border-line px-3 py-1 text-sm">✓ {g}</li>)}</ul>
          <div className="flex flex-wrap gap-3">{project && <Link href={`/projects/${s.project}`} className="btn">See the example</Link>}<a href="#contact" className="btn btn-main">I need this</a></div>
        </motion.div>
      </div>
    </Section>
  );
}

export function Proof() {
  return (
    <>
      <Achievements />
      {/* <Proof /> */}
      {feedback.length > 0 && (
        <Section id="feedback" n="08" title="Client feedback">
          <div className="grid gap-4 md:grid-cols-2">{feedback.map((f) => <figure key={f.name} className="card"><blockquote className="text-xl">“{f.quote}”</blockquote><figcaption className="mt-4 text-mut">{f.name}, {f.role}</figcaption></figure>)}</div>
        </Section>
      )}
    </>
  );
}
