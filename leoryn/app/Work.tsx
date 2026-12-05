"use client";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { projects } from "../lib/data";

const colors = ["#e4572e", "#e9a83a", "#f1ece0"];
const TIME = 5;

// the real website, shrunk to fit
function Live({ url, name, phone }: { url: string; name: string; phone: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const w = phone ? 390 : 1280, h = phone ? 760 : 720;

  useEffect(() => {
    const watcher = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    watcher.observe(box.current!);
    return () => watcher.disconnect();
  }, []);

  return (
    <div className={`mx-auto w-full overflow-hidden rounded-2xl border-4 border-[#0b0e1c] bg-[#0b0e1c] shadow-2xl ${phone ? "max-w-[300px]" : ""}`}>
      <div ref={box} data-lenis-prevent className="relative overflow-hidden" style={{ aspectRatio: `${w} / ${h}` }}>
        <p className="absolute inset-0 flex items-center justify-center font-bold text-white">Loading {name}...</p>
        {width > 0 && (
          <iframe src={url} title={`${name} live website`} className="absolute left-0 top-0 origin-top-left border-0"
            style={{ width: w, height: h, transform: `scale(${width / w})` }} />
        )}
      </div>
    </div>
  );
}

export default function Work() {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const [live, setLive] = useState(false);
  const [phone, setPhone] = useState(false);
  const section = useRef<HTMLElement>(null);
  const seen = useInView(section, { amount: 0.4 });
  const reduce = useReducedMotion();
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const rotateX = useSpring(rx), rotateY = useSpring(ry);
  const p = projects[i];
  const color = p.color || colors[i % colors.length];
  const playing = auto && seen && !reduce;

  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => setI((i + 1) % projects.length), TIME * 1000);
    return () => clearTimeout(id);
  }, [i, playing]);

  const pick = (n: number) => { setAuto(false); setLive(false); setI(n); };
  const open = () => { setAuto(false); setPhone(window.innerWidth < 768); setLive(true); };
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 20);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 14);
  };
  const pill = "rounded-full border-2 border-[#0b0e1c] px-5 py-3 font-extrabold transition-transform hover:-translate-y-1";

  return (
    <section ref={section} id="work" className="px-4 py-24 md:px-12">
      <h2 className="display mb-8 text-[clamp(2.4rem,8vw,7rem)] leading-none">My work</h2>

      <div className="mb-5 flex flex-wrap gap-3">
        {projects.map((item, n) => (
          <button key={item.name} type="button" aria-pressed={n === i} onClick={() => pick(n)}
            className={`relative overflow-hidden rounded-full border-2 px-6 py-3 font-extrabold ${n === i ? "border-[#f1ece0] bg-[#f1ece0] text-[#0b0e1c]" : "border-white/30"}`}>
            {item.name}
            {n === i && playing && (
              <motion.span key={i} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: TIME, ease: "linear" }}
                className="absolute inset-x-0 bottom-0 h-1.5 origin-left bg-[#e4572e]" />
            )}
          </button>
        ))}
      </div>

      <motion.div animate={{ backgroundColor: color }} initial={{ backgroundColor: colors[0] }}
        className="relative overflow-hidden rounded-[2rem] p-5 text-[#0b0e1c] md:rounded-[3rem] md:p-10">
        {/* giant moving name */}
        <motion.div key={p.name} aria-hidden animate={{ x: ["0%", "-50%"] }} transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="display pointer-events-none absolute left-0 top-1/4 flex w-max whitespace-nowrap text-[18vw] leading-none opacity-15">
          <span>{`${p.name} • `.repeat(3)}</span><span>{`${p.name} • `.repeat(3)}</span>
        </motion.div>

        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-extrabold">{p.type || "Concept project"}</p>
            <h3 className="display text-[clamp(1.8rem,5vw,4.5rem)] leading-tight">{p.name}</h3>
            <p className="max-w-md font-semibold">{p.text}</p>
          </div>
          {p.url && (
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={live ? () => setLive(false) : open} className={`${pill} bg-[#0b0e1c] text-[#f1ece0]`}>
                {live ? "Close live view" : "Try it live"}
              </button>
              {live && <button type="button" onClick={() => setPhone(!phone)} className={pill}>{phone ? "Desktop view" : "Phone view"}</button>}
              <a href={p.url} target="_blank" rel="noreferrer" className={pill}>Open full site</a>
            </div>
          )}
        </div>

        <div className="relative mt-8">
          {live && p.url ? (
            <Live key={`${p.name}-${phone}`} url={p.url} name={p.name} phone={phone} />
          ) : (
            <div onPointerMove={tilt} onPointerLeave={() => { rx.set(0); ry.set(0); }} className="[perspective:1400px]">
              <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}>
                <AnimatePresence mode="wait">
                  <motion.button key={p.name} type="button" onClick={p.url ? open : undefined} aria-label={`Try ${p.name} live`}
                    initial={{ opacity: 0, rotateY: -70, x: 150 }} animate={{ opacity: 1, rotateY: 0, x: 0 }}
                    exit={{ opacity: 0, rotateY: 70, x: -150 }} transition={{ duration: 0.45 }}
                    style={{ transformStyle: "preserve-3d" }} className="relative mx-auto block w-full max-w-4xl pb-6 pr-[8%]">
                    <img src={p.image} alt={`${p.name} on desktop`} className="w-full rounded-2xl border-4 border-[#0b0e1c] shadow-2xl" />
                    <motion.img src={p.mobile} alt={`${p.name} on phone`} style={{ z: 80 }}
                      animate={{ y: [0, -14, 0] }} transition={{ duration: 3, repeat: Infinity }}
                      className="absolute bottom-0 right-0 w-[22%] rounded-2xl border-4 border-[#0b0e1c] shadow-2xl" />
                  </motion.button>
                </AnimatePresence>
              </motion.div>
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
}