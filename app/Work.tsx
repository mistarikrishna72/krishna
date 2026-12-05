"use client";
import { useRef } from "react";
import { MotionValue, motion, useScroll, useTransform } from "motion/react";
import { Project, projects } from "../lib/data";

const colors = ["#ff5c39", "#00f0ff", "#b8ff3c", "#ff7ad9", "#f2b33d"];
const ease = [0.16, 1, 0.3, 1] as const;

function Shot({ src, alt }: { src?: string; alt: string }) {
  if (!src) return null;
  return <img src={src} alt={alt} className="h-full w-full object-contain object-top" onError={(e) => { e.currentTarget.style.display = "none"; }} />;
}

function Preview({ p }: { p: Project }) {
  // --h is the screen height shared by both devices
  return (
    <div className="flex items-end justify-center gap-3 [--h:min(29vw,44svh)] md:gap-6">
      {/* desktop */}
      <motion.div initial={{ opacity: 0, y: 60 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -6 }}
        transition={{ duration: 0.8, ease }} className="overflow-hidden rounded-xl border-4 border-[#070c22] bg-[#070c22] md:rounded-2xl">
        <div className="flex gap-1.5 px-2 py-1 md:px-3 md:py-2">
          {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="h-1.5 w-1.5 rounded-full md:h-2.5 md:w-2.5" style={{ background: c }} />)}
        </div>
        <div className="aspect-[19/10] h-[var(--h)] bg-[#17113a]">
          <Shot src={p.image} alt={`${p.name} on desktop`} />
        </div>
      </motion.div>

      {/* phone */}
      <motion.div initial={{ opacity: 0, y: 90, rotate: 10 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true }} whileHover={{ y: -8, rotate: -3 }}
        transition={{ duration: 0.9, delay: 0.15, ease }}
        className="rounded-[1rem] border-4 border-[#070c22] bg-[#070c22] p-0.5 md:rounded-[2rem] md:p-1.5">
        <div className="aspect-[390/844] h-[var(--h)] overflow-hidden rounded-[0.7rem] bg-[#17113a] md:rounded-[1.5rem]">
          <Shot src={p.mobile} alt={`${p.name} on mobile`} />
        </div>
      </motion.div>
    </div>
  );
}

function Card({ p, i, progress }: { p: Project; i: number; progress: MotionValue<number> }) {
  const behind = Math.min(projects.length - 1 - i, 4);
  const scale = useTransform(progress, [i / projects.length, 1], [1, 1 - behind * 0.04]);
  return (
    <motion.article style={{ scale, top: 90 + Math.min(i, 4) * 20, background: p.color || colors[i % colors.length] }}
      className="mb-10 flex origin-top flex-col gap-5 rounded-[2rem] border-4 border-[#070c22] p-5 text-[#070c22] md:p-8 [@media(min-width:768px)_and_(min-height:700px)]:sticky">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-extrabold">{p.type || "Concept project"} {String(i + 1).padStart(2, "0")}</p>
          <h3 className="display text-[clamp(1.8rem,min(5vw,8svh),4.5rem)] uppercase leading-none">{p.name}</h3>
          <p className="mt-2 max-w-md font-semibold">{p.text}</p>
        </div>
        {p.url && (
          <a href={p.url} target="_blank" rel="noreferrer" className="pop rounded-full bg-white px-8 py-4 font-extrabold">Live demo</a>
        )}
      </div>
      <Preview p={p} />
    </motion.article>
  );
}

export default function Work() {
  const list = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start start", "end end"] });
  return (
    <section id="work" className="px-4 py-24 md:px-12">
      <motion.h2 initial={{ opacity: 0, y: 70 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1, ease }}
        className="display big mb-10">My work</motion.h2>
      <div ref={list}>
        {projects.map((p, i) => <Card key={p.name} p={p} i={i} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}