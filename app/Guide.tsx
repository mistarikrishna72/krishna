"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useAnimationControls, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { X } from "lucide-react";

const scenes = {
  wave: "Hi, I'm Krishna! Welcome 👋",
  point: "Try these demos!",
  price: "Pay once per task. No monthly fee.",
  idle: "Just four easy steps.",
  thumbs: "Tell me about your business!",
  celebrate: "Now just hit send on WhatsApp! 🎉",
};
type Pose = keyof typeof scenes;
const poses = Object.keys(scenes) as Pose[];

// the last section that has reached the screen wins
const sections: [string, Pose][] = [
  ["#work", "point"],
  ["#pricing", "price"],
  ["#pricing + section", "idle"],
  ["#order", "thumbs"],
];

export default function Guide() {
  const [pose, setPose] = useState<Pose>("wave");
  const [open, setOpen] = useState(true);
  const [talk, setTalk] = useState(false);
  const [sent, setSent] = useState(false);
  const [typing, setTyping] = useState(false);
  const [taps, setTaps] = useState(0);
  const body = useAnimationControls();

  // lean with the cursor and with scroll speed
  const pointerLean = useSpring(0, { stiffness: 60, damping: 14 });
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { stiffness: 80, damping: 30 });
  const scrollLean = useTransform(speed, [-2500, 2500], [-5, 5], { clamp: true });
  const rotate = useTransform([pointerLean, scrollLean], ([a, b]: number[]) => a + b);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let wanted: Pose = "wave";

    const scroll = () => {
      let next: Pose = "wave";
      for (const [selector, name] of sections) {
        const el = document.querySelector(selector);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.55) next = name;
      }
      if (next === wanted) return;
      wanted = next;
      clearTimeout(timer);
      timer = setTimeout(() => setPose(next), 220); // wait until scrolling settles on it
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "mouse") pointerLean.set(((e.clientX / innerWidth) - 0.8) * 5);
    };
    const submit = () => setSent(true);
    const focus = (e: FocusEvent) => setTyping((e.target as Element).matches("input, textarea"));
    const blur = () => setTyping(false);

    scroll();
    addEventListener("scroll", scroll, { passive: true });
    addEventListener("pointermove", move);
    document.addEventListener("submit", submit, true);
    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", blur);
    return () => {
      clearTimeout(timer);
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
      document.removeEventListener("submit", submit, true);
      document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", blur);
    };
  }, [pointerLean]);

  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 7000);
    return () => clearTimeout(id);
  }, [sent]);

  const current: Pose = sent ? "celebrate" : pose;

  // on a new pose or a tap: small hop, then talk
  useEffect(() => {
    body.start({
      y: [0, 6, -16, 0],
      scaleX: [1, 1.04, 0.98, 1],
      scaleY: [1, 0.95, 1.03, 1],
      transition: { duration: 0.75, times: [0, 0.2, 0.55, 1], ease: "easeInOut" },
    });
    setTalk(false);
    const show = setTimeout(() => setTalk(true), 350);
    const hide = setTimeout(() => setTalk(false), 5500);
    return () => { clearTimeout(show); clearTimeout(hide); };
  }, [current, taps, body]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {!open && (
          <motion.button key="mini" onClick={() => setOpen(true)} aria-label="Show guide"
            initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} whileHover={{ scale: 1.12 }}
            className="fixed bottom-3 right-3 z-[15] h-14 w-14 overflow-hidden rounded-full border-4 border-[#f2b33d] bg-white">
            <img src="/guide-wave.png" alt="" className="w-full translate-y-[55%] scale-[2.2]" />
          </motion.button>
        )}

        {open && (
          <motion.div key="guide" initial={{ y: 420, opacity: 0 }} exit={{ y: 420, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 90, damping: 16 }}
            className={`pointer-events-none fixed bottom-0 right-0 z-[15] transition-[translate,opacity] duration-500 md:right-4 ${typing ? "max-md:translate-y-full max-md:opacity-0" : ""}`}>
            <AnimatePresence mode="wait">
              {talk && (
                <motion.div key={current} role="status"
                  initial={{ opacity: 0, scale: 0.7, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 6 }}
                  transition={{ duration: 0.25, ease: [0.2, 1, 0.3, 1] }}
                  className="absolute bottom-full right-3 mb-1 w-40 origin-bottom-right rounded-2xl rounded-br-none border-[3px] border-[#070c22] bg-white p-3 text-xs font-bold text-[#070c22] shadow-[4px_4px_0_#f2b33d] md:w-52 md:text-sm">
                  {scenes[current]}
                </motion.div>
              )}
            </AnimatePresence>

            <button onClick={() => setOpen(false)} aria-label="Hide guide"
              className="pointer-events-auto absolute left-0 top-2 z-10 rounded-full bg-white p-1 text-[#070c22] shadow-lg">
              <X size={14} />
            </button>

            {/* lean → hop → breathe → pose images */}
            <motion.div style={{ rotate, originY: 1 }}>
              <motion.button animate={body} onClick={() => setTaps(taps + 1)} aria-label="Say it again"
                style={{ originY: 1 }} className="pointer-events-auto block h-36 w-24 sm:h-52 sm:w-36 lg:h-80 lg:w-52">
                <motion.span className="relative block h-full w-full origin-bottom"
                  animate={{ scaleY: [1, 1.012, 1] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>
                  {poses.map((name) => (
                    <motion.img key={name} src={`/guide-${name}.png`} alt="" draggable={false}
                      initial={false}
                      animate={{ opacity: name === current ? 1 : 0 }}
                      // new pose appears first, old one leaves a moment later
                      transition={{ duration: 0.2, delay: name === current ? 0 : 0.12 }}
                      className="absolute inset-0 h-full w-full object-contain drop-shadow-2xl" />
                  ))}
                </motion.span>
              </motion.button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}