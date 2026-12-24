"use client";
import type { MouseEvent } from "react";

export default function Marquee({ items }: { items: string[] }) {
    const setSpeed = (rate: number) => (e: MouseEvent<HTMLDivElement>) => {
        e.currentTarget.getAnimations().forEach((a) => a.updatePlaybackRate(rate));
    };

    return (
        <div className="my-16 overflow-hidden border-y border-line py-5" aria-hidden>
            <div
                className="marquee flex w-max gap-10 whitespace-nowrap text-2xl text-mut"
                onMouseEnter={setSpeed(40 / 90)}
                onMouseLeave={setSpeed(1)}
            >                {[...items, ...items].map((s, i) => (
                    <span key={i} className={`hover:text-[var(--ink)]`}>{s} <b className="ml-8 text-ink ">/</b></span>
                ))}
            </div>
        </div>
    );
}