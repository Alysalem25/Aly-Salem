"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, Moon, X } from "lucide-react";
export default function Nav() {
  const [open, setOpen] = useState(false);
  const theme = () => {
    const d = document.documentElement.classList.toggle("dark");
    try { localStorage.theme = d ? "dark" : "light"; } catch { }
  };
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-bg">
      <nav className="wrap flex flex-wrap items-center gap-3 py-3">
        <Link href="/" className="mr-auto font-semibold">Aly Salem</Link>
        <div id="menu" className={`${open ? "flex" : "hidden"} order-last w-full flex-col gap-3 md:order-none md:flex md:w-auto md:flex-row md:gap-6`}>
          {[["/#about", "About"],
          ["/#skills", "Skills"],
          ["/#work", "Work"],
          ["/#experience", "Experience"],
          // ["/#certificates", "Certificates"],
          ["/#contact", "Contact"]].map(([h, l]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{l}</Link>)}
        </div>
        <button onClick={theme} aria-label="Switch color theme" className="p-2"><Moon size={18} /></button>
        <a href="/Aly-Salem-CV.pdf" target="_blank" rel="noopener noreferrer" className="sm:hidden">Download CV</a>
        <button className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
    </header>
  );
}
