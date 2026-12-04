"use client";
import { PointerEvent, useRef, useState } from "react";
import { animate, motion, useMotionValue, useMotionValueEvent, useTransform } from "motion/react";
import { SITE } from "../lib/data";

const strips = ["Poster", "Poster pack", "Landing page", "3D website"];
const grain = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='4'/%3E%3CfeColorMatrix values='0 0 0 0 .4 0 0 0 0 .33 0 0 0 0 .22 0 0 0 .22 0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E\")";
const paper = { background: `${grain}, #efe7d6` };

// the same jagged line is shared by the flyer and the strip
function tearLine(seed: number) {
  return Array.from({ length: 15 }, (_, i) => {
    const n = Math.abs(Math.sin((seed + 1) * 31.7 + i * 12.9) * 43758.5) % 1;
    return { x: Math.round((i / 14) * 1000) / 10, y: Math.round((13 + n * 9) * 10) / 10 };
  });
}
const below = (line: ReturnType<typeof tearLine>, shift = 0) =>
  `polygon(${line.map((p) => `${p.x}% ${p.y + shift}px`).join(",")}, 100% 100%, 0% 100%)`;
const above = (line: ReturnType<typeof tearLine>, shift = 0) =>
  `polygon(0% 0%, 100% 0%, ${[...line].reverse().map((p) => `${p.x}% ${p.y + shift}px`).join(",")})`;

function Strip({ name, i, onTorn, rip }: { name: string; i: number; onTorn: () => void; rip: (loud: number) => void }) {
  const line = tearLine(i);
  const side = i % 2 ? -1 : 1; // which side tears first
  const pull = useMotionValue(0);
  const fall = useMotionValue(0);
  const start = useRef<{ y: number; from: number; moved: boolean } | null>(null);
  const heard = useRef(0);
  const [gone, setGone] = useState(false);
  const [falling, setFalling] = useState(false);

  const rotate = useTransform(pull, [0, 1], [0, -13 * side]);
  const drop = useTransform(pull, [0, 1], [0, 8]);
  const curl = useTransform(pull, [0, 1], [0, 18]);
  const fibre = useTransform(pull, [0, 0.12], [0, 1]);
  const y = useTransform(fall, [0, 1], [0, 620]);
  const x = useTransform(fall, [0, 0.3, 0.65, 1], [0, -38 * side, 24 * side, -30 * side]);
  const spin = useTransform(fall, [0, 0.4, 0.7, 1], [0, 16 * side, -9 * side, 34 * side]);
  const flip = useTransform(fall, [0, 0.3, 0.6, 1], [0, 55, -50, 70]);
  const opacity = useTransform(fall, [0, 0.8, 1], [1, 1, 0]);

  useMotionValueEvent(pull, "change", (v) => {
    if (v > heard.current + 0.07) { heard.current = v; rip(0.12 + v * 0.18); }
  });

  function detach() {
    if (falling) return;
    setFalling(true);
    rip(0.5);
    animate(pull, 1, { duration: 0.1 });
    animate(fall, 1, { duration: 1.5, ease: [0.35, 0.1, 0.7, 1], onComplete: () => { setGone(true); onTorn(); } });
  }
  function down(e: PointerEvent<HTMLButtonElement>) {
    if (falling) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    start.current = { y: e.clientY, from: pull.get(), moved: false };
  }
  function move(e: PointerEvent) {
    const s = start.current;
    if (!s || falling) return;
    const d = e.clientY - s.y;
    if (Math.abs(d) > 5) s.moved = true;
    const next = Math.max(s.from, Math.min(1, s.from + d / 110));
    pull.set(next);
    if (next >= 1) { start.current = null; detach(); }
  }
  function up() {
    const s = start.current;
    start.current = null;
    if (!s || falling) return;
    if (!s.moved) animate(pull, 1, { duration: 0.55, ease: "easeIn", onComplete: detach });
    else animate(pull, pull.get() * 0.45, { type: "spring", stiffness: 300, damping: 12 });
  }

  return (
    <div className="relative h-56 [perspective:700px]">
      {/* stub that stays on the flyer */}
      <motion.div style={{ opacity: fibre, clipPath: above(line, 3) }} className="absolute inset-x-0 top-0 h-8 bg-white" />
      <div style={{ ...paper, clipPath: above(line, 0.6) }} className="absolute inset-x-0 top-0 h-8" />

      {!gone && (
        <motion.div style={{ x, y, rotate: spin, rotateY: flip, opacity }} className={`absolute inset-0 ${falling ? "z-20" : ""}`}>
          <motion.div style={{ rotate, y: drop, rotateX: curl, originX: side > 0 ? 1 : 0, originY: "18px" }} className="h-full [filter:drop-shadow(0_6px_6px_rgb(0_0_0/0.3))]">
            <button type="button" aria-label={`Tear off ${name}`}
              onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
              onClick={(e) => e.detail === 0 && detach()}
              className="relative block h-full w-full cursor-grab touch-none select-none text-[#1c1a17] active:cursor-grabbing">
              <motion.span style={{ opacity: fibre, clipPath: below(line, -3) }} className="absolute inset-0 bg-white" />
              <span style={{ ...paper, clipPath: below(line) }} className="absolute inset-0" />
              <span className="absolute inset-0 bg-gradient-to-b from-transparent via-white/25 to-black/10" style={{ clipPath: below(line) }} />
              <span className={`absolute bottom-0 top-5 border-r border-dashed border-black/30 ${i === strips.length - 1 ? "hidden" : "right-0"}`} />
              <span className="relative mx-auto block pt-6 text-sm font-extrabold uppercase tracking-wider [writing-mode:vertical-rl]">{name}</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}

export default function Flyer() {
  const [last, setLast] = useState("");
  const [sound, setSound] = useState(true);
  const [round, setRound] = useState(0);
  const audio = useRef<AudioContext | null>(null);

  function rip(loud: number) {
    if (!sound) return;
    const ctx = (audio.current ??= new AudioContext());
    ctx.resume();
    const buffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.07), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++)
      data[i] = (Math.random() * 2 - 1) * (Math.random() < 0.25 ? 1 : 0.15) * (1 - i / data.length);
    const source = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
    source.buffer = buffer;
    filter.type = "highpass";
    filter.frequency.value = 1600;
    gain.gain.value = loud;
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start();
  }

  return (
    <div className="relative mx-auto w-full max-w-md">
      <motion.div initial={{ y: -80, rotate: -9, opacity: 0 }} whileInView={{ y: 0, rotate: -2, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }} transition={{ type: "spring", stiffness: 70, damping: 9 }}
        style={{ originY: 0 }} className="relative">
        <span aria-hidden className="absolute -left-5 -top-3 z-30 h-8 w-24 -rotate-45 bg-[#e9d9a0]/70 shadow" />
        <span aria-hidden className="absolute -right-5 -top-3 z-30 h-8 w-24 rotate-45 bg-[#e9d9a0]/70 shadow" />

        <div style={paper} className="relative px-6 pb-6 pt-12 text-center text-[#1c1a17]">
          <p className="font-extrabold uppercase tracking-[0.3em]">Wanted</p>
          <p className="display mt-4 text-[clamp(1.5rem,6.5vw,2.2rem)] leading-none">Shops that want attention</p>
          <div className="mx-auto my-4 h-1 w-16 bg-[#e4572e]" />
          <p className="font-semibold">Websites and posters by Krishna</p>
          <p className="mt-4 text-sm font-extrabold">Pull a strip down</p>
        </div>

        <div key={round} className="-mt-px grid grid-cols-4">
          {strips.map((name, i) => <Strip key={name} name={name} i={i} rip={rip} onTorn={() => setLast(name)} />)}
        </div>

        {last && (
          <motion.div key={last} role="status" initial={{ scale: 0.6, opacity: 0, rotate: -8 }} animate={{ scale: 1, opacity: 1, rotate: 2 }}
            className="bottom-4 to bottom-14 border-2 border-dashed border-[#0b0e1c] bg-[#e9a83a] p-4 text-center text-[#0b0e1c] shadow-2xl">
            <p className="font-extrabold">{last}</p>
            <a target="_blank" rel="noreferrer" className="mt-2 inline-block rounded-full bg-[#0b0e1c] px-6 py-3 font-extrabold text-[#f1ece0]"
              href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi Krishna, I'm interested in: ${last}.`)}`}>
              Send on WhatsApp
            </a>
          </motion.div>
        )}

        <div className="mt-4 flex justify-center gap-6 text-sm font-bold">
          <button onClick={() => setSound(!sound)} className="underline underline-offset-4">Sound {sound ? "on" : "off"}</button>
          <button onClick={() => { setRound(round + 1); setLast(""); }} className="underline underline-offset-4">New flyer</button>
        </div>
      </motion.div>

      {/* Krishna: points first, then shows the torn strip */}
      <div aria-hidden className="pointer-events-none relative mx-auto mt-6 h-48 w-36 lg:absolute lg:bottom-12 lg:left-full lg:ml-6 lg:mt-0 lg:h-80 lg:w-52">
        {["point", "strip"].map((pose) => (
          <img key={pose} src={`/guide-${pose}.png`} alt=""
            className={`absolute inset-0 h-full w-full object-contain drop-shadow-2xl transition-opacity duration-300 ${(last ? "strip" : "point") === pose ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
    </div>
  );
}