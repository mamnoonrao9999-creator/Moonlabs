"use client";

import { useState } from "react";
import LazyVideo from "@/components/LazyVideo";
import { Heading, Reveal } from "@/components/Reveal";
import { screens } from "@/lib/site";

export default function Screens() {
  return (
    <section className="bg-sky px-gut py-section">
      <div className="flex flex-col items-start gap-8 desk:flex-row desk:items-end desk:justify-between">
        <Heading lines={["One recording.", "Every screen."]} />
        <Reveal as="p" className="max-w-[34ch] text-soft">
          We reframe each version by hand, so your face stays in the shot.
          <span className="touch:hidden"> Move over a screen to reframe it yourself.</span>
        </Reveal>
      </div>
      <Reveal className="mt-[clamp(40px,4.6vw,76px)] grid grid-cols-[9fr_16fr] items-end gap-[clamp(14px,1.6vw,28px)] desk:grid-cols-[16fr_5.0625fr_9fr]">
        {screens.map((screen) => (
          <Screen key={screen.title} {...screen} />
        ))}
      </Reveal>
    </section>
  );
}

// Keeps the face in view, until the pointer takes over
function Screen({ title, text, frame, cell }) {
  const [at, setAt] = useState(null);
  const aim = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    setAt([((event.clientX - box.left) / box.width) * 100, ((event.clientY - box.top) / box.height) * 100]);
  };
  const [x, y] = at ?? [54, 50];

  return (
    <figure className={cell}>
      <div onPointerMove={aim} onPointerLeave={() => setAt(null)} className={`overflow-hidden rounded-card bg-mist ${frame}`}>
        <LazyVideo
          file="podcast"
          className="[transition:scale_.6s_var(--ease-glide),object-position_.25s_linear]"
          style={{ objectPosition: `${x}% 50%`, transformOrigin: `${x}% ${y}%`, scale: at ? 1.3 : 1 }}
        />
      </div>
      <figcaption className="mt-3.5 text-[15px] leading-[1.35] text-soft">
        <b className="block text-[19px] font-[640] tracking-[-.025em] text-ink font-stretch-[114%]">{title}</b>
        {text}
      </figcaption>
    </figure>
  );
}
