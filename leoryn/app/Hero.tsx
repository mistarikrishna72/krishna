"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;
const button = "inline-block rounded-full border-2 px-8 py-4 font-extrabold transition-transform hover:-translate-y-1 hover:scale-105 active:scale-95";

const looks = [
  { tab: "All", word: "brands", arch: "#e4572e", accent: "#e9a83a", img: "/guide-wave.png", offer: "Get noticed", site: "Your brand" },
  { tab: "Café", word: "cafés", arch: "#8a5232", accent: "#ffb347", img: "/shop-cafe.png", offer: "Fresh brews", site: "View menu" },
  { tab: "Salon", word: "salons", arch: "#d94f86", accent: "#ff9cc4", img: "/shop-salon.png", offer: "Glow out", site: "Book a visit" },
  { tab: "Gym", word: "gyms", arch: "#5f7d12", accent: "#c8ff3d", img: "/shop-gym.png", offer: "Start strong", site: "Join now" },
  { tab: "Store", word: "stores", arch: "#1769aa", accent: "#4fd8ff", img: "/shop-store.png", offer: "Big sale", site: "Shop now" },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [changed, setChanged] = useState(false);
  const reduce = useReducedMotion();
  const look = looks[i];

  useEffect(() => {
    if (!auto || reduce) return;
    const id = setTimeout(() => {
      setChanged(true);
      setI((i + 1) % looks.length);
    }, i === 0 && !changed ? 4500 : 3000);
    return () => clearTimeout(id);
  }, [i, auto, changed, reduce]);

  const pick = (n: number) => {
    setAuto(false);
    setChanged(true);
    setI(n);
  };

  return (
    <header className="relative grid min-h-svh items-center gap-12 overflow-hidden px-6 pb-12 pt-28 md:px-12 lg:grid-cols-12">
      <div hidden>{looks.map((l) => <img key={l.tab} src={l.img} alt="" />)}</div>

      <div className="lg:col-span-7">
        <h1 aria-label="We make brands roar." className="display text-[clamp(2.6rem,min(7.8vw,17svh),9rem)] leading-none max-lg:text-[11vw]">
          <motion.span aria-hidden className="block whitespace-nowrap" initial={{ x: "-100vw", skewX: 30 }} animate={{ x: 0, skewX: 0 }} transition={{ duration: 1, ease, delay: 0.2 }}>
            We make
          </motion.span>
          <motion.span key={look.word} aria-hidden className="block w-fit whitespace-nowrap" style={{ originX: 0, color: i ? look.accent : undefined }}
            initial={changed ? { rotateX: -90, y: 30, opacity: 0 } : { scaleX: 1.8, scaleY: 0.1, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 0.9, bounce: 0.5, delay: changed ? 0 : 0.7 }}>
            {look.word}
          </motion.span>
          <span aria-hidden className="block whitespace-nowrap text-[#e9a83a]">
            {[..."roar."].map((letter, n) => (
              <motion.span key={n} className="inline-block" initial={{ y: "-90vh", rotate: -40 }} animate={{ y: 0, rotate: 0 }}
                transition={{ type: "spring", duration: 1, bounce: 0.5, delay: 1.2 + n * 0.1 }} whileHover={{ y: -16 }}>
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8 }}>
          <p className="mt-8 max-w-lg text-lg">I&apos;m Krishna Mistari. I design websites and posters for local businesses.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#order" className={`${button} border-[#e9a83a] bg-[#e9a83a] text-[#0b0e1c]`}>Start an order</a>
            <a href="#work" className={`${button} border-[#f1ece0]`}>See my work</a>
          </div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 120 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 1.2, delay: 0.9 }}
        className="lg:col-span-5">
        <div className="relative mx-auto h-[min(60svh,34rem)] w-full max-w-md">
          {/* arch */}
          <motion.div animate={{ backgroundColor: look.arch }} transition={{ duration: 0.5 }}
            initial={{ backgroundColor: looks[0].arch }} className="absolute inset-x-6 bottom-8 top-16 rounded-b-[2rem] rounded-t-full" />
          <div className="absolute inset-x-12 bottom-0 h-10 rounded-[50%] bg-black/50" />

          {/* character */}
          <button type="button" onClick={() => pick((i + 1) % looks.length)} aria-label="Show the next business style" className="absolute inset-x-0 bottom-4 top-0">
            <motion.img key={look.img} src={look.img} alt="" draggable={false}
              initial={changed ? { scaleX: 0, y: -30 } : false} animate={{ scaleX: 1, y: 0 }}
              transition={{ type: "spring", duration: 0.7, bounce: 0.5 }}
              className="h-full w-full object-contain object-bottom drop-shadow-2xl" />
          </button>

          {/* poster */}
          <motion.div key={`poster-${i}`} aria-hidden initial={{ x: -80, rotate: -40, opacity: 0 }} animate={{ x: 0, rotate: -8, opacity: 1 }}
            transition={{ type: "spring", delay: changed ? 0.1 : 1.8 }} className="pointer-events-none absolute left-0 top-1/4">
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity }}
              className="flex aspect-[3/4] w-24 flex-col justify-between p-3 text-[#0b0e1c] shadow-2xl sm:w-28" style={{ background: look.accent }}>
              <span className="h-1.5 w-8 bg-current" />
              <p className="display text-sm leading-tight">
                {look.offer.split(" ").map((w) => <span key={w} className="block">{w}</span>)}
              </p>
              <span className="text-[10px] font-bold">Poster</span>
            </motion.div>
          </motion.div>

          {/* phone website */}
          <motion.div key={`phone-${i}`} aria-hidden initial={{ x: 80, rotate: 40, opacity: 0 }} animate={{ x: 0, rotate: 8, opacity: 1 }}
            transition={{ type: "spring", delay: changed ? 0.2 : 2 }} className="pointer-events-none absolute bottom-16 right-0">
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 3.4, repeat: Infinity }}
              className="w-24 space-y-2 rounded-2xl border-4 border-[#0b0e1c] bg-[#f1ece0] p-2 shadow-2xl sm:w-28">
              <div className="h-14 rounded-lg" style={{ background: look.arch }} />
              <div className="h-1.5 w-4/5 rounded bg-[#0b0e1c]/40" />
              <div className="h-1.5 w-3/5 rounded bg-[#0b0e1c]/40" />
              <p className="rounded-full py-1 text-center text-[10px] font-extrabold text-[#0b0e1c]" style={{ background: look.accent }}>{look.site}</p>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {looks.map((l, n) => (
            <button key={l.tab} type="button" aria-pressed={n === i} onClick={() => pick(n)}
              className={`rounded-full border-2 px-4 py-2 text-sm font-extrabold ${n === i ? "text-[#0b0e1c]" : "border-white/30"}`}
              style={n === i ? { background: l.accent, borderColor: l.accent } : undefined}>
              {l.tab}
            </button>
          ))}
        </div>
      </motion.div>
    </header>
  );
}