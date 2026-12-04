"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Poppins, Baloo_Bhai_2 } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: "400" });
const baloo = Baloo_Bhai_2({ subsets: ["latin"], weight: "500" });
const textFont = poppins; // change to: baloo

const ease = [0.16, 1, 0.3, 1] as const;
const button = "pop inline-flex items-center justify-center rounded-full px-6 py-3 font-extrabold text-[#070c22] sm:px-8 sm:py-4 sm:text-lg";
const stickers = [
  ["Websites", "#00f0ff", "right-[10%] top-[18%]"],
  ["Posters", "#ff7ad9", "right-[20%] top-[48%]"],
  ["Fling me!", "#b8ff3c", "bottom-[12%] right-[28%]"],
];

export default function Hero({ play }: { play: boolean }) {
  const hero = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.9], [1, 0]);
  const from = <T,>(state: T) => (play ? state : false); // skip the entrance after the first time

  return (
    <header ref={hero} className="relative flex min-h-svh flex-col justify-center overflow-hidden px-5 pb-10 pt-24 md:px-12">
      {stickers.map(([text, color, place], i) => (
        <motion.div key={text} drag dragConstraints={hero} dragElastic={0.2} whileHover={{ scale: 1.08 }} whileDrag={{ scale: 1.15 }}
          initial={from({ scale: 0, rotate: -360 })} animate={{ scale: 1, rotate: i % 2 ? 8 : -8 }}
          transition={{ type: "spring", duration: 0.9, bounce: 0.45, delay: 2.4 + i * 0.2 }}
          className={`pop absolute z-10 hidden cursor-grab rounded-full px-6 py-3 font-extrabold text-[#070c22] lg:block ${place}`} style={{ background: color }}>
          {text}
        </motion.div>
      ))}

      <motion.div style={{ y, opacity }}>
        <h1 aria-label="We make brands roar." className="display text-[clamp(2.6rem,min(10vw,18svh),11rem)] uppercase leading-none">
          {/* slide */}
          <motion.span aria-hidden className="block whitespace-nowrap py-[0.04em]"
            initial={from({ x: "-110vw", skewX: 30 })} animate={{ x: 0, skewX: 0 }}
            transition={{ duration: 1, ease, delay: 0.25 }}>
            We make
          </motion.span>

          {/* stretch */}
          <motion.span aria-hidden className="block w-fit whitespace-nowrap py-[0.04em]" style={{ originX: 0 }}
            initial={from({ scaleX: 1.8, scaleY: 0.1, opacity: 0 })} animate={{ scaleX: 1, scaleY: 1, opacity: 1 }}
            transition={{ type: "spring", duration: 1.1, bounce: 0.55, delay: 0.75 }}>
            brands
          </motion.span>

          {/* bounce */}
          <span aria-hidden className="block whitespace-nowrap py-[0.04em] text-[#f2b33d]">
            {[..."roar."].map((letter, i) => (
              <motion.span key={i} className="inline-block"
                initial={from({ y: "-90vh", rotate: -40 })} animate={{ y: 0, rotate: 0 }}
                transition={{ type: "spring", duration: 1, bounce: 0.5, delay: 1.35 + i * 0.1 }}
                whileHover={{ y: -18, color: "#00f0ff" }}>
                {letter}
              </motion.span>
            ))}
          </span>
        </h1>

        <motion.p className={`${textFont.className} mt-6 max-w-lg text-base leading-relaxed text-white/75 sm:text-xl`}
          initial={from({ opacity: 0, y: 12 })} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2 }}>
          Websites and posters by Krishna Mistari, for businesses that want to be noticed.
        </motion.p>

        <div className="mt-8 flex flex-wrap gap-4">
          {/* pop */}
          <motion.div initial={from({ scale: 0 })} animate={{ scale: 1 }} transition={{ type: "spring", duration: 0.8, bounce: 0.6, delay: 2.3 }}>
            <a href="#order" className={`${button} bg-[#f2b33d]`}>Start an order</a>
          </motion.div>
          {/* slide */}
          <motion.div initial={from({ x: 200, opacity: 0 })} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8, ease, delay: 2.5 }}>
            <a href="#work" className={`${button} bg-white`}>See work</a>
          </motion.div>
        </div>
      </motion.div>
    </header>
  );
}