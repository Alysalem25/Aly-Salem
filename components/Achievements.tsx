"use client";
import { motion } from "framer-motion";
import { Section } from "./Sections";
import Zoom from "./Zoom";

// Put your photos in public/achievements, then write the path in "image"
const items = [
  {
    tag: "Hackathon", title: "NASA Space Apps Cairo",
    year: "2023",
    text: "Built a web experience using NASA open data with a team, under time pressure.",
    image: "/nasa.jpg"
  }, // "/achievements/nasa.jpg"
  {
    tag: "Scholarship",
    title: "Amideast Full-Stack Scholarship",
    year: "2022 – 2023",
    text: "Full-stack development training in HTML, CSS, JavaScript and C# .NET.",
    image: "/amideast.jpg"
  },
  {
    tag: "Competition", title: "Beamline for Schools",
    year: "",
    text: "Took part with a team representing Egypt in the CERN competition.",
    image: "/beamline.jpeg"
  },
  {
    tag: "Delivery",
    title: "Pearl Travel Platform",
    year: "2026",
    text: "Delivered a travel website and admin dashboard in three months.",
    image: "/parel1.png"
  },
];

export default function Achievements() {
  return (
    <Section id="achievements" n="07" title="Achievements" intro="Moments I’m proud of.">
      <div className="grid gap-6 md:grid-cols-6">
        {items.map((a, i) => {
          const wide = i % 4 === 0 || i % 4 === 3;
          return (
            <motion.article
              key={a.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.15 }}
              whileHover={{ y: -8 }}
              className={`card overflow-hidden !rounded-[2rem] !p-3 hover:border-ink ${wide ? "md:col-span-4" : "md:col-span-2"}`}
            >
              {a.image ? (
                <Zoom src={a.image} title={a.title} />
              ) : (
                <div className="grid aspect-video place-items-center rounded-xl border border-dashed border-line text-6xl font-bold text-ink">
                  {String(i + 1).padStart(2, "0")}
                </div>
              )}
              <div className="p-4">
                <p className="flex gap-3 font-mono text-sm text-mut">
                  <span className="text-ink">{a.tag}</span>
                  <span>{a.year}</span>
                </p>
                <h3 className="mt-2 text-2xl md:text-3xl">{a.title}</h3>
                <p className="mt-2 text-mut">{a.text}</p>
              </div>
            </motion.article>
          );
        })}
      </div>
    </Section>
  );
}