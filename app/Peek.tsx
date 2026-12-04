"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const spots = [
  { place: "left-[-8px] top-[40%]", from: { x: -170 }, turn: 90 }, // left side
  { place: "left-8 bottom-0", from: { y: 170 }, turn: 0 },         // bottom corner
  { place: "left-[22%] top-0", from: { y: -170 }, turn: 180 },     // upside down
];

export default function Peek() {
  const [spot, setSpot] = useState<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    let timer: ReturnType<typeof setTimeout>;
    let last = -1;
    const wait = () => {
      timer = setTimeout(() => {
        const busy = document.activeElement?.matches("input, textarea");
        if (busy || document.hidden || innerWidth < 768) return wait();
        last = (last + 1 + Math.floor(Math.random() * 2)) % spots.length;
        setSpot(last);
        timer = setTimeout(() => { setSpot(null); wait(); }, 2400);
      }, 9000 + Math.random() * 6000);
    };
    wait();
    return () => clearTimeout(timer);
  }, [reduce]);

  const s = spot === null ? null : spots[spot];

  return (
    <>
      <style>{`
        button[aria-label="Say it again"], [role="status"] { transition: visibility .3s, filter .3s; }
        ${s ? `button[aria-label="Say it again"], [role="status"] { visibility: hidden; filter: opacity(0); }` : ""}
      `}</style>
      <AnimatePresence>
        {s && (
          <motion.div key={spot} aria-hidden
            initial={s.from} animate={{ x: 0, y: 0 }} exit={s.from}
            transition={{ type: "spring", stiffness: 130, damping: 15 }}
            className={`pointer-events-none fixed z-[35] hidden md:block ${s.place}`}>
            <div className="h-36 w-40" style={{ rotate: `${s.turn}deg` }}>
              <img src="/guide-wave.png" alt="" className="h-full w-full object-cover object-top" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}