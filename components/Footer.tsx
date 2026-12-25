import me from "@/data/profile.json";
export default function Footer() {
  return (
    <footer className="wrap mt-32 border-t border-line py-16 text-center">
      <p className="text-5xl font-bold tracking-tighter md:text-9xl">Thank you<span className="text-ink">.</span></p>
      <p className="mt-4 text-mut">Thanks for reading my story.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {Object.entries(me.links).map(([label, url]) => <a key={label} href={url} className="btn">{label}</a>)}
        <a href={`mailto:${me.email}`} className="btn">Email</a>
        <a href="#home" className="btn btn-main">Back to top ↑</a>
      </div>
      <p className="mt-8 text-sm text-mut">© {new Date().getFullYear()} {me.name}</p>
    </footer>
  );
}
