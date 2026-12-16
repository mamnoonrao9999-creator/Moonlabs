"use client";

import { useEffect, useRef, useState } from "react";
import { clamp, ease, useFrame, useReducedMotion } from "@/lib/motion";
import { heroClips, heroKeep, heroPauses, image, video } from "@/lib/site";

// pause, clip, pause, clip ... pause
const ITEMS = heroPauses.flatMap((seconds, i) => [
  { kind: "pause", id: i, seconds, file: (heroClips[i] ?? heroClips.at(-1)).file },
  ...(heroClips[i] ? [{ kind: "clip", id: i, ...heroClips[i] }] : []),
]);
const LAST = heroClips.length - 1;
const STAY = 2.6; // seconds on each clip when it plays by itself

/* One timeline made of different people talking, with dull pauses in between.
   The pointer is the playhead and opens the clip under it. A click cuts the nearest pause.
   Left alone, it plays through the clips and cuts the pauses by itself. */
export default function Timeline() {
  const box = useRef(null);
  const head = useRef(null);
  const tag = useRef(null);
  const tiles = useRef([]);
  const videos = useRef([]);
  const down = useRef(null);
  // Values that change on every frame stay out of React state
  const now = useRef({ W: 0, H: 0, widths: [], lefts: [], time: 0, since: 0, pointer: null, hold: -9, head: null, touched: false, rest: 0 });

  const [open, setOpen] = useState(0);
  const [cut, setCut] = useState([]);
  const reduced = useReducedMotion();
  const seconds = heroKeep + heroPauses.reduce((sum, s, i) => sum + (cut.includes(i) ? 0 : s), 0);

  useEffect(() => {
    if (reduced) return;
    const all = videos.current;
    const observer = new IntersectionObserver(([entry]) =>
      all.forEach((v) => {
        v.muted = true;
        if (entry.isIntersecting) v.play().catch(() => {});
        else v.pause();
      }),
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [reduced]);

  useFrame(box, (elapsed) => {
    const s = now.current;
    const dt = clamp(elapsed, 0, 0.05);
    s.time += dt;
    s.since += dt;
    const { clientWidth: W, clientHeight: H } = box.current;
    if (!W) return;
    if (W !== s.W || H !== s.H) Object.assign(s, { W, H, widths: [] });

    // Which clip is open
    const held = s.pointer !== null && s.time - s.hold < 2.5;
    let current = open;
    if (held) current = clamp(Math.floor((s.pointer / W) * heroClips.length), 0, LAST);
    else if (!reduced && s.since > STAY) {
      s.since = 0;
      current = (open + 1) % heroClips.length;
      if (!s.touched) {
        const left = heroPauses.map((_, i) => i).filter((i) => !cut.includes(i));
        if (left.length) setCut([...cut, left.includes(current) ? current : left[0]]);
        else if (++s.rest > 4) {
          s.rest = 0;
          setCut([]);
        }
      }
    }
    if (current !== open) {
      s.since = 0;
      setOpen(current);
    }

    // How wide everything wants to be
    const phone = W < 700;
    const gap = phone ? 3 : 5;
    const dull = W * (phone ? 0.032 : 0.026);
    const limit = W * (phone ? 0.6 : 0.54);
    const wide = Math.min(limit, H * heroClips[current].shape);
    const pauses = (heroPauses.length - cut.length) * (dull + gap);
    const small = (W - wide - pauses - gap * LAST) / LAST;

    let x = 0;
    let clipLeft = 0;
    let clipWidth = wide;
    ITEMS.forEach((item, i) => {
      const pause = item.kind === "pause";
      const isOpen = !pause && item.id === current;
      const want = pause ? (cut.includes(item.id) ? 0 : dull) : isOpen ? wide : small;
      let width = s.widths[i] ?? want;
      width += (want - width) * ease(pause ? 8 : 5.5, dt);
      if (want === 0 && width < 0.5) width = 0;
      s.widths[i] = width;
      s.lefts[i] = x;

      const tile = tiles.current[i];
      tile.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
      tile.style.width = `${width.toFixed(2)}px`;
      if (!pause) {
        // The picture never stretches: the clip is a window that stays on the face
        const full = Math.max(Math.min(limit, H * item.shape), small) + 2;
        const picture = videos.current[item.id];
        picture.style.width = `${full}px`;
        picture.style.transform = `translate3d(${clamp(width / 2 - full * item.face, width - full, 0).toFixed(2)}px,0,0)`;
      }
      if (isOpen) {
        clipLeft = x;
        clipWidth = width;
      }
      if (width > 0) x += width + gap * (pause ? Math.min(1, width / dull) : 1);
    });

    // The playhead
    const target = held ? clamp(s.pointer, 2, W - 2) : clipLeft + clipWidth * clamp(s.since / STAY);
    s.head = s.head === null ? target : s.head + (target - s.head) * ease(held ? 22 : 7, dt);
    head.current.style.transform = `translate3d(${s.head.toFixed(2)}px,0,0)`;
    const label = tag.current.offsetWidth;
    tag.current.style.transform = `translateX(${clamp(-label / 2, -s.head, W - s.head - label)}px)`;
  });

  const point = (event) => {
    const x = event.clientX - box.current.getBoundingClientRect().left;
    Object.assign(now.current, { pointer: x, hold: now.current.time });
    return x;
  };
  const leave = () => Object.assign(now.current, { hold: -9, since: 0 });
  const cutNear = (x) => {
    const s = now.current;
    s.touched = true;
    const distance = (i) => Math.abs(s.lefts[i] + s.widths[i] / 2 - x);
    const nearest = ITEMS.map((_, i) => i)
      .filter((i) => ITEMS[i].kind === "pause" && !cut.includes(ITEMS[i].id))
      .sort((a, b) => distance(a) - distance(b))[0];
    if (nearest !== undefined) setCut([...cut, ITEMS[nearest].id]);
  };

  return (
    <div className="flex min-h-0 flex-1 animate-enter flex-col [animation-delay:160ms]">
      <div
        ref={box}
        role="img"
        aria-label="A video timeline with clips of five different people talking to camera"
        className="relative h-[min(88vw,50svh)] cursor-pointer touch-pan-y select-none [-webkit-tap-highlight-color:transparent] desk:h-auto desk:min-h-0 desk:flex-1"
        onPointerMove={point}
        onPointerLeave={leave}
        onPointerDown={(event) => {
          down.current = [event.clientX, event.clientY];
          point(event);
        }}
        onPointerUp={(event) => {
          const [x, y] = down.current ?? [-99, -99];
          down.current = null;
          if (Math.hypot(event.clientX - x, event.clientY - y) < 8) cutNear(point(event));
        }}
      >
        {ITEMS.map((item, i) =>
          item.kind === "pause" ? (
            <div
              key={`pause-${item.id}`}
              ref={(el) => void (tiles.current[i] = el)}
              className={`absolute inset-y-0 left-0 overflow-hidden rounded-[clamp(6px,.7vw,11px)] bg-cover bg-center bg-blend-luminosity transition-[filter] duration-250 will-change-[transform,width] contain-strict ${cut.includes(item.id) ? "bg-brand" : "bg-[#b9c5da] brightness-118 contrast-45"}`}
              style={{ backgroundImage: cut.includes(item.id) ? "none" : `url(${image(item.file)})` }}
            />
          ) : (
            <div
              key={`clip-${item.id}`}
              ref={(el) => void (tiles.current[i] = el)}
              className="absolute inset-y-0 left-0 overflow-hidden rounded-card bg-mist will-change-[transform,width] contain-strict"
            >
              <video
                ref={(el) => void (videos.current[item.id] = el)}
                src={video(item.file)}
                poster={image(item.file)}
                muted
                loop
                playsInline
                preload="auto"
                className="h-full max-w-none object-cover will-change-transform"
              />
              <div className={`absolute inset-0 bg-sky transition-opacity duration-500 ${item.id === open ? "opacity-0" : "opacity-34"}`} />
            </div>
          ),
        )}
        <div ref={head} className="pointer-events-none absolute -top-3 -bottom-2 -left-[1.5px] z-3 w-[3px] rounded-[3px] bg-brand">
          <span
            ref={tag}
            className="absolute bottom-full left-[1.5px] -mb-0.5 rounded-full bg-brand px-3 pt-[3px] pb-1 text-sm leading-[1.4] font-[620] tracking-[-.01em] whitespace-nowrap text-white"
          >
            {heroClips[open].label}
          </span>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[15px] text-soft desk:flex-nowrap desk:gap-x-[22px]">
        <p>
          <span className="touch:hidden">Move to look through the clips. Click to cut a pause.</span>
          <span className="hidden touch:inline">Slide to look through the clips. Tap to cut a pause.</span>
        </p>
        {cut.length > 0 && (
          <button
            type="button"
            className="text-brand underline underline-offset-4"
            onClick={() => {
              now.current.touched = true;
              setCut([]);
            }}
          >
            Put the pauses back
          </button>
        )}
        <p className="ml-auto font-stretch-[118%]">
          <span className="text-[28px] font-[640] tracking-[-.04em] text-ink tabular-nums">{seconds.toFixed(1)}</span> seconds
        </p>
      </div>
    </div>
  );
}
