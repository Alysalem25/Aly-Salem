
// import Trace from "@/components/Trace";
// import Projects from "@/components/Projects";
// import Tabs from "@/components/Tabs";
// import ContactForm from "@/components/ContactForm";
// import { BigName, Clock, Reveal } from "@/components/fx";
// import me from "@/data/profile.json";
// import projects from "@/data/projects.json";
// import Zoom from "@/components/Zoom";
// import { images } from "@/lib/files";
// import Marquee from "@/components/Marquee";
// import React from "react"
// import Hero from "@/components/Hero";
// import Journey from "@/components/Journey";
// import Contact from "@/components/Contact";
// const H = ({ children }: { children: string }) => <Reveal><h2 className="mb-8 text-4xl md:text-6xl">{children}</h2></Reveal>;
// export default function Home() {
//   const stack = Object.values(me.skills).join(", ").split(", ");
//   const handleSpeed = (rate: number) => (e: React.MouseEvent<HTMLDivElement>) => {
//     e.currentTarget.getAnimations().forEach((anim) => {
//       anim.playbackRate = rate;
//     });
//   };
//   return (
//     <>
//       {/* <section id="home" className="mt-16 mx-20 grid gap-10 md:mt-20 ">
//         <div className="mt-8 grid items-center gap-8 md:grid-cols-[1.3fr_1fr]">
//           <div>
//             <BigName text="Aly Salem" />
//             <p className="mb-4 flex flex-wrap gap-4 text-mut"><span>{me.location}</span><Clock /><span>{me.availability}</span></p>
//             <h1 className="text-3xl md:text-5xl">I’m a full-stack developer building secure web apps and real-time systems.</h1>
//             <div className="mt-7 flex flex-wrap gap-3"><a href="#work" className="btn btn-main">View my work</a><a href="/cv" className="btn">Download CV</a><a href="#contact" className="btn">Hire me</a></div>
//           </div>
//           <Reveal><div className="relative mx-auto max-w-sm"><div className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] bg-acc" /><img src={me.photo} alt="Portrait of Aly Salem" className="relative aspect-[4/5] w-full rounded-[2rem] object-cover grayscale transition duration-700 hover:grayscale-0" /></div></Reveal>
//         </div>
//       </section> */}
//       <Hero />
//       <Marquee items={stack} />
//       <section id="about" className="w-full    md:mt-20  wrap mt-20 grid gap-10 md:grid-cols-2">
//         <Reveal><h2 className="mb-6 text-4xl md:text-6xl">About</h2>
//           <p className="text-xl">
//             I'm a full-stack developer with a strong focus on backend engineering, building web applications that solve real business problems. Since 2022, I've been developing my skills across the full software development lifecycle, working with technologies like React, Next.js, Node.js, Express.js, NestJS, and MongoDB, while expanding my knowledge of system design, application security, and software testing.
//           </p>
//           <p className="mt-4 text-mut">
//             So you're not just getting someone who writes code or builds interfaces. You get a developer who understands how the pieces fit together: designing and building REST APIs, structuring databases, implementing authentication and authorization, integrating frontend and backend systems, and focusing on performance, maintainability, and security. I also bring a software testing mindset to development, with experience in test automation, API testing, debugging, and quality assurance to help ensure that applications work reliably beyond the happy path.
//           </p>
//           <p className="mt-4 text-mut">
//             Whether you need a full-stack web application, a scalable backend, a business website, an internal management platform, or someone to turn an idea into a working product, I can help. I'm particularly interested in projects where I can take ownership of technical challenges, contribute to architectural decisions, and build software that is reliable, maintainable, and ready to grow.          </p>
//           <p className="mt-6 text-ink">{projects.length} projects across web, security and software.</p>
//         </Reveal>
//         <Reveal><Trace /></Reveal>
//       </section>
//       <section id="skills" className="mx-auto  grid gap-10 md:mt-20   wrap mt-28"><H>Skills</H><Tabs /></section>
//       <section id="work" className="mx-auto  grid gap-10 md:mt-20   wrap mt-28"><H>Selected work</H><Projects /></section>
//       {/* <section id="experience" className="mx-20 grid gap-10 md:mt-20 mt-28"><H>Experience</H>
//         <ol className="border-l border-line">
//           {me.experience.map(([when, what, how]) => <li key={what}>
//             <Reveal className="grid gap-2 py-6 pl-6 md:grid-cols-[10rem_1fr]"><span className="font-mono text-ink">{when}</span>
//               <div><h3 className="text-2xl">{what}</h3><p className="mt-2 text-mut">{how}</p></div></Reveal></li>)}</ol>
//               </section> */}
//               <Journey />
//       {/* <section id="certificates" className="mt-28">
//         <H>Certificates</H>
//         <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {images("certificates").map((c) => <figure key={c.src}><Zoom {...c} /><figcaption className="mt-2 capitalize">{c.title}</figcaption></figure>)}
//         </div>
//         {images("certificates").length === 0 && <p className="text-mut">Certificates coming soon.</p>}
//       </section> */}
//       {/* <section id="contact" className="mx-20  mt-28 grid gap-10 md:grid-cols-2">
//         <Reveal><h2 className="text-4xl md:text-6xl">Let’s build something.</h2>
//         <p className="mt-6 text-xl"><a className="underline" href={`mailto:${me.email}`}>{me.email}</a>
//         </p><p className="mt-2"><a href={`tel:${me.phone.replace(/ /g, "")}`}>{me.phone}</a></p></Reveal>
//         <ContactForm /></section> */}
//         <Contact  me={me}/>
//     </>
//   );
// }







import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Tabs from "@/components/Tabs";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { Proof, Section, Services } from "@/components/Sections";
import { About, Background } from "@/components/Story";
import Achievements from "@/components/Achievements";
import me from "@/data/profile.json";

export const metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={Object.values(me.skills).join(", ").split(", ")} />
      <About />
      <Background />
      <Section id="skills" n="04" title="Skills"><Tabs /></Section>
      <Services />
      <Section id="work" n="06" title="Projects"><Projects /></Section>
      <Achievements />
      {/* <Proof /> */}
      <Contact me={me} />
    </>
  );
}
