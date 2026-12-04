"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export type Pose = "idle" | "wave" | "point" | "price" | "thumbs" | "celebrate";
const poses: Pose[] = ["idle", "wave", "point", "price", "thumbs", "celebrate"];

// sections that already show Krishna, so the corner guide hides there
const ownCharacter = ["shop", "flyer"];

function Figure({ pose }: { pose: Pose }) {
  return (
    <>
      {poses.map((p) => (
        <img key={p} src={`/guide-${p}.png`} alt="" draggable={false}
          className={`absolute inset-0 h-full w-full object-contain drop-shadow-2xl transition-opacity duration-200 ${p === pose ? "opacity-100" : "opacity-0"}`} />
      ))}
    </>
  );
}

/* big character on the first screen */
export function HeroBuddy({ pose }: { pose: Pose }) {
  const [party, setParty] = useState(false);

  useEffect(() => {
    if (!party) return;
    const id = setTimeout(() => setParty(false), 2000);
    return () => clearTimeout(id);
  }, [party]);

  return (
    <motion.div initial={{ opacity: 0, y: 120 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", duration: 1.2, delay: 0.9 }}
      className="relative mx-auto h-[min(60svh,34rem)] w-full max-w-md">
      <div className="absolute inset-x-6 bottom-8 top-16 rounded-b-[2rem] rounded-t-full bg-[#e4572e]" />
      <div className="absolute inset-x-12 bottom-0 h-10 rounded-[50%] bg-black/50" />
      <motion.button onClick={() => setParty(true)} aria-label="Say hello" style={{ originY: 1 }}
        animate={party ? { y: [0, -50, 0], scaleY: [1, 1.08, 1] } : { y: 0 }} transition={{ duration: 0.7 }}
        className="absolute inset-x-0 bottom-4 top-0">
        <Figure pose={party ? "celebrate" : pose} />
      </motion.button>
    </motion.div>
  );
}

const lines: Record<Pose, string> = {
  idle: "Four simple steps.",
  wave: "Hi, I'm Krishna.",
  point: "Have a look at these.",
  price: "You pay once per task.",
  thumbs: "Tell me about your business.",
  celebrate: "Now press send on WhatsApp.",
};
const sections: [string, Pose][] = [["work", "point"], ["pricing", "price"], ["process", "idle"], ["order", "thumbs"]];

/* small guide in the corner */
export function Companion() {
  const [pose, setPose] = useState<Pose>("wave");
  const [show, setShow] = useState(false);
  const [closed, setClosed] = useState(false);
  const [sent, setSent] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const scroll = () => {
      const busy = ownCharacter.some((id) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return !!r && r.top < innerHeight * 0.85 && r.bottom > innerHeight * 0.15;
      });
      setShow(scrollY > innerHeight * 0.7 && !busy);

      let next: Pose = "wave";
      for (const [id, name] of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.55) next = name;
      }
      setPose(next);
    };
    const submit = () => setSent(true);
    const focus = (e: FocusEvent) => setTyping((e.target as Element).matches("input, textarea"));
    const blur = () => setTyping(false);

    scroll();
    addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("submit", submit, true);
    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", blur);
    return () => {
      removeEventListener("scroll", scroll);
      document.removeEventListener("submit", submit, true);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", blur);
    };
  }, []);

  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 20000);
    return () => clearTimeout(id);
  }, [sent]);

  const current: Pose = sent ? "celebrate" : pose;

  return (
    <AnimatePresence>
      {show && !closed && (
        <motion.div initial={{ y: 360 }} animate={{ y: 0 }} exit={{ y: 360 }} transition={{ type: "spring", damping: 18 }}
          className={`pointer-events-none fixed bottom-0 right-1 z-20 ${typing ? "max-md:hidden" : ""}`}>
          <motion.p key={current} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="mb-2 ml-auto w-40 rounded-2xl rounded-br-none bg-[#f1ece0] p-3 text-sm font-bold text-[#0b0e1c]">
            {lines[current]}
          </motion.p>
          <div className="relative ml-auto h-48 w-32 lg:h-72 lg:w-48">
            <Figure pose={current} />
          </div>
          <button onClick={() => setClosed(true)} className="pointer-events-auto absolute bottom-2 right-1 rounded-full bg-black/70 px-3 py-1 text-xs text-white">
            Hide
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}