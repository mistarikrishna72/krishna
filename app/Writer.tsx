"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Great_Vibes } from "next/font/google";

const script = Great_Vibes({ subsets: ["latin"], weight: "400" });
const SPEED = 2.4; // writing time in seconds

// slanted up-and-down strokes that uncover the word from left to right
const PEN = "M40 300" + Array.from({ length: 16 }, (_, i) => ` L${115 + i * 58} 20 L${98 + i * 58} 300`).join("");

export default function Writer() {
  const [show, setShow] = useState(true);
  const [ready, setReady] = useState(false);
  const [written, setWritten] = useState(false);

  useEffect(() => {
    let alive = true;
    // start only after the font has loaded
    document.fonts.load(`200px ${script.style.fontFamily}`).finally(() => alive && setReady(true));
    const safety = setTimeout(() => setShow(false), 7000);
    return () => { alive = false; clearTimeout(safety); };
  }, []);

  useEffect(() => {
    if (!written) return;
    const id = setTimeout(() => setShow(false), 1100);
    return () => clearTimeout(id);
  }, [written]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div role="status" aria-label="Krishna, loading"
          initial={{ clipPath: "inset(0 0 0% 0)" }} exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: [0.8, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070c22]">

          <svg viewBox="0 0 1000 340" className="w-[min(94vw,820px)] overflow-visible" aria-hidden>
            <defs>
              <mask id="pen" maskUnits="userSpaceOnUse" x="0" y="-40" width="1000" height="420">
                {ready && (
                  <motion.path d={PEN} fill="none" stroke="#fff" strokeWidth="85" strokeLinecap="round" strokeLinejoin="round"
                    initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                    transition={{ duration: SPEED, ease: [0.4, 0.1, 0.6, 0.9] }}
                    onAnimationComplete={() => setWritten(true)} />
                )}
                {written && <rect x="0" y="-40" width="1000" height="420" fill="#fff" />}
              </mask>
            </defs>
            {ready && (
              <text x="500" y="235" textAnchor="middle" fontSize="260" fill="#fff" mask="url(#pen)" className={script.className}>
                Krishna
              </text>
            )}
            <motion.path d="M190 290C360 255 520 325 680 285S810 265 850 278" fill="none" stroke="#f2b33d" strokeWidth="5" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={written ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 0.7, ease: "easeInOut" }} />
          </svg>

          <motion.p initial={{ opacity: 0, y: 10 }} animate={written ? { opacity: 1, y: 0 } : {}}
            className="mt-4 text-xs uppercase tracking-[0.4em] text-white/70 md:text-sm">
            Websites & posters
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}