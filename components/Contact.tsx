
"use client";

import { motion } from "framer-motion";
import ContactForm from "./ContactForm";
const socialLinks = [
    {
        name: "LinkedIn",
        detail: "Connect professionally",
        href: "https://linkedin.com/in/alysalemcy",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.3 18V9.2H5.5V18h2.8ZM6.9 8a1.6 1.6 0 1 0 0-3.2A1.6 1.6 0 0 0 6.9 8ZM18.5 18v-4.8c0-2.6-1.4-3.8-3.3-3.8-1.5 0-2.2.8-2.6 1.4V9.2H9.8V18h2.8v-4.4c0-1.2.2-2.3 1.7-2.3s1.5 1.4 1.5 2.4V18h2.7Z" />
            </svg>
        ),
    },
    {
        name: "GitHub",
        detail: "Explore my projects",
        href: "https://github.com/Alysalem25",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <path fillRule="evenodd" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.61-3.37-1.18-3.37-1.18-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.35 1.09 2.92.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.55 9.55 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.94.36.31.68.92.68 1.86v2.58c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" clipRule="evenodd" />
            </svg>
        ),
    },
    {
        name: "Resume",
        detail: "View my CV",
        href: "/Aly-Salem-CV.pdf",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8M8 17h8" />
            </svg>
        ),
    },
];

const contactItem = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

function ContactIcon({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            whileHover={{ rotate: 10, scale: 1.12 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="rounded-xl bg-accent/10 p-3 text-accent"
        >
            {children}
        </motion.div>
    );
}

export default function ContactSection({ me }: { me: { email: string; phone: string } }) {
    return (
        <section
            id="contact"
            
            className=" mx-auto rounded-3xl border border-line p-6  md:p-12 wrap relative mt-32 overflow-hidden py-12"
        >
            <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-accent/10 blur-[100px]" />

            <div className="relative grid gap-14 md:grid-cols-2">

                {/* Contact Information */}
                <div>
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            hidden: {},
                            visible: { transition: { staggerChildren: 0.15 } },
                        }}
                    >
                        <motion.span variants={contactItem}
                            className={`font-mono text-xs uppercase tracking-[0.3em]  text-[var(--ink)]`}>
                            Have a project in mind?
                        </motion.span>

                        <motion.h2 variants={contactItem}
                            className="mt-5 text-5xl font-semibold leading-tight tracking-tight md:text-7xl ">
                            Let's  <span className={`text-[var(--ink)]`}>build</span> 
                            <br />
                            <span className="text-accent">something.</span>
                        </motion.h2>

                        <motion.p variants={contactItem}
                            className="mt-6 max-w-md leading-relaxed text-mut">
                            Have an opportunity, an interesting idea, or a technical
                            challenge? Let's connect and build something meaningful.
                        </motion.p>

                        {/* Email */}
                        <motion.a
                            variants={contactItem}
                            href={`mailto:${me.email}`}
                            whileHover={{ x: 6 }}
                            className="group mt-10 flex items-center gap-4 rounded-xl border border-line bg-card p-4 transition-colors hover:border-accent"
                        >
                            <ContactIcon>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
                                    <rect x="3" y="5" width="18" height="14" rx="2" />
                                    <path d="m3 7 9 6 9-6" />
                                </svg>
                            </ContactIcon>
                            <div className="min-w-0 flex-1">
                                <p className="text-xs text-mut">Email me</p>
                                <p className="truncate font-medium">{me.email}</p>
                            </div>
                            <span className="text-xl text-mut transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent">
                                ↗</span>
                        </motion.a>

                        {/* Phone */}
                        <motion.a
                            variants={contactItem}
                            href={`tel:${me.phone.replace(/ /g, "")}`}
                            whileHover={{ x: 6 }}
                            className="group mt-3 flex items-center gap-4 rounded-xl border border-line bg-card p-4 transition-colors hover:border-accent"
                        >
                            <ContactIcon>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 11.2 18a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.18 2 2 0 0 1 4.1 1h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.8a2 2 0 0 1-.45 2.11L8.1 8.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.84.58 2.8.7a2 2 0 0 1 1.72 2.04z" />
                                </svg>
                            </ContactIcon>
                            <div className="flex-1">
                                <p className="text-xs text-mut">Call me</p>
                                <p className="font-medium">{me.phone}</p>
                            </div>
                            <span className="text-xl text-mut transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent">↗</span>
                        </motion.a>

                        {/* Social Links */}
                        <motion.div variants={contactItem} className="mt-8">
                            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-mut">
                                Find me online
                            </p>

                            <div className="flex flex-wrap gap-3">
                                {socialLinks.map((item) => (
                                    <motion.a
                                        key={item.name}
                                        href={item.href}
                                        target={item.name === "Resume" ? undefined : "_blank"}
                                        rel={item.name === "Resume" ? undefined : "noopener noreferrer"}
                                        aria-label={item.name}
                                        title={item.detail}
                                        whileHover={{ y: -6, scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        className="group flex items-center gap-3 rounded-xl border border-line bg-card p-3 transition-colors hover:border-accent hover:bg-accent/5"
                                    >
                                        <span className="transition-colors group-hover:text-accent">
                                            {item.icon}
                                        </span>
                                        <span className="text-sm font-medium">{item.name}</span>
                                        <span className="text-xs text-mut">↗</span>
                                    </motion.a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.2 }}
                >
                    <div className="mb-5 flex items-center justify-between">
                        <span className="font-mono text-xs uppercase tracking-widest text-mut">
                            Send a message
                        </span>
                        <span className="flex items-center gap-2 text-xs text-mut">
                            <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                            Open to opportunities
                        </span>
                    </div>

                    <div className="rounded-2xl border border-line bg-card p-5 md:p-7">
                        <ContactForm />
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
