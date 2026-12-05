"use client";
import { PointerEvent, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Anton, Baloo_Bhai_2, Dancing_Script, Playfair_Display } from "next/font/google";
import { SITE } from "../lib/data";

const script = Dancing_Script({ subsets: ["latin"], weight: "700" });
const serif = Playfair_Display({ subsets: ["latin"], weight: "700", style: "italic" });
const sport = Anton({ subsets: ["latin"], weight: "400" });
const round = Baloo_Bhai_2({ subsets: ["latin"], weight: "800" });

const stripes = (a: string, b: string, size: number, deg = 90) =>
  `repeating-linear-gradient(${deg}deg, ${a} 0 ${size}px, ${b} ${size}px ${size * 2}px)`;

const types = [
  {
    name: "Café", accent: "#ffb347", buddy: "/shop-cafe.png", offer: "Fresh brews, daily", note: "Buy 1 get 1 today",
    awning: stripes("#6f3f24", "#f3dfc1", 40),
    wall: "radial-gradient(circle at 50% 20%, #ffb34755, transparent 60%), repeating-linear-gradient(0deg, transparent 0 30px, #00000055 30px 33px), #4a271a",
    sign: `${script.className} text-[#fff3da] [text-shadow:0_0_12px_#ffb347,0_0_30px_#ffb347]`,
    poster: `${script.className} rounded-lg border-8 border-[#9a6535] bg-[#1f2a24] text-[#f7f1e3] text-center`,
    head: "", tag: "border-y-2 border-dashed border-current py-1",
    button: "rounded-full bg-[#f3dfc1] text-[#4a271a]",
  },
  {
    name: "Salon", accent: "#ff6fae", buddy: "/shop-salon.png", offer: "Walk in, glow out", note: "Flat 30% off",
    awning: "radial-gradient(circle at 50% 0, #ff8fc0 70%, transparent 72%) 0 0 / 48px 48px repeat-x",
    wall: "radial-gradient(circle at 50% 30%, #fff5f8, transparent 70%), #f4bfd2",
    sign: `${serif.className} text-[#7a1f4b]`,
    poster: `${serif.className} rounded-t-full border-4 border-[#c9a45c] bg-[#fff7f2] text-[#7a1f4b] text-center !pt-12`,
    head: "", tag: "rounded-full bg-[#7a1f4b] px-3 py-1 text-white",
    button: "rounded-full bg-[#7a1f4b] text-white",
  },
  {
    name: "Gym", accent: "#c8ff3d", buddy: "/shop-gym.png", offer: "Stronger starts today", note: "First week free",
    awning: stripes("#c8ff3d", "#111111", 24, 135),
    wall: "linear-gradient(115deg, transparent 55%, #c8ff3d22 55% 68%, transparent 68%), #121212",
    sign: `${sport.className} uppercase tracking-widest text-[#c8ff3d] -skew-x-6`,
    poster: `${sport.className} bg-[#c8ff3d] text-[#111] uppercase [clip-path:polygon(0_0,100%_6%,100%_100%,0_94%)]`,
    head: "!text-[clamp(1.4rem,7cqw,3rem)]", tag: "bg-[#111] px-3 py-1 text-[#c8ff3d]",
    button: "-skew-x-6 bg-[#c8ff3d] uppercase text-[#111]",
  },
  {
    name: "Store", accent: "#4fd8ff", buddy: "/shop-store.png", offer: "Everything, close by", note: "Weekend savings",
    awning: stripes("#1769aa", "#ffffff", 40),
    wall: "linear-gradient(#e8f6ff, #cdeaff)",
    sign: `${round.className} rounded-2xl bg-[#1769aa] px-6 text-white`,
    poster: `${round.className} rounded-2xl border-4 border-dashed border-white bg-[#e4372e] text-white text-center`,
    head: "", tag: "rotate-2 bg-[#ffe14d] px-3 py-1 text-[#111]",
    button: "rounded-xl bg-[#1769aa] text-white",
  },
];

function Decor({ name }: { name: string }) {
  if (name === "Café")
    return (
      <>
        {["12%", "84%"].map((left) => (
          <div key={left} className="absolute top-0 flex -translate-x-1/2 flex-col items-center" style={{ left }}>
            <span className="h-16 w-0.5 bg-black" />
            <span className="h-6 w-12 rounded-t-full bg-[#1f2a24]" />
            <span className="h-3 w-6 rounded-b-full bg-[#ffe3a3] shadow-[0_0_40px_18px_#ffb34766]" />
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-20 border-t-8 border-[#b97a45]" style={{ background: stripes("#7a4a2a", "#6b3f23", 28) }} />
      </>
    );
  if (name === "Salon")
    return (
      <>
        <div className="absolute bottom-16 right-[8%] h-[60%] w-[38%] rounded-t-full border-8 border-[#c9a45c] bg-gradient-to-br from-white to-[#cfe0ee]" />
        {["4%", "94%"].map((left) => (
          <div key={left} className="absolute top-8 flex flex-col gap-8" style={{ left }}>
            {[0, 1, 2, 3, 4].map((n) => <span key={n} className="h-3 w-3 rounded-full bg-white shadow-[0_0_14px_6px_#fff3b0]" />)}
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: "repeating-conic-gradient(#fff 0 25%, #e9a6bf 0 50%) 0 0 / 40px 40px" }} />
      </>
    );
  if (name === "Gym")
    return (
      <>
        {["-3%", "90%"].map((left) => (
          <div key={left} className="absolute bottom-24 flex flex-col items-center gap-1" style={{ left }}>
            {[56, 72, 88].map((s) => <span key={s} className="rounded-full border-8 border-[#3a3a3a] bg-[#222]" style={{ width: s, height: s }} />)}
          </div>
        ))}
        <div className="absolute inset-x-0 bottom-0 h-20 border-t-4 border-[#c8ff3d] bg-[#1d1d1d]" />
      </>
    );
  return (
    <>
      {["26%", "48%", "70%"].map((top) => (
        <div key={top} className="absolute inset-x-0 flex items-end justify-around border-b-8 border-[#a8764a] opacity-60" style={{ top }}>
          {["#e4572e", "#ffe14d", "#1769aa", "#4caf50", "#e4572e", "#8e5bd9", "#ffe14d", "#1769aa"].map((c, n) => (
            <span key={n} className="w-[7%] rounded-t-md" style={{ background: c, height: 24 + (n % 3) * 10 }} />
          ))}
        </div>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-[#c99a6b]" />
    </>
  );
}

export default function Shop() {
  const [name, setName] = useState("");
  const [type, setType] = useState(types[0]);
  const [open, setOpen] = useState(false);
  const shop = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; from: number; moved: boolean } | null>(null);
  const lift = useMotionValue(0); // 0 = closed, 1 = open
  const shutterY = useTransform(lift, (v) => `${-v * 100}%`);
  const buddyY = useTransform(lift, [0, 1], [0, -50]);

  const shown = name.trim() || "Your Shop";
  const message = `Hi Krishna, I'd like a design for my ${type.name.toLowerCase()}${name.trim() ? ` "${name.trim()}"` : ""}.`;

  function snap(to: 0 | 1) {
    setOpen(to === 1);
    animate(lift, to, { type: "spring", stiffness: 90, damping: 15 });
  }
  function down(e: PointerEvent<HTMLButtonElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, from: lift.get(), moved: false };
  }
  function move(e: PointerEvent) {
    const d = drag.current;
    if (!d || !shop.current) return;
    const pulled = d.y - e.clientY;
    if (Math.abs(pulled) > 6) d.moved = true;
    lift.set(Math.min(1, Math.max(0, d.from + pulled / (shop.current.offsetHeight * 0.8))));
  }
  function up() {
    if (!drag.current) return;
    snap(!drag.current.moved || lift.get() > 0.3 ? 1 : 0);
    drag.current = null;
  }

  return (
    <section id="shop" className="overflow-hidden px-4 py-24 md:px-12">
      <h2 className="display text-center text-[clamp(2.4rem,8vw,7rem)] leading-none">Open your shop</h2>
      <p className="mt-4 text-center text-lg">Type your shop name, then pull up the shutter.</p>

      <div hidden>{types.map((t) => <img key={t.name} src={t.buddy} alt="" />)}</div>

      <div className="mx-auto mt-8 max-w-3xl">
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} placeholder="Your shop name" aria-label="Your shop name"
          className="w-full rounded-full border-2 border-white/30 bg-white/5 px-6 py-4 text-center text-xl font-bold outline-none focus:border-[#e9a83a]" />
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {types.map((t) => (
            <button key={t.name} type="button" onClick={() => setType(t)} aria-pressed={t === type}
              className={`rounded-full border-2 px-6 py-2 font-extrabold ${t === type ? "text-[#0b0e1c]" : "border-white/30"}`}
              style={t === type ? { background: t.accent, borderColor: t.accent } : undefined}>
              {t.name}
            </button>
          ))}
        </div>

        <div className="relative mt-8">
          <motion.div aria-hidden style={{ y: buddyY }} animate={{ opacity: open ? 0 : 1 }}
            className="pointer-events-none mx-auto h-44 w-32 xl:absolute xl:bottom-0 xl:right-full xl:h-80 xl:w-52">
            <img src="/guide-shutter.png" alt="" className="h-full w-full object-contain drop-shadow-2xl" />
          </motion.div>

          {/* awning */}
          <div className="relative z-10 h-12 rounded-t-2xl" style={{ background: type.awning }} />

          <div ref={shop} className="relative h-[clamp(480px,78svh,640px)] overflow-hidden rounded-b-2xl border-x-8 border-b-8 border-[#2b3150] [container-type:inline-size]">
            {/* inside the shop */}
            <motion.div key={type.name} initial={{ opacity: 0, scale: 1.08 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}
              className="absolute inset-0 flex flex-col items-center p-4" style={{ background: type.wall }}>
              <div aria-hidden className="absolute inset-0"><Decor name={type.name} /></div>

              <p className={`relative mt-6 whitespace-nowrap leading-snug ${type.sign}`}
                style={{ fontSize: `min(${130 / Math.max(shown.length, 1)}cqw, 11cqw)` }}>
                {shown}
              </p>

              <div className="relative mt-3 flex min-h-0 w-full flex-1 items-end justify-center gap-2">
                {/* poster */}
                <motion.div initial={{ y: 60, rotate: 8 }} animate={{ y: 0, rotate: -3 }} transition={{ type: "spring", delay: 0.15 }}
                  className="mb-8 w-[42%] max-w-60">
                  <div className={`flex aspect-[4/5] w-full flex-col items-center justify-between p-4 shadow-2xl ${type.poster}`}>
                    <p className="break-words text-xs uppercase">{shown}</p>
                    <p className={`text-[clamp(1.2rem,5.5cqw,2.4rem)] leading-tight ${type.head}`}>{type.offer}</p>
                    <p className={`text-sm ${type.tag}`}>{type.note}</p>
                    <p className="text-[10px] opacity-80">Sample poster</p>
                  </div>
                </motion.div>

                {/* character, enlarged */}
                <motion.div initial={{ x: 80, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ type: "spring", delay: 0.2 }}
                  className="h-full w-[48%]">
                  <div className="h-full w-full origin-bottom scale-110">
                    <img src={type.buddy} alt={`Krishna styled for a ${type.name.toLowerCase()}`} className="h-full w-full object-contain object-bottom drop-shadow-2xl" />
                  </div>
                </motion.div>
              </div>

              <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}
                className={`relative mt-4 px-8 py-4 text-center font-extrabold shadow-xl ${type.button} ${open ? "" : "pointer-events-none"}`}>
                Make mine on WhatsApp
              </a>
            </motion.div>

            {/* shutter */}
            <motion.div style={{ y: shutterY, background: "repeating-linear-gradient(180deg, #9aa0ad 0 3px, #6f7583 14px, #484d59 24px, #2f333d 26px)" }}
              className="absolute inset-0 z-10 flex flex-col items-center justify-between shadow-2xl">
              <p className="display mt-16 px-4 text-center text-3xl text-white drop-shadow-lg">Closed</p>
              <button type="button" aria-label="Open the shutter" tabIndex={open ? -1 : 0}
                onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
                onClick={(e) => e.detail === 0 && snap(1)}
                className="mb-4 w-4/5 cursor-grab touch-none select-none rounded-xl border-4 border-[#0b0e1c] bg-[#e9a83a] py-4 font-extrabold text-[#0b0e1c] active:cursor-grabbing">
                ↑ Pull up to open
              </button>
            </motion.div>
          </div>
        </div>

        {open && (
          <button type="button" onClick={() => snap(0)} className="mx-auto mt-4 block font-bold underline underline-offset-4">Close shutter</button>
        )}
      </div>
    </section>
  );
}