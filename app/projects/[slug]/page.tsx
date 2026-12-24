
// import Link from "next/link";
// import { notFound } from "next/navigation";
// import Gallery from "@/components/Gallery";
// import data from "@/data/projects.json";
// import { images, slug } from "@/lib/files";

// type Props = { params: Promise<{ slug: string }> };
// type Details = { role?: string; features?: string[]; challenges?: string; lessons?: string };

// const find = async ({ params }: Props) => {
//   const s = (await params).slug;
//   return data.find((p) => slug(p.title) === s);
// };

// export const generateStaticParams = () => data.map((p) => ({ slug: slug(p.title) }));

// export async function generateMetadata(props: Props) {
//   const p = await find(props);
//   return { title: p?.title, description: p?.description };
// }

// export default async function Page(props: Props) {
//   const p = await find(props);
//   if (!p) notFound();
//   const listed = [p.image ?? []].flat().map((src, i) => ({ src, title: `${p.title} ${i + 1}` }));
// const folder = images(`projects/${slug(p.title)}`).filter((f) => !listed.some((l) => l.src === f.src));
// const shots = [...listed, ...folder];
//   const d = p as typeof p & Details;
// //   const shots = [...(p.image ? [{ src: p.image, title: p.title }] : []), ...images(`projects/${slug(p.title)}`)];
//   const text = [["Overview", p.description], ["My role", d.role], ["Challenges", d.challenges], ["Lessons learned", d.lessons]];

//   return (
//     <article className="mx-auto max-w-4xl">
//       <Link href="/#work" className="text-ink underline">Back to all work</Link>
//       <h1 className="mb-2 mt-6 text-4xl md:text-6xl">{p.title}</h1>
//       <p className="mb-8 text-mut">{p.category} {p.year}</p>
//       {shots.length > 0 && <Gallery items={shots} />}
//       {text.map(([h, t]) => t && <section key={h} className="mt-10"><h2 className="mb-2 text-2xl">{h}</h2><p className="text-mut">{t}</p></section>)}
//       {d.features && <section className="mt-10"><h2 className="mb-2 text-2xl">Features</h2><ul className="list-disc pl-5 text-mut">{d.features.map((f) => <li key={f}>{f}</li>)}</ul></section>}
//       {p.stack.length > 0 && <section className="mt-10"><h2 className="mb-3 text-2xl">Technology</h2><ul className="flex flex-wrap gap-2 font-mono text-sm">{p.stack.map((s) => <li key={s} className="rounded-full border border-line px-3 py-1">{s}</li>)}</ul></section>}
//       <div className="mt-10 flex gap-3">{p.repo && <a href={p.repo} className="btn btn-main">Source code</a>}{p.url && <a href={p.url} className="btn">Visit website</a>}</div>
//     </article>
//   );
// }   





import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { Reveal } from "@/components/fx";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => Object.keys(projects).map((slug) => ({ slug }));
export async function generateMetadata({ params }: Props) {
    const p = projects[(await params).slug];
    return { title: p?.title, description: p?.description };
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const p = projects[slug];
    if (!p) notFound();
    const keys = Object.keys(projects);
    const next = keys[(keys.indexOf(slug) + 1) % keys.length];
    const facts = [["Year", p.year], ["Status", p.status], ["Duration", p.duration], ["Team", p.team]].filter(([, v]) => v && v !== "??");

    return (
        <article className="wrap py-12">
            <Link href="/#work" className="text-ink underline">Back to all work</Link>
            <Reveal>
                <h1 className="mt-8 text-5xl md:text-8xl">{p.title}</h1>
                <p className="mt-5 max-w-3xl text-xl text-mut">{p.description}</p>
            </Reveal>
            <dl className="my-10 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
                {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mut">{k}</dt><dd className="text-xl font-semibold">{v}</dd></div>)}
            </dl>
            <Gallery items={p.images.map((src, i) => ({ src, title: `${p.title}, image ${i + 1}` }))} />
            <div className="mt-16 grid gap-10 md:grid-cols-[2fr_1fr]">
                <Reveal><h2 className="mb-4 text-3xl">About the project</h2><p className="whitespace-pre-line text-mut">{p.fullDescription.replace(/^[ \t]+/gm, "")}</p></Reveal>
                <aside className="self-start md:sticky md:top-24">
                    <h2 className="mb-4 text-xl">Built with</h2>
                    <ul className="flex flex-wrap gap-2 font-mono text-sm">{p.tech.map((t) => <li key={t} className="rounded-full border border-line px-3 py-1">{t}</li>)}</ul>
                    <div className="mt-6 flex flex-wrap gap-3">
                        {p.gitLink && <a href={p.gitLink} className="btn btn-main">Source code</a>}
                        {p.demoLink && <a href={p.demoLink} className="btn">Live site</a>}
                    </div>
                </aside>
            </div>
            <h2 className="mb-6 mt-20 text-3xl">Challenges</h2>
            <ol className="grid gap-4 md:grid-cols-2">
                {p.challenges.map((c, i) => <li key={c} className="card transition hover:-translate-y-1 hover:border-ink"><span className="mb-3 block font-mono text-4xl text-ink">{i + 1}</span>{c}</li>)}
            </ol>
            <h2 className="mb-6 mt-20 text-3xl">What I learned</h2>
            <ul>{p.learnings.map((l) => <li key={l} className="border-b border-line py-4 text-xl">{l}</li>)}</ul>
            <Link href={`/projects/${next}`} className="group mt-20 block rounded-[2rem] bg-acc p-10 text-[#111]">
                <span>Next project</span>
                <span className="block text-4xl font-bold transition-transform group-hover:translate-x-4 md:text-6xl">{projects[next].title} →</span>
            </Link>
        </article>
    );
}
