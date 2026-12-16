"use client";

import { useEffect, useRef, useState } from "react";
import LazyVideo from "@/components/LazyVideo";
import { Heading, Reveal } from "@/components/Reveal";
import { clamp, useFrame, useReducedMotion } from "@/lib/motion";
import { captions, passVideo, passes } from "@/lib/site";

const STAY = 5; // seconds on each pass when it plays by itself
// The clips on the track: [picture, length]. No picture means a dull part that gets cut.
const CLIPS = [[1, 3], [0, 4], [2, 3], [0, 2.5], [3, 3], [0, 5], [4, 3], [0, 3], [5, 3]];

export default function EditPasses() {
  const section = useRef(null);
  const player = useRef(null);
  const film = useRef(null);
  const spent = useRef(0);
  const [pass, setPass] = useState(0);
  const [picked, setPicked] = useState(false);
  const [hand, setHand] = useState(null); // the before/after line, while the pointer holds it
  const [spot, setSpot] = useState({ line: 0, word: -1 });
  const reduced = useReducedMotion();

  useFrame(player, (dt) => {
    if (!picked && !reduced) {
      spent.current += Math.min(dt, 0.1);
      if (spent.current > STAY) {
        spent.current = 0;
        setPass((pass + 1) % passes.length);
      }
    }
    const time = (film.current.currentTime / passVideo.seconds) % 1;
    section.current.style.setProperty("--fill", picked ? 1 : spent.current / STAY);
    section.current.style.setProperty("--time", time);
    const line = Math.floor(time * captions.length);
    const into = ((time * captions.length) % 1) * (passVideo.seconds / captions.length);
    const word = Math.min(captions[line].line.split(" ").length - 1, Math.floor(into / 0.42));
    if (line !== spot.line || word !== spot.word) setSpot({ line, word });
  });

  const compare = (event) => {
    if (pass < 2) return;
    const box = player.current.getBoundingClientRect();
    spent.current = 0;
    setHand(clamp((event.clientX - box.left) / box.width) * 100);
  };

  return (
    <section
      ref={section}
      id="edit"
      style={{ "--wipe": `${hand ?? (pass >= 2 ? 100 : 0)}%` }}
      className={`grid items-center gap-[clamp(32px,5vw,96px)] bg-white px-gut py-section desk:grid-cols-[minmax(290px,4fr)_minmax(0,9fr)] ${hand === null ? "transition-[--wipe] duration-1300 ease-glide" : ""}`}
    >
      <div className="order-1 min-w-0 desk:order-none">
        <Heading lines={["One take,", "four passes."]} className="text-[clamp(34px,3.9vw,72px)]" />
        <Reveal as="ol" className="mt-[clamp(22px,2.4vw,40px)] min-h-[330px] desk:min-h-0">
          {passes.map((item, i) => {
            const on = i === pass;
            return (
              <li key={item.title}>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => {
                    spent.current = 0;
                    setPicked(true);
                    setHand(null);
                    setPass(i);
                  }}
                  className={`group relative grid w-full py-[15px] text-left transition-[grid-template-rows] duration-550 ease-glide ${on ? "grid-rows-[auto_1fr]" : "grid-rows-[auto_0fr]"}`}
                >
                  <b
                    className={`text-[clamp(20px,1.75vw,31px)] leading-[1.15] font-[620] tracking-[-.035em] transition-colors duration-400 font-stretch-[116%] group-hover:text-ink ${on ? "text-ink" : "text-ink/52"}`}
                  >
                    {item.title}
                  </b>
                  <span className={`min-h-0 max-w-[32ch] overflow-hidden text-soft transition-opacity duration-400 ${on ? "" : "opacity-0"}`}>
                    {item.text}
                    {item.hint && <span className="touch:hidden">{item.hint}</span>}
                  </span>
                  <i className="absolute inset-x-0 bottom-0 h-0.5 bg-ink/10" />
                  {on && <i className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-(--fill) bg-brand" />}
                </button>
              </li>
            );
          })}
        </Reveal>
      </div>

      <Reveal className="w-full desk:w-[min(100%,calc((100svh-250px)*16/9))] desk:min-w-[min(100%,560px)] desk:justify-self-end">
        <div
          ref={player}
          onPointerMove={compare}
          onPointerLeave={() => setHand(null)}
          className="relative aspect-video overflow-hidden rounded-card bg-[#cdd8ec]"
        >
          <LazyVideo
            ref={film}
            file={passVideo.file}
            className="origin-[49%_34%]"
            style={{ transform: pass ? `scale(${captions[spot.line].zoom})` : "none" }}
          />
          {/* Covers the part that has not been graded yet */}
          <div
            aria-hidden="true"
            className="absolute inset-0 backdrop-brightness-93 backdrop-contrast-62 backdrop-saturate-35 [clip-path:inset(0_0_0_var(--wipe))]"
          />
          <i aria-hidden="true" className="absolute inset-y-0 left-[calc(var(--wipe)-1px)] w-0.5 bg-white" />
          <p
            aria-hidden="true"
            className={`absolute inset-x-[5%] bottom-[8%] flex flex-wrap justify-center gap-x-[.06em] gap-y-[.04em] text-[5.4vw] leading-[1.1] font-[720] tracking-[-.035em] text-white transition-opacity duration-350 font-stretch-[118%] desk:text-[clamp(17px,2.5vw,46px)] ${pass === 3 ? "" : "opacity-0"}`}
          >
            {captions[spot.line].line.split(" ").map((word, i) => (
              <span
                key={`${spot.line}-${i}`}
                className={`rounded-[.24em] px-[.2em] pt-[.06em] pb-[.14em] transition duration-250 ease-glide ${i <= spot.word ? "" : "translate-y-[.3em] scale-92 opacity-0"} ${i === spot.word ? "bg-brand" : "[text-shadow:0_2px_18px_#0b1733b0]"}`}
              >
                {word}
              </span>
            ))}
          </p>
        </div>
        <Tracks pass={pass} />
      </Reveal>
    </section>
  );
}

function Tracks({ pass }) {
  return (
    <div aria-hidden="true" className="relative mt-4 grid gap-1.5">
      <div className="flex h-3.5 gap-[3px]">
        {captions.map((caption, i) => (
          <i
            key={caption.line}
            style={{ transitionDelay: `${i * 90}ms` }}
            className={`flex-1 origin-left rounded-[5px] bg-brand transition-[scale] duration-600 ease-glide ${pass === 3 ? "" : "scale-x-0"}`}
          />
        ))}
      </div>
      <div className="flex h-[clamp(38px,6vh,56px)]">
        {CLIPS.map(([picture, length], i) => {
          const gone = !picture && pass > 0;
          return (
            <i
              key={i}
              style={{ flexGrow: gone ? 0.0001 : length, backgroundImage: picture ? `url(/images/shot-${picture}.webp)` : undefined }}
              className={`min-w-0 basis-0 rounded-[7px] bg-[#c3cee2] bg-cover bg-position-[50%_28%] transition-all duration-900 ease-glide ${gone ? "mr-0 opacity-0" : picture ? "mr-[3px]" : "mr-[3px] opacity-50"} ${pass < 2 ? "contrast-75 saturate-30" : ""}`}
            />
          );
        })}
      </div>
      <Wave shown={pass === 3} />
      <i className="absolute -top-1.5 -bottom-0.5 left-[calc(var(--time,0)*100%)] w-[3px] rounded-[2px] bg-ink" />
    </div>
  );
}

function Wave({ shown }) {
  const canvas = useRef(null);
  useEffect(() => {
    const element = canvas.current;
    const draw = () => {
      const { clientWidth: w, clientHeight: h } = element;
      if (!w) return;
      const scale = Math.min(devicePixelRatio, 2);
      element.width = w * scale;
      element.height = h * scale;
      const g = element.getContext("2d");
      g.scale(scale, scale);
      g.fillStyle = "#1f52ff";
      for (let x = 0, i = 0; x < w; x += 5, i++) {
        const beat = 0.35 + 0.65 * Math.abs(Math.sin((x / w) * 15.7));
        const bit = 0.25 + 0.75 * Math.abs(Math.sin(i * 12.9) * Math.sin(i * 4.1));
        const y = Math.max(3, beat * bit * h);
        g.beginPath();
        g.roundRect(x, (h - y) / 2, 3, y, 2);
        g.fill();
      }
    };
    const observer = new ResizeObserver(draw);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="h-7">
      <canvas
        ref={canvas}
        className={`size-full transition-[clip-path] duration-1200 ease-glide ${shown ? "[clip-path:inset(0)]" : "[clip-path:inset(0_100%_0_0)]"}`}
      />
    </div>
  );
}
