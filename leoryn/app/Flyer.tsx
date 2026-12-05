"use client";
import { FormEvent, useState } from "react";
import { motion, useAnimate } from "motion/react";
import { SITE } from "../lib/data";

const services = ["Poster", "Poster pack", "Landing page", "3D website"];
const flat = "polygon(50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 0%)";
const corners = "polygon(50% 0%, 100% 32%, 100% 100%, 0% 100%, 0% 32%)";
const plane = "polygon(50% 0%, 100% 100%, 50% 76%, 0% 100%, 50% 0%)";

export default function Flyer() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [stage, setStage] = useState<"write" | "folding" | "aim" | "flying" | "sent">("write");
  const [shop, setShop] = useState("");
  const [service, setService] = useState(services[2]);
  const [round, setRound] = useState(0);

  const link = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(`Hi Krishna, I'm from ${shop}. I'm interested in: ${service}.`)}`;

  async function fold(e: FormEvent) {
    e.preventDefault();
    setStage("folding");
    await animate(".words", { opacity: 0 }, { duration: 0.25 });
    await animate(".sheet", { clipPath: corners }, { duration: 0.45 });
    await animate(".sheet", { clipPath: plane }, { duration: 0.55 });
    await animate(".craft", { scale: 0.55, rotate: 12 }, { type: "spring", bounce: 0.5 });
    setStage("aim");
  }

  async function fly() {
    if (stage !== "aim") return;
    setStage("flying");
    await animate(".craft",
      { x: [0, -60, 40, 700], y: [0, 70, -120, -600], rotate: [12, -30, 40, 65], scale: [0.55, 0.65, 0.45, 0.1] },
      { duration: 1.4, ease: "easeInOut" });
    setStage("sent");
  }

  function again() {
    setStage("write");
    setRound(round + 1);
  }

  const pose = stage === "sent" ? "celebrate" : "point";

  return (
    <div ref={scope} className="relative mx-auto w-full max-w-md">
      <div className="relative min-h-[30rem]">
        {stage !== "sent" ? (
          <motion.div key={round} drag={stage === "aim"} dragSnapToOrigin dragElastic={0.5}
            onDragEnd={(_, info) => { if (Math.hypot(info.offset.x, info.offset.y) > 40) fly(); }}
            initial={{ y: 80, opacity: 0, rotate: -6 }} whileInView={{ y: 0, opacity: 1, rotate: 0 }} viewport={{ once: true }}
            className={stage === "aim" ? "cursor-grab touch-none active:cursor-grabbing" : ""}>
            <div className="craft [filter:drop-shadow(0_20px_20px_rgb(0_0_0/0.45))]">
              <form onSubmit={fold} style={{ clipPath: flat }}
                className="sheet flex min-h-[30rem] flex-col justify-center bg-[#f1ece0] bg-[linear-gradient(90deg,transparent_49.6%,#0002_50%,#fff8_50.4%,transparent_51%)] p-8 text-center text-[#0b0e1c]">
                <fieldset disabled={stage !== "write"} className="words space-y-5">
                  <p className="display text-3xl leading-tight">Hey Krishna,</p>
                  <p className="font-bold">my shop is called</p>
                  <input required value={shop} onChange={(e) => setShop(e.target.value)} maxLength={30} aria-label="Your shop name" placeholder="your shop name"
                    className="w-full border-b-4 border-[#e4572e] bg-transparent py-2 text-center text-2xl font-extrabold outline-none placeholder:opacity-40" />
                  <p className="font-bold">and I need a</p>
                  <div className="flex flex-wrap justify-center gap-2">
                    {services.map((s) => (
                      <button key={s} type="button" aria-pressed={s === service} onClick={() => setService(s)}
                        className={`rounded-full border-2 border-[#0b0e1c] px-4 py-2 text-sm font-extrabold ${s === service ? "bg-[#0b0e1c] text-[#f1ece0]" : ""}`}>
                        {s}
                      </button>
                    ))}
                  </div>
                  <button className="rounded-full bg-[#e4572e] px-8 py-4 font-extrabold transition-transform hover:scale-105">
                    Fold it
                  </button>
                </fieldset>
              </form>
            </div>
          </motion.div>
        ) : (
          <motion.div role="status" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", bounce: 0.5 }} className="flex min-h-[30rem] flex-col items-center justify-center gap-5 text-center">
            <p className="display text-3xl leading-tight">Nice throw.</p>
            <p>One more tap to send your message.</p>
            <a href={link} target="_blank" rel="noreferrer" className="rounded-full bg-[#e9a83a] px-8 py-4 font-extrabold text-[#0b0e1c]">
              Send on WhatsApp
            </a>
            <button type="button" onClick={again} className="font-bold underline underline-offset-4">Make another</button>
          </motion.div>
        )}
      </div>

      <div className="mt-2 h-12 text-center">
        {stage === "aim" && (
          <button type="button" onClick={fly} className="animate-bounce font-extrabold text-[#e9a83a]">
            Flick the plane, or tap here to throw
          </button>
        )}
      </div>

      <div aria-hidden className="pointer-events-none relative mx-auto h-48 w-36 lg:absolute lg:bottom-12 lg:left-full lg:ml-6 lg:h-80 lg:w-52">
        <img src={`/guide-${pose}.png`} alt="" className="h-full w-full object-contain drop-shadow-2xl" />
      </div>
    </div>
  );
}