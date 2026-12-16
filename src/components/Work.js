"use client";

import { useRef, useState } from "react";
import LazyVideo from "@/components/LazyVideo";
import { Heading } from "@/components/Reveal";
import { clamp, ease, useFrame, useMedia, useReducedMotion } from "@/lib/motion";
import { image, video, work } from "@/lib/site";

// With a mouse, the matching video follows the pointer. On a phone, each video sits in the list.
export default function Work() {
  const section = useRef(null);
  const card = useRef(null);
  const videos = useRef([]);
  const layer = useRef(1);
  const spot = useRef({ toX: 0, toY: 0, x: 0, y: 0, tilt: 0 });
  const [active, setActive] = useState(-1);
  const floating = useMedia("(hover: hover) and (width >= 821px)");
  const reduced = useReducedMotion();

  const aim = (event) => {
    const box = section.current.getBoundingClientRect();
    spot.current.toX = box.width * (0.58 + 0.05 * clamp((event.clientX - box.left) / box.width));
    spot.current.toY = event.clientY - box.top;
  };

  const show = (i, event) => {
    if (!floating || i === active) return;
    const old = videos.current[active];
    if (old) setTimeout(() => old.style.zIndex !== String(layer.current) && old.pause(), 500);
    if (i >= 0) {
      aim(event);
      if (active < 0) Object.assign(spot.current, { x: spot.current.toX, y: spot.current.toY });
      const next = videos.current[i];
      next.style.zIndex = ++layer.current;
      if (!reduced) {
        next.muted = true;
        next.play().catch(() => {});
        next.animate([{ clipPath: "inset(100% 0 0)", transform: "scale(1.2)" }, { clipPath: "inset(0)", transform: "none" }], {
          duration: 600,
          easing: "cubic-bezier(.2,.8,.2,1)",
        });
      }
    } else layer.current++;
    setActive(i);
  };

  useFrame(section, (elapsed) => {
    if (!floating) return;
    const s = spot.current;
    const follow = ease(9, Math.min(elapsed, 0.05));
    const before = s.x;
    s.x += (s.toX - s.x) * follow;
    s.y += (s.toY - s.y) * follow;
    s.tilt += ((s.x - before) * 0.9 - s.tilt) * 0.16;
    card.current.style.transform = `translate3d(${s.x}px,${s.y}px,0) translate(-50%,-50%) rotate(${clamp(s.tilt, -9, 9)}deg)`;
  });

  return (
    <section ref={section} id="work" className="relative overflow-clip px-gut py-section">
      <Heading lines={["If you talk in it,", "we edit it."]} />
      <ul className="mt-[clamp(36px,4.4vw,72px)]" onPointerMove={aim} onPointerLeave={() => show(-1)}>
        {work.map((item, i) => {
          const dim = active >= 0 && i !== active;
          return (
            <li
              key={item.title}
              onPointerEnter={(event) => show(i, event)}
              className="grid items-center gap-2 border-t border-ink/13 py-6 last:border-b desk:grid-cols-[7fr_4fr] desk:gap-6 desk:py-[clamp(18px,1.75vw,34px)]"
            >
              <h3
                className={`text-[10.4vw] leading-[1.05] font-[640] tracking-[-.05em] transition-[opacity,translate] duration-500 ease-glide desk:text-[clamp(32px,5.2vw,100px)] ${dim ? "opacity-22" : ""} ${i === active ? "translate-x-[.12em]" : ""}`}
              >
                {item.title}
              </h3>
              <p className={`w-full max-w-[30ch] text-soft transition-opacity duration-300 desk:justify-self-end ${dim ? "opacity-30" : ""}`}>
                {item.text}
              </p>
              <div className="mt-3 aspect-4/3 overflow-hidden rounded-card bg-brand floating:hidden">
                <LazyVideo file={item.file} className="object-[50%_30%]" />
              </div>
            </li>
          );
        })}
      </ul>
      <div
        ref={card}
        aria-hidden="true"
        className={`pointer-events-none absolute top-0 left-0 z-2 hidden aspect-4/5 w-[clamp(220px,21vw,360px)] overflow-hidden transition-[clip-path] duration-600 ease-glide floating:block ${active >= 0 ? "[clip-path:inset(0_round_26px)]" : "[clip-path:inset(50%_round_26px)]"}`}
      >
        {work.map((item, i) => (
          <video
            key={item.file}
            ref={(el) => void (videos.current[i] = el)}
            src={video(item.file)}
            poster={image(item.file)}
            muted
            loop
            playsInline
            preload="none"
            className="absolute inset-0 size-full bg-brand object-cover object-[50%_30%]"
          />
        ))}
      </div>
    </section>
  );
}
