"use client";

import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import { clamp, useScroll } from "@/lib/motion";
import { steps } from "@/lib/site";

// Three steps whose lines fill in as you scroll past
export default function Steps() {
  const box = useRef(null);
  const lines = useRef([]);

  useScroll(() => {
    const progress = clamp((innerHeight * 0.85 - box.current.getBoundingClientRect().top) / (innerHeight * 0.5)) * steps.length;
    lines.current.forEach((line, i) => (line.style.transform = `scaleX(${clamp(progress - i)})`));
  });

  return (
    <div ref={box} className="mt-[clamp(48px,6vw,100px)]">
      <Reveal as="ol" className="grid gap-9 desk:grid-cols-3 desk:gap-[clamp(24px,4vw,72px)]">
        {steps.map((step, i) => (
          <li key={step.title} className="relative pt-6">
            <i className="absolute inset-x-0 top-0 h-[3px] rounded bg-ink/10" />
            <i ref={(el) => void (lines.current[i] = el)} className="absolute inset-x-0 top-0 h-[3px] origin-left rounded bg-brand" />
            <h3 className="text-[clamp(30px,3.3vw,60px)] leading-[1.05] font-[620] tracking-[-.035em]">{step.title}</h3>
            <p className="mt-3 max-w-[30ch] text-soft">{step.text}</p>
          </li>
        ))}
      </Reveal>
    </div>
  );
}
