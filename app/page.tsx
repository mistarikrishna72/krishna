"use client";
import { FormEvent, useState } from "react";
import { MotionConfig, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { ReactLenis } from "lenis/react";
import { Dancing_Script } from "next/font/google";
import { Project, SITE, projects } from "../lib/data";
import { Companion, HeroBuddy } from "./Buddy";
import Shop from "./Shop";
import Flyer from "./Flyer";

const script = Dancing_Script({ subsets: ["latin"], weight: "700" });
const ease = [0.16, 1, 0.3, 1] as const;
const prices = [["Single poster", "₹200"], ["Poster pack of 8", "₹1,500"], ["Landing page", "₹4,000+"], ["Business website", "₹10,000+"], ["3D website", "₹12,000+"]];
const steps = [["Share", "Send your logo and details."], ["Preview", "See the design. Pay half."], ["Build", "You review, I refine."], ["Deliver", "Pay the balance. Done."]];
const cards = ["#e4572e", "#e9a83a", "#f1ece0"];
const wa = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const rise = { initial: { opacity: 0, y: 64 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.9, ease } };
const button = "inline-block rounded-full border-2 px-8 py-4 font-extrabold transition-transform hover:-translate-y-1 hover:scale-105 active:scale-95";
const title = "display text-[clamp(2.4rem,8vw,7rem)] leading-none";

function Logo() {
  return <span className={script.className}>Krishna<span className="text-[#e9a83a]">.</span></span>;
}

function Band({ text, dir, className }: { text: string; dir: 1 | -1; className: string }) {
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 60, stiffness: 200 });
  const skewX = useTransform(velocity, [-2500, 2500], [8, -8], { clamp: true });
  const shift = useTransform(x, (v) => `${-((((-v % 50) + 50) % 50))}%`);
  const reduce = useReducedMotion();
  useAnimationFrame((_, delta) => {
    if (!reduce) x.set(x.get() + dir * (Math.min(delta, 50) / 1000) * (2.5 + Math.min(Math.abs(velocity.get()) / 150, 14)));
  });
  return (
    <div aria-hidden className={`overflow-hidden py-4 ${className}`}>
      <motion.div style={{ x: shift, skewX }} className="display flex w-max text-3xl md:text-6xl">
        {[0, 1].map((n) => <span key={n} className="whitespace-nowrap">{`${text} — `.repeat(6)}</span>)}
      </motion.div>
    </div>
  );
}

function Card({ p, i }: { p: Project; i: number }) {
  const shot = (src: string | undefined, ratio: string, alt: string) => (
    <div className={`h-[var(--h)] overflow-hidden rounded-2xl border-4 border-[#0b0e1c] bg-[#0b0e1c] shadow-2xl ${ratio}`}>
      {src && <img src={src} alt={alt} className="h-full w-full object-contain object-top" />}
    </div>
  );
  return (
    <motion.article {...rise} style={{ top: 96 + i * 16, background: p.color || cards[i % cards.length] }}
      className="mb-12 rounded-[2rem] p-5 text-[#0b0e1c] md:rounded-[3rem] md:p-10 [@media(min-width:768px)_and_(min-height:700px)]:sticky">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-extrabold">{p.type || "Concept project"}</p>
          <h3 className="display text-[clamp(1.8rem,min(5vw,8svh),4.5rem)] leading-none">{p.name}</h3>
          <p className="mt-2 max-w-md font-semibold">{p.text}</p>
        </div>
        {p.url && <a href={p.url} target="_blank" rel="noreferrer" className={`${button} border-[#0b0e1c] bg-[#0b0e1c] text-[#f1ece0]`}>Visit site</a>}
      </div>
      <div className="group flex items-end justify-center gap-4 pt-8 [--h:min(29vw,40svh)] [perspective:1200px]">
        <div className="transition-transform duration-700 [transform:rotateY(10deg)_rotateX(4deg)] group-hover:[transform:none]">
          {shot(p.image, "aspect-[19/10]", `${p.name} on desktop`)}
        </div>
        <div className="transition-transform duration-700 [transform:rotateY(-18deg)] group-hover:-translate-y-4">
          {shot(p.mobile, "aspect-[390/844]", `${p.name} on phone`)}
        </div>
      </div>
    </motion.article>
  );
}

export default function Home() {
  const [service, setService] = useState(prices[2][0]);
  const { scrollYProgress } = useScroll();

  function order(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const lines = Array.from(new FormData(e.currentTarget).entries()).map(([k, v]) => `${k}: ${v}`);
    window.open(wa(`Hi Krishna, I want to place an order.\n\nService: ${service}\n${lines.join("\n")}`), "_blank");
  }

  const field = "w-full rounded-2xl border-2 border-[#0b0e1c] bg-white/30 px-6 py-4 text-lg font-bold outline-none placeholder:text-[#0b0e1c]/50 focus:bg-white/60";

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ anchors: true, lerp: 0.085 }}>
        <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-[#e9a83a]" />

        <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} transition={{ type: "spring", duration: 0.9 }}
          className="fixed inset-x-3 top-3 z-30 mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/25 bg-white/10 py-2 pl-6 pr-2 backdrop-blur-xl">
          <a href="#top" className="text-3xl"><Logo /></a>
          <div className="hidden gap-8 text-sm font-extrabold md:flex">
            {[["Work", "#work"], ["Prices", "#pricing"], ["Process", "#process"]].map(([label, href]) => (
              <a key={href} href={href} className="underline-offset-8 hover:underline">{label}</a>
            ))}
          </div>
          <a href="#order" className="rounded-full bg-[#e9a83a] px-6 py-3 text-sm font-extrabold text-[#0b0e1c]">Order</a>
        </motion.nav>

        <main id="top">
          <header className="grid min-h-svh items-center gap-12 overflow-hidden px-6 pb-12 pt-28 md:px-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 aria-label="We make brands roar." className="display text-[clamp(2.6rem,min(7.8vw,17svh),9rem)] leading-none max-lg:text-[11vw]">
                <motion.span aria-hidden className="block whitespace-nowrap" initial={{ x: "-100vw", skewX: 30 }} animate={{ x: 0, skewX: 0 }} transition={{ duration: 1, ease, delay: 0.2 }}>
                  We make
                </motion.span>
                <motion.span aria-hidden className="block w-fit whitespace-nowrap" style={{ originX: 0 }} initial={{ scaleX: 1.8, scaleY: 0.1, opacity: 0 }} animate={{ scaleX: 1, scaleY: 1, opacity: 1 }} transition={{ type: "spring", duration: 1.1, bounce: 0.5, delay: 0.7 }}>
                  brands
                </motion.span>
                <span aria-hidden className="block whitespace-nowrap text-[#e9a83a]">
                  {[..."roar."].map((letter, i) => (
                    <motion.span key={i} className="inline-block" initial={{ y: "-90vh", rotate: -40 }} animate={{ y: 0, rotate: 0 }}
                      transition={{ type: "spring", duration: 1, bounce: 0.5, delay: 1.2 + i * 0.1 }} whileHover={{ y: -16 }}>
                      {letter}
                    </motion.span>
                  ))}
                </span>
              </h1>
              <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2, duration: 0.8 }}>
                <p className="mt-8 max-w-lg text-lg">I'm Krishna Mistari. I design websites and posters for local businesses.</p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <a href="#order" className={`${button} border-[#e9a83a] bg-[#e9a83a] text-[#0b0e1c]`}>Start an order</a>
                  <a href="#work" className={`${button} border-[#f1ece0]`}>See my work</a>
                </div>
              </motion.div>
            </div>
            <div className="lg:col-span-5"><HeroBuddy pose="wave" /></div>
          </header>

          <div className="-rotate-2 scale-105"><Band text="Websites" dir={-1} className="bg-[#e4572e] text-[#0b0e1c]" /></div>
          <div className="rotate-1 scale-105"><Band text="Posters" dir={1} className="bg-[#f1ece0] text-[#0b0e1c]" /></div>

          <section id="work" className="px-4 py-24 md:px-12">
            <motion.h2 {...rise} className={`${title} mb-10`}>My work</motion.h2>
            {projects.map((p, i) => <Card key={p.name} p={p} i={i} />)}
          </section>

          <Shop />

          <section id="pricing" className="py-16">
            <motion.h2 {...rise} className={`${title} mb-10 px-6 md:px-12`}>Prices</motion.h2>
            {prices.map(([name, price]) => (
              <a key={name} href="#order" onClick={() => setService(name)} className="row flex flex-wrap items-center justify-between gap-2 border-t border-white/20 px-6 py-7 md:px-12">
                <span className="display text-[clamp(1.3rem,4.2vw,3.5rem)]">{name}</span>
                <span className="display text-[clamp(1.2rem,3vw,2.4rem)]">{price}</span>
              </a>
            ))}
            <p className="px-6 pt-6 text-sm opacity-70 md:px-12">One-time payment. Front-end only: no backend, logins or online payments. Domain and hosting are extra.</p>
          </section>

          <section id="process" className="grid gap-4 px-6 py-24 sm:grid-cols-2 md:px-12 lg:grid-cols-4">
            {steps.map(([name, text], i) => (
              <motion.div key={name} {...rise} transition={{ duration: 0.9, ease, delay: i * 0.1 }} whileHover={{ y: -12 }}
                className="rounded-[2rem] border border-white/20 bg-white/5 p-8 transition-colors hover:bg-[#e4572e] hover:text-[#0b0e1c]">
                <p className="display text-6xl">{i + 1}</p>
                <h3 className="display mt-8 text-2xl">{name}</h3>
                <p className="mt-2">{text}</p>
              </motion.div>
            ))}
          </section>

          {/* flyer: old placement, above the order form */}
          <section id="flyer" className="overflow-hidden px-6 py-24">
            <motion.h2 {...rise} className={`${title} mb-12 text-center`}>Take one</motion.h2>
            <Flyer />
          </section>

          <section id="order" className="rounded-t-[3rem] bg-[#e9a83a] px-6 py-24 text-[#0b0e1c] md:px-12">
            <motion.h2 {...rise} className={title}>Let's make<br />some noise.</motion.h2>
            <div className="my-8 flex flex-wrap gap-2">
              {prices.map(([name]) => (
                <button key={name} type="button" aria-pressed={service === name} onClick={() => setService(name)}
                  className={`rounded-full border-2 border-[#0b0e1c] px-5 py-3 font-extrabold ${service === name ? "bg-[#0b0e1c] text-[#f1ece0]" : ""}`}>
                  {name}
                </button>
              ))}
            </div>
            <form onSubmit={order} className="max-w-3xl space-y-4">
              <input name="Name" required placeholder="Your name" aria-label="Your name" className={field} />
              <input name="Business" required placeholder="Business name" aria-label="Business name" className={field} />
              <textarea name="Details" required rows={3} placeholder="What do you need, and by when?" aria-label="Details" className={field} />
              <button className={`${button} border-[#0b0e1c] bg-[#0b0e1c] text-[#f1ece0]`}>Send on WhatsApp</button>
            </form>
          </section>
        </main>

        <footer className="overflow-hidden px-6 py-16 text-center">
          <a href={SITE.instagram} target="_blank" rel="noreferrer" className="font-extrabold underline underline-offset-8">Instagram</a>
          <p className="mt-4 opacity-60">Krishna Mistari</p>
          <motion.p {...rise} aria-hidden className="py-4 text-[22vw] leading-tight"><Logo /></motion.p>
        </footer>
        <Companion />
      </ReactLenis>
    </MotionConfig>
  );
}