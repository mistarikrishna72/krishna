"use client";
import { PointerEvent, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { Dancing_Script } from "next/font/google";
import { SITE } from "../lib/data";

const neonFont = Dancing_Script({ subsets: ["latin"], weight: "700" });

const types = [
  { name: "Café", glow: "#ffb347", offer: "Fresh brews, daily" },
  { name: "Salon", glow: "#ff6fae", offer: "Glow up this week" },
  { name: "Gym", glow: "#c8ff3d", offer: "First session free" },
  { name: "Store", glow: "#4fd8ff", offer: "New arrivals are here" },
];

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

      <div className="mx-auto mt-8 max-w-3xl">
        <input value={name} onChange={(e) => setName(e.target.value)} maxLength={20} placeholder="Your shop name" aria-label="Your shop name"
          className="w-full rounded-full border-2 border-white/30 bg-white/5 px-6 py-4 text-center text-xl font-bold outline-none focus:border-[#e9a83a]" />
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {types.map((t) => (
            <button key={t.name} onClick={() => setType(t)} aria-pressed={t === type}
              className={`rounded-full border-2 px-6 py-2 font-extrabold ${t === type ? "text-[#0b0e1c]" : "border-white/30"}`}
              style={t === type ? { background: t.glow, borderColor: t.glow } : undefined}>
              {t.name}
            </button>
          ))}
        </div>

        <div className="relative mt-8">
          {/* Krishna lifting: beside the shop on wide screens, above it on small ones */}
          <motion.div aria-hidden style={{ y: buddyY }} animate={{ opacity: open ? 0 : 1 }}
            className="pointer-events-none mx-auto h-44 w-32 xl:absolute xl:bottom-0 xl:right-full xl:h-80 xl:w-52">
            <img src="/guide-shutter.png" alt="" className="h-full w-full object-contain drop-shadow-2xl" />
          </motion.div>

          {/* awning */}
          <div className="relative z-10 h-12 rounded-t-2xl" style={{ background: "repeating-linear-gradient(90deg, #e4572e 0 40px, #f1ece0 40px 80px)" }} />

          <div ref={shop} className="relative h-[clamp(420px,65svh,560px)] overflow-hidden rounded-b-2xl border-x-8 border-b-8 border-[#2b3150] bg-[#12162b] [container-type:inline-size]">
            {/* inside the shop */}
            <motion.div animate={{ opacity: open ? 1 : 0.3 }} className="absolute inset-0 flex flex-col items-center p-4"
              style={{ background: `radial-gradient(circle at 50% 18%, ${type.glow}40, transparent 65%)` }}>
              <motion.p
                animate={open ? { opacity: [0, 1, 0.2, 1, 0.5, 1] } : { opacity: 0.2 }} transition={{ duration: 1, delay: 0.3 }}
                className={`${neonFont.className} mt-4 whitespace-nowrap leading-tight text-white`}
                style={{ fontSize: `min(${150 / Math.max(shown.length, 1)}cqw, 13cqw)`, textShadow: `0 0 8px ${type.glow}, 0 0 24px ${type.glow}, 0 0 48px ${type.glow}` }}>
                {shown}
              </motion.p>

              <div className="mt-6 flex min-h-0 w-full flex-1 items-end justify-center gap-4">
                <motion.div animate={open ? { y: 0, rotate: -3 } : { y: 40, rotate: 0 }} transition={{ delay: 0.5, type: "spring" }}
                  className="mb-6 flex aspect-[4/5] w-[44%] max-w-56 flex-col justify-between p-4 text-[#0b0e1c] shadow-2xl" style={{ background: type.glow }}>
                  <p className="break-words text-xs font-extrabold uppercase">{shown}</p>
                  <p className="display text-[clamp(1rem,4.5cqw,1.9rem)] leading-tight">{type.offer}</p>
                  <p className="text-xs font-bold">Sample poster</p>
                </motion.div>
                <motion.img src="/guide-thumbs.png" alt="Krishna giving a thumbs up" animate={open ? { x: 0, opacity: 1 } : { x: 80, opacity: 0 }}
                  transition={{ delay: 0.7, type: "spring" }} className="h-full max-h-72 w-[36%] object-contain object-bottom" />
              </div>

              <a href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer" tabIndex={open ? 0 : -1}
                className={`mt-4 rounded-full bg-white px-8 py-4 text-center font-extrabold text-[#0b0e1c] ${open ? "" : "pointer-events-none"}`}>
                Make mine on WhatsApp
              </a>
            </motion.div>

            {/* shutter */}
            <motion.div style={{ y: shutterY, background: "repeating-linear-gradient(180deg, #9aa0ad 0 3px, #6f7583 14px, #484d59 24px, #2f333d 26px)" }}
              className="absolute inset-0 flex flex-col items-center justify-between shadow-2xl">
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
          <button onClick={() => snap(0)} className="mx-auto mt-4 block font-bold underline underline-offset-4">Close shutter</button>
        )}
      </div>
    </section>
  );
}