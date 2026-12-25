"use client";
import { motion } from "framer-motion";
import { Section } from "./Sections";
import { Spot } from "./fx";
import { projects } from "@/data/projects";

const keys = /(backend engineering|real business problems|REST APIs|authentication and authorization|software testing mindset|take ownership)/;
const mark = (text: string) =>
    text.split(keys).map((part, i) => (i % 2 ? <strong key={i} className="font-semibold text-ink">{part}</strong> : part));

const story = [
    ["How the pieces fit", "So you're not just getting someone who writes code or builds interfaces. You get a developer who understands how the pieces fit together: designing and building REST APIs, structuring databases, implementing authentication and authorization, integrating frontend and backend systems, and focusing on performance, maintainability, and security. I also bring a software testing mindset to development, with experience in test automation, API testing, debugging, and quality assurance to help ensure that applications work reliably beyond the happy path."],
    ["How I can help", "Whether you need a full-stack web application, a scalable backend, a business website, an internal management platform, or someone to turn an idea into a working product, I can help. I'm particularly interested in projects where I can take ownership of technical challenges, contribute to architectural decisions, and build software that is reliable, maintainable, and ready to grow."],
];

const experience = [
    { who: "Pearl Travel Group", role: "Full-Stack Developer", when: "Jan 2026 – Apr 2026", where: "Alexandria, Egypt", big: "3 months", text: "A travel company needed a platform to manage travel packages and bookings. I was responsible for building the website and admin dashboard, using Next.js, Express.js, MongoDB and Tailwind CSS to develop the platform and its booking system. Delivered in 3 months, improving the company's digital booking and management process.", stack: ["Next.js", "Express.js", "MongoDB", "Tailwind CSS"] },
    { who: "Haj Ali", role: "Frontend Web Developer", when: "Apr 2026 – May 2026", where: "Alexandria, Egypt", big: "Live", text: "Built and deployed a responsive business website on a custom domain, focused on performance and on reflecting the business identity.", stack: ["Responsive design", "Performance", "Custom domain"] },
    { who: "Craftex", role: "Frontend Developer", when: "Oct 2025 – Nov 2025", where: "Alexandria, Egypt", big: "SEO", text: "A fully deployed, responsive website on a custom domain, optimized for performance and discoverability. It's clean, simple and reflects the brand's identity.", stack: ["React", "Tailwind CSS", "SEO"] },
];

const education = [
    ["2024 – 2028", "Alexandria University", "Bachelor, Faculty of Computers & Data Science, Cybersecurity major", "Alexandria"],
    ["Sep – Dec 2026", "National Telecommunication Institute (NTI)", "Front-end development: HTML, CSS (Tailwind), JavaScript", "Alexandria"],
    ["Jan – Jun 2026", "Digital Egypt Pioneers Initiative (DEPI)", "Diploma, Software Development / Software Testing track", "Alexandria"],
    ["Jan – Jul 2023", "RMZ Tech", "Full-Stack Developer Diploma: Vue.js, Bootstrap, PHP (Laravel)", "Alexandria"],
    ["Jan 2022 – Feb 2023", "Amideast", "Full-Stack Development Scholarship: HTML, CSS, JavaScript, C# .NET", "Cairo"],
];

const rise = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6 },
};

export function About() {
    const stats = [["2022", "Building since"], [String(Object.keys(projects).length), "Projects across web, security and software"]];
    return (
        <Section id="about" n="01" title="About me">
            <motion.p {...rise} className="max-w-5xl text-2xl font-medium leading-snug md:text-4xl">
                {mark("I'm a full-stack developer with a strong focus on backend engineering, building web applications that solve real business problems.")}
            </motion.p>
            <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_2fr]">
                <div className="grid grid-cols-2 gap-4 self-start lg:sticky lg:top-28 lg:grid-cols-1">
                    {stats.map(([n, label]) => (
                        <motion.div key={label} {...rise} className="card">
                            <p className="text-5xl font-bold text-ink md:text-7xl">{n}</p>
                            <p className="text-mut">{label}</p>
                        </motion.div>
                    ))}
                </div>
                <div className="space-y-4">
                    <motion.p {...rise} className="text-lg text-mut">
                        {mark("Since 2022, I've been developing my skills across the full software development lifecycle, working with technologies like React, Next.js, Node.js, Express.js, NestJS, and MongoDB, while expanding my knowledge of system design, application security, and software testing.")}
                    </motion.p>
                    {story.map(([title, text]) => (
                        <motion.div key={title} {...rise}>
                            <Spot className="card">
                                <h3 className="mb-3 text-2xl">{title}</h3>
                                <p className="text-mut">{mark(text)}</p>
                            </Spot>
                        </motion.div>
                    ))}
                    <a href="#contact" className="btn btn-main">Let’s work together</a>
                </div>
            </div>
        </Section>
    );
}

export function Background() {
    return (
        <>


            <Section id="education" n="02" title="Education">
                <ol className="border-l-2 border-line">
                    {education.map(([when, place, what, city], i) => (
                        <motion.li key={place} {...rise} className="group relative grid gap-2 py-7 pl-8 md:grid-cols-[12rem_1fr]">
                            <span aria-hidden className={`absolute -left-[9px] top-9 size-4 rounded-full border-2 border-ink transition group-hover:scale-150 group-hover:bg-acc ${i === 0 ? "bg-acc" : "bg-bg"}`} />
                            <p className="font-mono text-sm text-mut">{when}<br />{city}</p>
                            <div>
                                <h3 className="text-2xl transition group-hover:translate-x-2 group-hover:text-ink md:text-3xl">{place}</h3>
                                <p className="mt-1 text-mut">{what}</p>
                            </div>
                        </motion.li>
                    ))}
                </ol>
            </Section>

            <Section id="experience" n="03" title="Experience" intro="Real businesses, real websites.">
                <div className="space-y-6">
                    {experience.map((e, i) => (
                        <div key={e.who} className="md:sticky" style={{ top: `${6 + i * 1.5}rem` }}>
                            <motion.article {...rise} 
                            className="card grid gap-6 !rounded-[2rem] shadow-2xl md:grid-cols-[1fr_2fr] md:!p-10">
                                <div>
                                    <p className="text-5xl font-bold text-ink md:text-6xl">{e.big}</p>
                                    <p className="mt-3 font-mono text-sm text-mut">{e.when}<br />{e.where}</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl md:text-4xl">{e.who}</h3>
                                    <p className="mb-4 text-ink">{e.role}</p>
                                    <p className="text-mut">{e.text}</p>
                                    <ul className="mt-5 flex flex-wrap gap-2 text-sm">
                                        {e.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1">{s}</li>)}
                                    </ul>
                                </div>
                            </motion.article>
                        </div>
                    ))}
                </div>
            </Section>
        </>
    );
}