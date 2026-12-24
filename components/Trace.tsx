// "use client";
// import { useEffect, useState } from "react";
// import { motion, useReducedMotion } from "framer-motion";
// const nodes = ["Client", "Validation", "Auth + roles", "API", "Database"];
// export default function Trace() {
//   const [run, setRun] = useState<{ bad: boolean; step: number }>({ bad: false, step: -1 });
//   const reduce = useReducedMotion();
//   const end = run.bad ? 1 : nodes.length - 1;
//   useEffect(() => {
//     if (run.step < 0 || run.step >= end) return;
//     const t = setTimeout(() => setRun((r) => ({ ...r, step: r.step + 1 })), 450);
//     return () => clearTimeout(t);
//   }, [run, end]);
//   const go = (bad: boolean) => setRun({ bad, step: reduce ? (bad ? 1 : 4) : 0 });
//   const done = run.step === end;
//   return (
//     <figure className="card font-mono text-sm">
//       <ol className="space-y-2">
//         {nodes.map((n, i) => {
//           const hit = i <= run.step, blocked = run.bad && i === 1 && hit;
//           return (
//             <motion.li key={n} animate={{ x: i === run.step && !reduce ? 8 : 0 }} className={`flex justify-between rounded-lg border px-4 py-3 ${blocked ? "border-bad text-bad" : hit ? "border-ink" : "border-line text-mut"}`}>
//               {n}{evedence from what i learned}<span>{blocked ? "✕ blocked" : hit ? "✓" : ""}</span>
//             </motion.li>
//           );
//         })}
//       </ol>
//       <div className="mt-4 flex flex-wrap gap-2">
//         <button className="btn btn-main" onClick={() => go(false)}>Send request</button>
//         <button className="btn" onClick={() => go(true)}>Send attack</button>
//       </div>
//       <p aria-live="polite" className="mt-3 min-h-6">{done ? (run.bad ? "400: rejected at validation" : "200: request completed") : ""}</p>
//       <figcaption className="text-mut">Illustration of a request path, not a live system.</figcaption>
//     </figure>
//   );
// }




"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const stages = [
  {
    name: "Requirements Analysis",
    evidence:
      "Pearl Travel Group: translated business needs into booking and management features.",
    skill: "Requirements Engineering",
  },
  {
    name: "Planning & Design",
    evidence:
      "Designed full-stack application structures using Next.js, Express.js, and MongoDB.",
    skill: "System Design & Architecture",
  },
  {
    name: "Implementation",
    evidence:
      "Built full-stack applications, REST APIs, authentication, database integration, and frontend interfaces.",
    skill: "Full-Stack Development",
  },
  {
    name: "Testing & QA",
    evidence:
      "DEPI Software Testing track: ISTQB fundamentals, Postman, Selenium, TestNG, Jira, and test design.",
    skill: "Software Quality Assurance",
  },
  {
    name: "Deployment & Maintenance",
    evidence:
      "Worked with environment configuration, debugging, GitHub Actions, and CI testing in CyberRange.",
    skill: "CI/CD & Debugging",
  },
];

export default function Trace() {
  const [run, setRun] = useState < {
    bad: boolean;
    step: number;
  } > ({
    bad: false,
    step: -1,
  });




  const playSound = (type: "step" | "success" | "fail") => {
    const AudioContextClass =
      window.AudioContext ||
      (window as any).webkitAudioContext;

    if (!AudioContextClass) return;

    const audio = new AudioContextClass();

    const tone = (
      frequency: number,
      start: number,
      duration: number,
      volume = 0.08
    ) => {
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(
        frequency,
        audio.currentTime + start
      );

      gain.gain.setValueAtTime(0, audio.currentTime + start);
      gain.gain.linearRampToValueAtTime(
        volume,
        audio.currentTime + start + 0.01
      );
      gain.gain.exponentialRampToValueAtTime(
        0.001,
        audio.currentTime + start + duration
      );

      oscillator.connect(gain);
      gain.connect(audio.destination);

      oscillator.start(audio.currentTime + start);
      oscillator.stop(audio.currentTime + start + duration);
    };

    switch (type) {
      case "step":
        tone(700, 0, 0.09, 0.045);
        break;

      case "success":
        tone(523, 0, 0.2);
        tone(659, 0.16, 0.2);
        tone(784, 0.32, 0.35);
        break;

      case "fail":
        tone(400, 0, 0.25);
        tone(280, 0.22, 0.4);
        break;
    }

    setTimeout(() => audio.close(), 1200);
  };


  const reduce = useReducedMotion();

  // A failed test stops the lifecycle at Testing & QA.
  const end = run.bad ? 3 : stages.length - 1;

  useEffect(() => {
    if (run.step < 0 || run.step >= end) return;

    const timer = setTimeout(() => {
      setRun((r) => ({
        ...r,
        step: r.step + 1,
      }));
      playSound("step");
    }, 650);

    return () => clearTimeout(timer);
  }, [run, end]);




  // const go = (bad: boolean) => {
  //   setRun({
  //     bad,
  //     step: reduce ? (bad ? 3 : 4) : 0,
  //   });
  // };


  const go = (bad: boolean) => {
    setRun({
      bad,
      step: reduce ? (bad ? 3 : 4) : 0,
    });

    if (reduce) {
      // Reduced motion skips animation, so play completion sound directly.
      playSound(bad ? "fail" : "success");
    }
  };



  const done = run.step === end;

  useEffect(() => {
    if (!done || run.step === -1) return;

    playSound(run.bad ? "fail" : "success");
  }, [done, run.bad]);

  return (
    <figure className="card font-mono text-sm ">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-mut">SOFTWARE DEVELOPMENT LIFECYCLE</span>
        <span className="text-xs text-mut">SDLC / 01</span>
      </div>

      <ol className="space-y-3">
        {stages.map((stage, i) => {
          const hit = i <= run.step;
          const blocked = run.bad && i === 3 && hit;
          const active = i === run.step;

          return (
            <motion.li
              key={stage.name}
              animate={{
                x: active && !reduce ? 8 : 0,
              }}
              className={`rounded-lg border p-4 ${blocked
                ? "border-bad text-bad"
                : hit
                  ? "border-ink text-ink"
                  : "border-line text-mut"
                }`}
            >
              {/* <div className="flex items-center justify-between gap-3">
                <span className="font-semibold text-s">
                  {String(i + 1).padStart(2, "0")}. {stage.name}{": "}
                  <p className="inline text-xs leading-relaxed text-mut">
                    {stage.evidence}
                  </p>
                </span>
                <span className="mt-2 text-xs opacity-70">
                  {stage.skill}
                </span>

                <span>
                  {blocked ? "✕ FAILED" : hit ? "✓" : ""}
                </span>
              </div> */}
              <div className="flex flex-col gap-2">
                <div className="flex justify-between gap-3">
                  <span className="font-semibold">{String(i + 1).padStart(2, "0")}. {stage.name}</span>
                  <span className="shrink-0">{blocked ? "✕ FAILED" : hit ? "✓" : ""}</span>
                </div>
                <p className="text-xs leading-relaxed text-mut">{stage.evidence}</p>
                <span className="text-xs opacity-70">{stage.skill}</span>
              </div>

            </motion.li>
          );
        })}
      </ol>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          className="btn btn-main"
          onClick={() => go(false)}
        >
          Run SDLC
        </button>

        <button
          className="btn"
          onClick={() => go(true)}
        >
          Simulate test failure
        </button>
      </div>

      <p
        aria-live="polite"
        className="mt-4 min-h-6"
      >
        {done
          ? run.bad
            ? "Testing failed: issues must be resolved before release."
            : "SDLC completed: application ready for release."
          : ""}
      </p>

      <figcaption className="text-xs text-mut">
        An interactive illustration of my development workflow
        and practical experience across the software lifecycle.
      </figcaption>
    </figure>
  );
}
