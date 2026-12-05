"use client";
import { PointerEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const goals = [
  { label: "Promote an offer", items: ["Single poster", "Poster pack of 8"] },
  { label: "Get found online", items: ["Landing page", "Business website"] },
  { label: "Wow my customers", items: ["3D website"] },
];

const info: Record<string, { text: string; price: number; from?: boolean; color: string }> = {
  "Single poster": { text: "One design for one offer, launch or festival.", price: 200, color: "#e9a83a" },
  "Poster pack of 8": { text: "Eight designs to keep your shop active.", price: 1500, color: "#e4572e" },
  "Landing page": { text: "One page that shows your business and invites enquiries.", price: 4000, from: true, color: "#f1ece0" },
  "Business website": { text: "A fuller website for your services and details.", price: 10000, from: true, color: "#e9a83a" },
  "3D website": { text: "A website with 3D visuals that react as people scroll.", price: 12000, from: true, color: "#e4572e" },
};

// counts 0, 1, 2... to drive the demos
function useTick(ms: number) {
  const [n, setN] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(id);
  }, [ms, reduce]);
  return n;
}

function Poster() {
  const posters = [
    ["Grand opening", "This Sunday", "#e9a83a"],
    ["Diwali sale", "Flat 30% off", "#e4572e"],
    ["New menu", "Now serving", "#f1ece0"],
  ];
  const n = useTick(2200);
  const [title, sub, color] = posters[n % posters.length];
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const rotateX = useSpring(rx), rotateY = useSpring(ry);

  return (
    <div className="relative h-72 w-56 [perspective:900px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 30);
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 30);
      }}
      onPointerLeave={() => { rx.set(0); ry.set(0); }}>
      <motion.div style={{ rotateX, rotateY }} className="relative h-full w-full">
        <AnimatePresence>
          <motion.div key={n} initial={{ scale: 1.6, rotate: 18, opacity: 0 }} animate={{ scale: 1, rotate: n % 2 ? 4 : -4, opacity: 1 }}
            exit={{ y: 120, rotate: -25, opacity: 0 }} transition={{ type: "spring", duration: 0.7, bounce: 0.4 }}
            style={{ background: color }} className="absolute inset-0 flex flex-col justify-between p-5 text-[#0b0e1c] shadow-2xl">
            <p className="text-xs font-extrabold uppercase">Your shop</p>
            <p className="display text-2xl leading-tight">
              {title.split(" ").map((w) => <span key={w} className="block">{w}</span>)}
            </p>
            <p className="w-fit rounded-full bg-[#0b0e1c] px-3 py-1 text-xs font-bold text-white">{sub}</p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function Pack() {
  const words = ["Sale", "New", "Diwali", "Offer", "Open", "Menu", "Today", "Thanks"];
  const on = useTick(900) % words.length;
  return (
    <div className="grid w-full max-w-sm grid-cols-4 gap-3">
      {words.map((word, i) => (
        <motion.div key={word} initial={{ opacity: 0, x: 120, y: -80, rotate: 90 }}
          animate={{ opacity: 1, x: 0, y: i === on ? -10 : 0, rotate: i === on ? 0 : i % 2 ? 5 : -5, scale: i === on ? 1.3 : 1 }}
          transition={{ type: "spring", duration: 0.6, bounce: 0.4 }}
          className={`flex aspect-[4/5] items-center justify-center text-xs font-black uppercase text-[#0b0e1c] shadow-xl ${i === on ? "relative z-10" : ""}`}
          style={{ background: ["#e4572e", "#e9a83a", "#f1ece0"][i % 3] }}>
          {word}
        </motion.div>
      ))}
    </div>
  );
}

function Site({ color, multi }: { color: string; multi: boolean }) {
  const step = useTick(1500) % 4;
  const pages = ["Home", "About", "Services", "Contact"];
  const cursor = multi
    ? { left: `${12 + step * 25}%`, top: "17%" }
    : { left: ["85%", "70%", "52%", "52%"][step], top: ["30%", "55%", "84%", "84%"][step] };

  return (
    <div className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-[#1b1f33] shadow-2xl">
      <div className="flex gap-1.5 p-3">
        {[0, 1, 2].map((n) => <span key={n} className="h-2.5 w-2.5 rounded-full bg-white/30" />)}
      </div>
      {multi && (
        <div className="grid grid-cols-4 pb-3 text-center text-xs font-bold">
          {pages.map((t, i) => <span key={t} style={{ color: i === step ? color : undefined }}>{t}</span>)}
        </div>
      )}
      <div className="h-56 overflow-hidden px-3">
        {multi ? (
          <motion.div key={step} initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="space-y-3">
            <div className="rounded-xl p-5 text-[#0b0e1c]" style={{ background: color }}>
              <p className="display text-xl">{pages[step]}</p>
            </div>
            <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(${[3, 1, 2, 1][step]}, 1fr)` }}>
              {Array.from({ length: [3, 3, 4, 2][step] }, (_, i) => <span key={i} className="h-10 rounded-lg bg-white/15" />)}
            </div>
          </motion.div>
        ) : (
          <motion.div animate={{ y: step === 0 ? 0 : step === 1 ? -60 : -120 }} transition={{ duration: 0.8 }} className="space-y-3">
            <div className="rounded-xl p-5 text-[#0b0e1c]" style={{ background: color }}>
              <p className="display text-xl">Your shop</p>
              <p className="text-sm font-bold">Open today</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="h-20 rounded-lg bg-white/15" />)}
            </div>
            <motion.div animate={{ scale: step === 3 ? [1, 0.9, 1] : 1 }} className="rounded-full py-3 text-center text-sm font-extrabold text-[#0b0e1c]" style={{ background: color }}>
              Contact us
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* mouse cursor */}
      <motion.svg aria-hidden viewBox="0 0 24 24" className="absolute h-6 w-6 drop-shadow-lg" initial={false} animate={cursor} transition={{ duration: 0.7 }}>
        <path d="M4 2l16 11h-9l-5 8z" fill="#fff" stroke="#000" />
      </motion.svg>

      <AnimatePresence>
        {!multi && step === 3 && (
          <motion.p initial={{ y: -60, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ opacity: 0 }}
            className="absolute inset-x-4 top-10 rounded-xl bg-white p-3 text-sm font-extrabold text-[#0b0e1c] shadow-2xl">
            New enquiry: &quot;Are you open today?&quot;
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function Cube({ color }: { color: string }) {
  const rotateX = useMotionValue(-20), rotateY = useMotionValue(30);
  const last = useRef<{ x: number; y: number } | null>(null);
  const reduce = useReducedMotion();
  useAnimationFrame((_, delta) => {
    if (!last.current && !reduce) rotateY.set(rotateY.get() + delta * 0.04);
  });
  const faces = [
    ["Your", "rotateY(0deg)"], ["Brand", "rotateY(90deg)"], ["In", "rotateY(180deg)"],
    ["3D", "rotateY(-90deg)"], ["Drag", "rotateX(90deg)"], ["Spin", "rotateX(-90deg)"],
  ];
  const move = (e: PointerEvent) => {
    if (!last.current) return;
    rotateY.set(rotateY.get() + (e.clientX - last.current.x) * 0.6);
    rotateX.set(rotateX.get() - (e.clientY - last.current.y) * 0.6);
    last.current = { x: e.clientX, y: e.clientY };
  };

  return (
    <div className="flex flex-col items-center">
      <div className="flex h-64 w-64 cursor-grab touch-none select-none items-center justify-center [perspective:800px] active:cursor-grabbing"
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); last.current = { x: e.clientX, y: e.clientY }; }}
        onPointerMove={move} onPointerUp={() => (last.current = null)} onPointerCancel={() => (last.current = null)}>
        <motion.div style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative h-36 w-36">
          {faces.map(([word, turn]) => (
            <div key={word} className="display absolute inset-0 flex items-center justify-center border-4 border-[#0b0e1c] text-2xl text-[#0b0e1c]"
              style={{ background: color, transform: `${turn} translateZ(72px)` }}>
              {word}
            </div>
          ))}
        </motion.div>
      </div>
      <p className="text-sm font-bold opacity-60">Drag to spin</p>
    </div>
  );
}

function Price({ value, from }: { value: number; from?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const count = animate(0, value, {
      duration: 0.8,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v).toLocaleString("en-IN"); },
    });
    return () => count.stop();
  }, [value]);
  return (
    <p className="mt-6 text-2xl font-extrabold text-[#e9a83a]">
      {from ? "From " : ""}₹<span ref={ref}>{value.toLocaleString("en-IN")}</span>
    </p>
  );
}

export default function Pricing({ onPick }: { onPick: (name: string) => void }) {
  const [goal, setGoal] = useState(goals[0]);
  const [name, setName] = useState(goals[0].items[0]);
  const p = info[name];

  return (
    <section id="pricing" className="overflow-hidden px-6 py-24 md:px-12">
      <h2 className="display text-center text-[clamp(2rem,5vw,4.5rem)] leading-tight">What do you need?</h2>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {goals.map((g) => (
          <button key={g.label} type="button" aria-pressed={g === goal}
            onClick={() => { setGoal(g); setName(g.items[0]); }}
            className={`rounded-full border-2 px-6 py-3 font-extrabold transition-transform active:scale-95 ${g === goal ? "border-[#e9a83a] bg-[#e9a83a] text-[#0b0e1c]" : "border-white/30"}`}>
            {g.label}
          </button>
        ))}
      </div>

      <div className="mx-auto mt-10 max-w-5xl rounded-[2rem] border border-white/20 bg-white/5 p-6 md:p-10">
        {goal.items.length > 1 && (
          <div className="mb-8 flex flex-wrap gap-6">
            {goal.items.map((item) => (
              <button key={item} type="button" aria-pressed={item === name} onClick={() => setName(item)}
                className={`border-b-4 pb-1 font-extrabold ${item === name ? "border-[#e4572e]" : "border-transparent opacity-60"}`}>
                {item}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={name} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }}
            transition={{ duration: 0.3 }} className="grid items-center gap-10 md:grid-cols-2">
            <div className="flex min-h-80 items-center justify-center">
              {name === "Single poster" ? <Poster />
                : name === "Poster pack of 8" ? <Pack />
                : name === "3D website" ? <Cube color={p.color} />
                : <Site color={p.color} multi={name === "Business website"} />}
            </div>
            <div>
              <h3 className="display text-[clamp(1.5rem,3vw,2.5rem)] leading-tight">{name}</h3>
              <p className="mt-4 text-lg">{p.text}</p>
              <Price value={p.price} from={p.from} />
              <a href="#order" onClick={() => onPick(name)}
                className="mt-6 inline-block rounded-full bg-[#f1ece0] px-8 py-4 font-extrabold text-[#0b0e1c] transition-transform hover:-translate-y-1 hover:scale-105">
                I want this
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <p className="mx-auto mt-6 max-w-5xl text-center text-sm opacity-70">
        One-time payment. Front-end only: no backend, logins or online payments. Domain and hosting are extra.
      </p>
    </section>
  );
}