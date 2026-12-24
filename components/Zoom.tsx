"use client";

import { useRef, useState } from "react";

export default function Zoom({ src, title }: { src: string; title: string }) {
    const ref = useRef < HTMLDialogElement > (null);
    const [big, setBig] = useState(false);
    return (
        <>
            <button onClick={() => { setBig(false); ref.current?.showModal(); }} aria-label={`Enlarge ${title}`} className="block w-full cursor-zoom-in overflow-hidden rounded-xl">
                <img src={src} alt={title} loading="lazy" className="aspect-video w-full bg-card object-contain transition duration-500 hover:scale-105" />
            </button>
            <dialog ref={ref} className="swiper-no-swiping m-auto h-[92vh] w-[94vw] max-w-none rounded-2xl bg-card p-3 text-fg backdrop:bg-black/80">
                <button onClick={() => ref.current?.close()} className="btn mb-3">Close</button>
                <div className="h-[calc(100%-4rem)] overflow-auto">
                    <img src={src} alt={title} onClick={() => setBig(!big)} className={big ? "w-[220%] max-w-none cursor-zoom-out" : "h-full w-full cursor-zoom-in object-contain"} />
                </div>
            </dialog>
        </>
    );
}