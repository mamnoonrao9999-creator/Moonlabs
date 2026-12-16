"use client";

import { useRef, useState } from "react";
import Button from "@/components/Button";
import LazyVideo from "@/components/LazyVideo";
import { clamp, useScroll } from "@/lib/motion";
import { crowd, site } from "@/lib/site";

// The outer clips stand a little lower. Phones show the three in the middle.
const PLACES = [
  "hidden desk:block desk:mt-[10svh]",
  "mt-[5svh]",
  "",
  "mt-[5svh]",
  "hidden desk:block desk:mt-[10svh]",
];

export default function Ending() {
  const section = useRef(null);
  const [note, setNote] = useState("");

  // The words and the clips rise into place as the section arrives
  useScroll(() => {
    const rise = clamp(section.current.getBoundingClientRect().top / innerHeight);
    section.current.style.setProperty("--rise", rise.toFixed(3));
  });

  return (
    <section
      ref={section}
      id="contact"
      className="relative isolate flex flex-col overflow-hidden bg-brand pt-21 text-white *:focus-visible:outline-white desk:block desk:h-svh desk:max-h-[1180px] desk:min-h-[640px] desk:pt-0"
    >
      <h2 className="px-gut text-[13vw] leading-[.98] font-[640] tracking-[-.06em] desk:absolute desk:inset-x-0 desk:top-[clamp(84px,13svh,150px)] desk:translate-y-[calc(var(--rise,0)*14vh)] desk:text-[min(8.4vw,16svh)]">
        The good part
        <br />
        is already
        <br />
        recorded.
      </h2>
      <div className="px-gut pt-7 desk:absolute desk:top-[clamp(92px,14svh,160px)] desk:right-0 desk:pt-0">
        <Button
          size="big"
          tone="white"
          onClick={(event) => {
            if (site.contactUrl) return;
            event.preventDefault();
            setNote("The contact link goes here.");
          }}
        />
        <p role="status" className="mt-3 min-h-[1.5em]">
          {note}
        </p>
      </div>
      <div
        aria-hidden="true"
        className="mt-2 grid h-[300px] grid-cols-3 gap-[clamp(8px,1vw,18px)] px-gut desk:absolute desk:inset-x-0 desk:bottom-0 desk:mt-0 desk:h-[44svh] desk:translate-y-[calc(var(--rise,0)*24vh)] desk:grid-cols-5"
      >
        {crowd.map((file, i) => (
          <div key={file} className={`min-h-0 overflow-hidden rounded-t-card bg-brand-deep ${PLACES[i]}`}>
            <LazyVideo file={file} className={i === 0 ? "object-[38%_50%]" : "object-[50%_30%]"} />
          </div>
        ))}
      </div>
      <footer className="absolute inset-x-0 bottom-0 z-1 flex justify-between bg-brand px-gut py-3.5 text-[15px]">
        <span>{site.name}</span>
        <a href="#top" className="underline underline-offset-4">
          Back to the top
        </a>
      </footer>
    </section>
  );
}
